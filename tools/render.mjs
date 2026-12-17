#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Render a compiled tinyreel SVG to MP4 (or a PNG still) with headless Chrome + ffmpeg.
// Frames are taken by seeking the timeline, so output is frame-exact on any machine.
//
//   node tools/render.mjs out.svg -o out.mp4 [--fps 30] [--scale 2]   (an SVG with subtitles also gets out.vtt; one in parts, out.chapters.vtt)
//   … --no-subs   leave the drawn subtitles out of the picture; the .vtt is still written (for sites that show captions)
//   node tools/render.mjs out.svg -o still.png --still 2.4
//
// Needs: npm i -D playwright-core, ffmpeg on PATH, and Chrome/Chromium
// (found via $CHROME_PATH, common install paths, or `npx playwright install chromium`).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeWav } from '../src/node.js';
import { toVtt, toChapters } from '../src/vtt.js';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const a = process.argv.slice(2);
const opt = (f, d) => { const i = a.indexOf(f); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
const noSubs = a.includes('--no-subs') && a.splice(a.indexOf('--no-subs'), 1).length > 0;
const out = opt('-o'), fps = +opt('--fps', 30), scale = +opt('--scale', 2), still = opt('--still', null), svg = a[0];
if (!svg || !out) { console.error('usage: node tools/render.mjs in.svg -o out.mp4|out.png [--still t] [--fps 30] [--scale 2] [--no-subs]'); process.exit(1); }

const { chromium } = await import('playwright-core').catch(() => { console.error('install playwright-core: npm i -D playwright-core'); process.exit(1); });
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage({ deviceScaleFactor: scale });
await page.goto(pathToFileURL(resolve(svg)).href);
await page.waitForFunction(() => window.tinyreel);
const { w, h, dur } = await page.evaluate(() => { const v = document.documentElement.viewBox.baseVal; tinyreel.hideUi(); return { w: v.width, h: v.height, dur: tinyreel.duration }; });
await page.setViewportSize({ width: w, height: h });
if (noSubs) await page.evaluate(() => { const st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = '.sub{display:none!important}'; document.documentElement.append(st); });
const shot = (t, type = 'jpeg') => page.evaluate((s) => tinyreel.seek(s), t).then(() => page.screenshot(type === 'png' ? { type } : { type, quality: 92 }));

mkdirSync(dirname(resolve(out)), { recursive: true });
if (still !== null) {
  await page.evaluate((s) => tinyreel.seek(s), +still);
  await page.screenshot({ path: out });
  console.log(out);
} else {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-render-'));
  const sound = await page.evaluate(() => { const r = tinyreel.decode(); return r && { sr: r.sr, data: Array.from(r.pcm) }; });
  const args = ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-'];
  if (sound) { writeWav(join(dir, 'a.wav'), Float32Array.from(sound.data), sound.sr); args.push('-i', join(dir, 'a.wav')); }
  args.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2');
  if (sound) args.push('-c:a', 'aac', '-b:a', '128k', '-ar', '48000');
  args.push('-t', String(dur), out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => ff.on('close', (c) => (c ? no(new Error(`ffmpeg exited ${c}`)) : ok())));
  const n = Math.round(dur * fps);
  // if ffmpeg stops early, stop sending frames and report its exit instead of waiting for a drain that never comes
  let ended = false; ff.on('close', () => { ended = true; }); ff.stdin.on('error', () => {});
  for (let i = 0; i < n && !ended; i++) { const buf = await shot(i / fps); if (!ff.stdin.write(buf)) await Promise.race([new Promise((r) => ff.stdin.once('drain', r)), done.catch(() => {})]); }
  ff.stdin.end();
  await done;
  rmSync(dir, { recursive: true, force: true });
  // the subtitles travel with the video as text: players and upload sites read a .vtt beside the MP4
  const vtt = toVtt(readFileSync(svg, 'utf8')), vf = out.replace(/\.[^./]+$/, '') + '.vtt';
  if (vtt.includes(' --> ')) writeFileSync(vf, vtt);
  // a scene in parts also gets its chapters, one cue per part
  const ch = toChapters(readFileSync(svg, 'utf8'));
  if (ch) writeFileSync(vf.replace(/\.vtt$/, '.chapters.vtt'), ch);
  console.log(`${out}  ${n} frames, ${dur}s${sound ? ', with sound' : ''}${vtt.includes(' --> ') ? `; subtitles ${noSubs ? 'only' : 'also'} in ${vf}` : ''}`);
}
await browser.close();
