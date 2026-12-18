#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The picture before the sound: gallery files and long generated scenes served locally behind a slow connection
// (CDP Network.emulateNetworkConditions: 1.6 Mbit/s down, 150 ms latency), opened directly and pasted inline into
// an HTML page. Measured from navigation: when the scene's picture is in the page and painted (its last shape before
// the sound data is parsed, then two animation frames), how many bytes had arrived then, and when the player is ready
// (window.tinyreel, which needs the whole file: the sound data is in it). Median of 3 (one run for the long scenes:
// their times are the transfer). A still of hello.svg is
// saved at its picture time, before the player is ready (out/slow-picture.png), to look at.
//   node tools/slow-check.mjs [--runs 3] [--write]   (--write: bench/SLOW.md)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { compile } from '../src/index.js';
import { longScene } from './long-check.mjs';

const args = process.argv.slice(2), write = args.includes('--write');
const runs = Number(args[args.indexOf('--runs') + 1]) || 3;
const KBIT = 1600, LATENCY = 150;
mkdirSync('out/slow', { recursive: true });
const files = [];
for (const n of ['hello', 'countdown', 'explain-cosines']) files.push({ name: `${n}.svg`, svg: readFileSync(`docs/gallery/${n}.svg`, 'utf8') });
for (const m of [5, 10]) files.push({ long: true, name: `long ${m} min`, svg: (await compile(longScene(m), { voice: null })).svg });
for (const [i, f] of files.entries()) {
  f.path = `/out/slow/f${i}.svg`; f.page = `/out/slow/f${i}.html`;
  f.pic = f.svg.indexOf('<audio-code'); if (f.pic < 0) f.pic = f.svg.indexOf('<script');
  writeFileSync(`.${f.path}`, f.svg);
  writeFileSync(`.${f.page}`, `<!doctype html><meta charset="utf-8"><title>slow</title><body style="margin:0;background:#fff"><div style="width:640px">${f.svg}</div><p>after the video</p></body>`);
}
// The picture is in: the element just before the sound data (or the player) exists. Polled every frame.
const watch = () => {
  window.__t = {};
  const tick = () => {
    const svg = document.querySelector('svg'), done = svg && (svg.querySelector('audio-code, script') || document.readyState !== 'loading');
    if (done && !window.__t.dom) { window.__t.dom = performance.now(); requestAnimationFrame(() => requestAnimationFrame(() => { window.__t.pic = performance.now(); })); }
    if (window.tinyreel && !window.__t.ready) window.__t.ready = performance.now();
    if (!window.__t.ready) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const server = createServer((req, res) => {
  const p = `.${decodeURIComponent(req.url.split('?')[0])}`;
  if (!p.startsWith('./out/slow/') || !existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': p.endsWith('.svg') ? 'image/svg+xml' : 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  res.end(readFileSync(p));
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
const rows = [];
try {
  for (const f of files) for (const how of ['direct', 'inline']) {
    const m = { pic: [], bytes: [], ready: [] };
    for (let r = 0; r < (f.long ? 1 : runs); r++) {
      const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: LATENCY, downloadThroughput: (KBIT * 1000) / 8, uploadThroughput: (KBIT * 1000) / 8 });
      let got = 0, atPic = 0;
      cdp.on('Network.dataReceived', (e) => { got += e.encodedDataLength || e.dataLength; });
      await page.addInitScript(watch);
      const go = page.goto(base + (how === 'direct' ? f.path : f.page), { timeout: 180000 });
      // poll from here so the byte count is read close to the picture time
      for (;;) {
        const t = await page.evaluate(() => window.__t && window.__t.pic).catch(() => 0);
        if (t) { atPic = got; break; }
        await new Promise((ok) => setTimeout(ok, 20));
      }
      if (r === 0 && how === 'direct' && f === files[0]) await page.screenshot({ path: 'out/slow-picture.png' });
      await go;
      await page.waitForFunction(() => window.__t.ready, null, { timeout: 180000 });
      const t = await page.evaluate(() => window.__t);
      m.pic.push(t.pic); m.bytes.push(atPic); m.ready.push(t.ready);
      await page.close();
    }
    rows.push({ name: f.name, how, kb: f.svg.length / 1024, gz: gzipSync(f.svg).length / 1024, before: f.pic / 1024, pic: med(m.pic), bytes: med(m.bytes) / 1024, ready: med(m.ready) });
    const x = rows[rows.length - 1];
    console.log(`${x.name} ${how}: ${x.kb.toFixed(0)} KB, picture at ${Math.round(x.pic)} ms (${x.bytes.toFixed(0)} KB in), ready at ${Math.round(x.ready)} ms`);
  }
} finally { await browser.close(); server.close(); }
// The picture must not wait for the file: it shows before half the time the whole file takes.
const bad = rows.filter((r) => r.pic > r.ready / 2 && r.ready > 2000);
console.log(`slow connection: ${rows.length} cases, ${bad.length} where the picture waits for the sound`);
if (write) {
  const n = (x) => Math.round(x).toLocaleString('en');
  writeFileSync('bench/SLOW.md', `# The picture before the sound

Generated by \`node tools/slow-check.mjs --write\` (Chromium through Playwright, one machine; compare rows, not machines). Each file is served from a local server behind a slow connection (${KBIT / 1000} Mbit/s down, ${LATENCY} ms latency, through CDP \`Network.emulateNetworkConditions\`; no compression, as a plain static server would send it) and opened directly or pasted inline into an HTML page. *Picture* is when the scene's last shape before the sound data is in the page and two frames have been drawn; *bytes in* is what had arrived then; *player ready* is when \`window.tinyreel\` exists, which needs the whole file (the sound data and the player are at its end). Median of ${runs} (one run for the long scenes, whose times are the transfer). The long scenes are those of tools/long-check.mjs (voice none); their poster frame falls on a part boundary, so their picture is the background and floor. Fails when a picture waits for more than half of the file's time.

| file | opened | size | gzip | picture after | picture | bytes in | player ready |
|---|---|---:|---:|---:|---:|---:|---:|
${rows.map((r) => `| ${r.name} | ${r.how} | ${n(r.kb)} KB | ${n(r.gz)} KB | ${r.before.toFixed(1)} KB | ${n(r.pic)} ms | ${n(r.bytes)} KB | ${n(r.ready)} ms |`).join('\n')}

*Picture after* is the bytes of the file before its sound data: the compiler writes the title, the style and the shapes first, then \`<audio-code>\`, then the player. ${bad.length ? `${bad.length} of ${rows.length} fail.` : 'All cases pass.'}
`);
}
process.exit(bad.length ? 1 : 0);
