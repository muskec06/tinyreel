#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Putting a video in a page: each HTML way of embedding a tinyreel SVG (inline, <object>, <iframe>, <img> of the
// player build, <img> of the preview build) is opened in Chromium and checked for what it keeps: picture, motion,
// player, sound, subtitles, a screen-reader name. The table in docs/EMBED.md between its markers is this tool's
// output (--write), so the page cannot drift from what was checked. Fails when the table in the page differs.
//   node tools/embed-check.mjs [--write]
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.svg': 'image/svg+xml' };
const SVG = 'docs/gallery/countdown.svg', PREVIEW = 'docs/gallery/countdown.preview.svg';
const WAYS = [
  { name: 'inline `<svg>` in HTML', html: () => readFileSync(SVG, 'utf8'), sel: 'svg' },
  { name: '`<object data="x.svg">`', html: () => `<object data="/${SVG}" type="image/svg+xml" width="640" height="360"></object>`, sel: 'object', frame: 'countdown.svg' },
  { name: '`<iframe src="x.svg">`', html: () => `<iframe src="/${SVG}" width="640" height="360" style="border:0"></iframe>`, sel: 'iframe', frame: 'countdown.svg' },
  { name: '`<img src="x.svg">`', html: () => `<img src="/${SVG}" width="640" alt="countdown">`, sel: 'img' },
  { name: '`<img src="x.preview.svg">`', html: () => `<img src="/${PREVIEW}" width="640" alt="countdown">`, sel: 'img' },
];
mkdirSync('out', { recursive: true });
const server = createServer((req, res) => {
  const p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(ROOT) || !existsSync(p) || statSync(p).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const rows = [];
try {
  for (const [k, w] of WAYS.entries()) {
    writeFileSync(`out/embed-${k}.html`, `<!doctype html><meta charset="utf-8"><title>embed</title><body style="margin:0;background:#000">${w.html()}</body>`);
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
    await page.addInitScript(() => { window.__starts = 0; const s = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { window.__starts++; return s.apply(this, a); }; });
    await page.goto(`${base}/out/embed-${k}.html`);
    await page.waitForTimeout(1500);
    const where = () => (w.frame ? page.frames().find((f) => f.url().includes(w.frame)) : page.mainFrame());
    const f = where();
    const box = await page.locator(w.sel).first().boundingBox();
    const shot = () => page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height * 0.8 } });
    const picture = (await shot()).length > 3000;
    // motion on its own (no click): two stills 1.5 s apart
    const a = await shot(); await page.waitForTimeout(1500); const b = await shot();
    const loops = !a.equals(b);
    // the player: its bar is drawn and a click plays
    const player = !!(await f.evaluate(() => !!document.querySelector('[data-ui]')).catch(() => false));
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
    await page.waitForTimeout(1200);
    const c = await shot();
    const plays = !c.equals(b);
    const sound = (await f.evaluate(() => window.__starts || 0).catch(() => 0)) + (await page.evaluate(() => window.__starts)) > 0;
    // subtitles drawn at some moment: the countdown says "Three." first, so look for a subtitle element shown in the DOM, else none (an image is opaque)
    const subs = await f.evaluate(() => document.querySelectorAll('.sub').length > 0).catch(() => false);
    // the name a screen reader gives the thing on the page
    const snap = await page.locator('body').ariaSnapshot();
    const named = /Release goes live in|countdown/.test(snap) ? (/Release goes live in/.test(snap) ? 'its title' : 'the alt text') : (w.frame ? 'inside the frame' : 'none');
    rows.push({ name: w.name, picture, motion: loops ? 'loops' : plays ? 'on click' : 'still', player, sound, subs, named });
    await page.close();
  }
} finally { await browser.close(); server.close(); }

const yes = (x) => (x ? 'yes' : 'no');
const table = ['| Way | Picture | Motion | Player (click, keys) | Sound | Subtitles | Screen-reader name |', '|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.name} | ${yes(r.picture)} | ${r.motion} | ${yes(r.player)} | ${yes(r.sound)} | ${r.subs ? 'yes' : 'no'} | ${r.named} |`)].join('\n');
console.log(table);
const doc = readFileSync('docs/EMBED.md', 'utf8'), A = '<!-- embed-check: start -->', B = '<!-- embed-check: end -->';
const now = doc.slice(doc.indexOf(A) + A.length, doc.indexOf(B)).trim();
if (process.argv.includes('--write')) { writeFileSync('docs/EMBED.md', doc.slice(0, doc.indexOf(A) + A.length) + '\n' + table + '\n' + doc.slice(doc.indexOf(B))); console.log('embed: docs/EMBED.md table written'); }
else if (now !== table) { console.error('embed: the table in docs/EMBED.md differs from what was checked (run with --write)'); process.exit(1); }
else console.log(`embed: ${rows.length} ways checked, docs/EMBED.md matches`);
