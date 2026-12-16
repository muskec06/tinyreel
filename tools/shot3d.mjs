#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// 3D shot: a tinythree scene (.t3) rendered at build time to frames, one <g> per frame, for the `shot` shape.
//   node tools/shot3d.mjs scene.t3 -o scene.shot.svg [--mode raster|vector] [--size 640x360] [--fps 12] [--dur 4]
//       [--quality 0.7] (raster WebP quality) [--detail 10] (vector: curve segments)
// tinythree compiles the scene to Three.js, which runs in headless Chromium. The file holds no WebGL and no script.
//   raster (default): WebGLRenderer, each frame a WebP image; everything tinythree draws (lights, shadows, textures).
//   vector: SVGRenderer, each frame flat-shaded SVG paths; small for simple scenes, but painter's order can
//   misdraw crossing faces, and there are no shadows, textures or instancing.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { js: 'text/javascript', html: 'text/html' };

/** Render frames; returns { w, h, fps, frames: [svg inner markup...] }. */
export async function renderShot(src, { size = [640, 360], fps = 12, dur = null, precision = 0, detail = 10, mode = 'raster', quality = 0.7 } = {}) {
  const { compile, parse } = await import('tinythree');
  const ast = parse(src), seconds = dur ?? (ast.scene.dur || 4);
  const code = compile(src, { format: 'script' });
  const { chromium } = await import('playwright-core');
  const chrome = [process.env.CHROME_PATH, '/opt/pw-browsers/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']
    .find((p) => p && existsSync(p));
  const GL = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  const browser = await chromium.launch(chrome && !chrome.startsWith('/opt/pw-browsers') ? { executablePath: chrome, args: GL } : { args: GL });
  try {
    const page = await browser.newPage();
    const three = join(ROOT, 'node_modules/three');
    await page.route('http://t3.local/**', (r) => {
      const p = new URL(r.request().url()).pathname;
      if (p === '/') return r.fulfill({ contentType: MIME.html, body: '<!doctype html><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><body></body>' });
      const f = join(three, p.replace(/^\/three\//, ''));
      if (!p.startsWith('/three/') || !f.startsWith(three) || !existsSync(f)) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ contentType: MIME.js, body: readFileSync(f) });
    });
    await page.goto('http://t3.local/');
    return await page.evaluate(async ({ code, w, h, fps, seconds, precision, detail, mode, quality }) => {
      const THREE = await import('three');
      const { SVGRenderer } = await import('three/addons/renderers/SVGRenderer.js');
      const build = new Function(`${code}\nreturn build;`)();
      const b = build(THREE);
      await b.ready();
      b.camera.aspect = w / h; b.camera.updateProjectionMatrix();
      const n = Math.max(1, Math.round(seconds * fps)), frames = [];
      if (mode === 'raster') {
        const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
        r.setSize(w, h); r.setPixelRatio(1);
        if (b.opts.shadows) { r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; }
        for (let k = 0; k < n; k++) {
          b.update(k / fps, true);
          r.render(b.scene, b.camera);
          frames.push(`<image x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" href="${r.domElement.toDataURL('image/webp', quality)}"/>`);
        }
        return { w, h, fps, bg: null, frames, mode };
      }
      // SVGRenderer draws basic, Lambert and Phong materials only.
      b.scene.traverse((o) => {
        const m = o.material;
        if (!m || m.isMeshBasicMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isLineBasicMaterial) return;
        o.material = new THREE.MeshLambertMaterial({ color: m.color, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity, transparent: m.transparent, opacity: m.opacity, side: m.side });
      });
      // Fewer segments on parametric geometry: each triangle is one SVG path per frame.
      const cap = { widthSegments: detail, heightSegments: Math.ceil(detail * 2 / 3), radialSegments: Math.ceil(detail / 4), tubularSegments: detail * 2, segments: detail, capSegments: 2 };
      b.scene.traverse((o) => {
        const g = o.geometry, P = g && g.parameters, C = g && THREE[g.type];
        if (!P || !C || o.isInstancedMesh) return;
        // Big flat faces break painter's order: split box and plane faces into cells of about 0.5 units.
        const split = { widthSegments: P.width, heightSegments: P.height, depthSegments: P.depth };
        const args = Object.entries(P).map(([k, v]) => (typeof v !== 'number' ? v
          : (g.type === 'BoxGeometry' || g.type === 'PlaneGeometry') && split[k] ? Math.min(8, Math.max(v, Math.ceil(split[k] / 0.5)))
          : cap[k] !== undefined ? Math.min(v, cap[k]) : v));
        try { o.geometry = new C(...args); g.dispose(); } catch { /* keep the original */ }
      });
      // SVGRenderer ignores physical falloff (intensity / distance²): apply it once, measured to the scene centre.
      b.scene.traverse((o) => { if (o.isPointLight || o.isSpotLight) o.intensity /= Math.max(1, o.getWorldPosition(new THREE.Vector3()).lengthSq()); });
      const r = new SVGRenderer();
      r.setSize(w, h); r.setPrecision(precision); r.setQuality('low');
      const bg = b.scene.background && b.scene.background.isColor ? `#${b.scene.background.getHexString()}` : null;
      if (bg) r.setClearColor(b.scene.background, 1);
      for (let k = 0; k < n; k++) {
        b.update(k / fps, true);
        r.render(b.scene, b.camera);
        frames.push(r.domElement.innerHTML);
      }
      return { w, h, fps, bg, frames, mode };
    }, { code, w: size[0], h: size[1], fps, seconds, precision, detail, mode, quality });
  } finally { await browser.close(); }
}

