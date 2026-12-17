#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Shapes on top of words: in each saved scene, find an icon, text or code box that covers part of a text or code box
// while both are visible. Measured in the browser (real glyph boxes, motions and opacity at every 0.25 s), not
// estimated, so it can serve as ground truth for a compiler warning. Subtitles are not scene text and are skipped.
//   node tools/overlap-count.mjs [--min 0.15] [--json out.json]     (min: covered share of the smaller box)
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { parse, compile } from '../src/index.js';
import { extractReel } from './eval.mjs';

const a = process.argv.slice(2), opt = (f, d) => (a.includes(f) ? a[a.indexOf(f) + 1] : d);
const MIN = +opt('--min', 0.15), JSON_OUT = opt('--json', null);
const stubs = { voice: null, lint: true, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' };

/** In the page: every pair (cover, text) overlapping by at least min of the smaller box, first time and largest share. */
function measure({ ids, min, typed }) {
  const own = (id) => {
    let el = document.getElementById(id);
    if (!el) return null;
    while (el.children.length && el.children[0].tagName === 'g' && !el.children[0].id && el.children[0].classList.contains('a') && el.children.length === 1) el = el.children[0];
    return [...el.children].find((c) => !c.id && c.tagName !== 'mask' && c.tagName !== 'clipPath') || null;
  };
  const alpha = (el) => { let o = 1; for (let e = el; e && e.tagName !== 'svg'; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return 0; o *= +s.opacity; } return o; };
  // code and multi-line text: one box per non-empty line, so blank lines left for something else do not count
  const boxes = (el) => {
    const lines = el.tagName === 'text' ? [...el.children].filter((c) => c.tagName === 'tspan' && c.hasAttribute('x')) : [];
    return lines.length ? lines.filter((c) => c.textContent.trim()).map((c) => c.getBoundingClientRect()) : [el.getBoundingClientRect()];
  };
  const els = ids.map(([id, kind]) => [id, kind, own(id)]).filter((x) => x[2]);
  const D = tinyreel.duration, found = {};
  tinyreel.hideUi();
  for (let t = 0.25; t < D; t += 0.25) {
    tinyreel.seek(t);
    const vis = els.filter(([id]) => !(typed[id] > t)).map(([id, kind, el]) => ({ id, kind, el, rs: boxes(el).filter((r) => r.width > 1 && r.height > 1), o: alpha(el) })).filter((x) => x.o > 0.5 && x.rs.length);
    for (const b of vis) {
      if (b.kind !== 'text' && b.kind !== 'code') continue;
      for (const c of vis) {
        if (c === b || c.el.contains(b.el) || b.el.contains(c.el)) continue;
        if (c.kind === 'text' || c.kind === 'code') { if (c.id > b.id) continue; } // text on text: count the pair once
        let share = 0;
        for (const p of b.rs) for (const q of c.rs) {
          const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
          if (w > 0 && h > 0) share = Math.max(share, (w * h) / Math.min(p.width * p.height, q.width * q.height));
        }
        if (share < min) continue;
        const k = `${c.id}>${b.id}`;
        if (!found[k]) found[k] = { cover: c.id, coverKind: c.kind, text: b.id, t: +t.toFixed(2), share: 0 };
        if (share > found[k].share) found[k].share = +share.toFixed(2);
      }
    }
  }
  return Object.values(found);
}

if (process.argv[1] && process.argv[1].endsWith('overlap-count.mjs')) {
  const files = [];
  const walk = (d) => { for (const f of readdirSync(d)) { const q = join(d, f); statSync(q).isDirectory() ? walk(q) : /\.(txt|reel)$/.test(f) && files.push(q); } };
  walk('examples'); walk('evals/responses'); walk('evals/responses-long');
  const { chromium } = await import('playwright-core');
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  const page = await browser.newPage({ deviceScaleFactor: 1 }), tmp = join(tmpdir(), `tinyreel-overlap-${process.pid}.svg`);
  const rows = [];
  let n = 0;
  for (const f of files) {
    const src = f.endsWith('.reel') ? readFileSync(f, 'utf8') : extractReel(readFileSync(f, 'utf8'));
    if (!src) continue;
    let svg, ast;
    try { ast = parse(src); svg = (await compile(src, stubs)).svg; } catch { continue; }
    n++;
    const ids = ast.objects.filter((o) => ['text', 'code', 'icon'].includes(o.kind)).map((o) => [o.id, o.kind]);
    if (ids.length < 2) continue;
    writeFileSync(tmp, svg);
    await page.goto(pathToFileURL(resolve(tmp)).href);
    await page.waitForFunction(() => window.tinyreel);
    const { w, h } = await page.evaluate(() => { const v = document.documentElement.viewBox.baseVal; return { w: v.width, h: v.height }; });
    await page.setViewportSize({ width: Math.round(w), height: Math.round(h) });
    const typed = {}; // a typed text shows letter by letter through a clip: count it once its typing has ended
    for (const m of ast.motions) if (m.kind === 'type') { const s = /([\d.]+)s?\.\.([\d.]+)/.exec(String(m.args[0])); if (s) typed[m.id] = +s[2]; }
    for (const p of await page.evaluate(measure, { ids, min: MIN, typed })) rows.push({ file: f, ...p });
  }
  rmSync(tmp, { force: true });
  await browser.close();
  const scenes = new Set(rows.map((r) => r.file));
  const by = (k) => rows.filter((r) => r.coverKind === k).length;
  console.log(`overlap: ${rows.length} pairs in ${scenes.size} of ${n} scenes (icon on text ${by('icon')}, text on text ${by('text') + by('code')}; share ≥ ${MIN})`);
  for (const r of rows.filter((x) => x.file.startsWith('examples/'))) console.log(`  example: ${r.file} ${r.cover} on ${r.text} at ${r.t}s (${r.share})`);
  if (JSON_OUT) writeFileSync(JSON_OUT, JSON.stringify(rows, null, 1) + '\n');
}