/** Colour as #rgb (4 bits a channel, clamped): neighbouring triangles then share a style and merge. */
const short = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(Math.min(255, +v) / 17).toString(16)).join('');

/** Smaller frame markup: short colours, consecutive paths with one style merged into one path. */
export function tidyFrame(markup) {
  const paths = [...markup.matchAll(/<path[^>]*?\sd="([^"]*)"[^>]*?\sstyle="([^"]*)"[^>]*><\/path>/g)]
    .map(([, d, st]) => [d.replace(/L/g, ' ').replace(/ -/g, '-'), st.replace(/rgb\((\d+),(\d+),(\d+)\)/g, (_, r, g, b) => short(r, g, b)).replace(/;?\s*$/, '')]);
  const out = [];
  for (const [d, st] of paths) {
    const last = out[out.length - 1];
    if (last && last[1] === st) last[0] += d; else out.push([d, st]);
  }
  return out.map(([d, st]) => `<path d="${d}" style="${st}"/>`).join('');
}

/** One SVG file: <g class="f"> per frame, frames shown one after another by the `shot` shape. */
export function shotSvg({ w, h, fps, bg, frames, mode }) {
  const body = frames.map((f) => `<g class="f">${mode === 'raster' ? f : tidyFrame(f)}</g>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-w / 2} ${-h / 2} ${w} ${h}" width="${w}" height="${h}" data-fps="${fps}" data-frames="${frames.length}"${bg ? ` data-bg="${bg}"` : ''}>\n${body}\n</svg>\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), opt = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
  const file = a[0], out = opt('-o', file?.replace(/\.t3$/, '.shot.svg'));
  if (!file) { console.error('usage: node tools/shot3d.mjs scene.t3 -o out.shot.svg [--size 640x360] [--fps 12] [--dur 4]'); process.exit(1); }
  const [w, h] = opt('--size', '640x360').split('x').map(Number);
  const shot = await renderShot(readFileSync(file, 'utf8'), { size: [w, h], fps: +opt('--fps', 12), dur: a.includes('--dur') ? +opt('--dur') : null, precision: +opt('--precision', 0), detail: +opt('--detail', 10), mode: opt('--mode', 'raster'), quality: +opt('--quality', 0.7) });
  const svg = shotSvg(shot);
  writeFileSync(resolve(out), svg);
  const secs = shot.frames.length / shot.fps;
  console.log(`${out}: ${shot.frames.length} frames, ${(svg.length / 1024).toFixed(1)} KB, ${(svg.length / 1024 / secs).toFixed(1)} KB per second`);
}
