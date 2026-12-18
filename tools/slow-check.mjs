#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The picture before the sound: gallery files and long generated scenes served locally behind a slow connection
// (CDP Network.emulateNetworkConditions: 1.6 Mbit/s down, 150 ms latency), opened directly and pasted inline into
// an HTML page. Measured from navigation: when the scene's picture is in the page and painted (the shapes are parsed,
// then two animation frames), how many bytes had arrived then; a click 0.3 s after the picture, and when sound starts
// (AudioBufferSourceNode.start); when the whole file is in (load). For the long scenes it then plays on for 25 s
// while the file still loads and counts the moments the player had to wait ("…" on its label). Median of 3 (one run
// for the long scenes: their times are the transfer). A still of hello.svg is saved at its picture time
// (out/slow-picture.png), to look at.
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
  f.pic = Math.min(...['<script', '<audio-code'].map((x) => f.svg.indexOf(x)).filter((x) => x >= 0));
  writeFileSync(`.${f.path}`, f.svg);
  writeFileSync(`.${f.page}`, `<!doctype html><meta charset="utf-8"><title>slow</title><body style="margin:0;background:#fff"><div style="width:640px">${f.svg}</div><p>after the video</p></body>`);
}
// The picture is in: the element just before the sound data (or the player) exists. Polled every frame.
const watch = () => {
  window.__t = { waits: 0, starts: 0 };
  const go = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (...a) { window.__t.starts++; if (!window.__t.sound) window.__t.sound = performance.now(); return go.apply(this, a); };
  addEventListener('load', () => { window.__t.load = performance.now(); });
  const tick = () => {
    const svg = document.querySelector('svg'), done = svg && (svg.querySelector('audio-code, script') || document.readyState !== 'loading');
    if (done && !window.__t.dom) { window.__t.dom = performance.now(); requestAnimationFrame(() => requestAnimationFrame(() => { window.__t.pic = performance.now(); })); }
    const l = document.querySelector('[data-ui] text');
    if (window.__t.sound && l && l.textContent.startsWith('…')) window.__t.waits++;
    requestAnimationFrame(tick);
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
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
const rows = [];
try {
  for (const f of files) for (const how of ['direct', 'inline']) {
    const m = { pic: [], bytes: [], sound: [], load: [], waits: [], playing: [] };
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
      await page.waitForTimeout(300);
      await page.mouse.click(320, 150);
      await page.waitForFunction(() => window.__t.sound, null, { timeout: 180000 });
      if (f.long) await page.waitForTimeout(25000);
      const t = await page.evaluate(() => ({ ...window.__t, playing: /❚❚|…/.test(document.querySelector('[data-ui] text').textContent) }));
      await go;
      await page.waitForFunction(() => window.__t.load, null, { timeout: 180000 });
      t.load = await page.evaluate(() => window.__t.load);
      m.pic.push(t.pic); m.bytes.push(atPic); m.sound.push(t.sound); m.load.push(t.load); m.waits.push(t.waits); m.playing.push(t.playing);
      await page.close();
    }
    rows.push({ name: f.name, how, long: f.long, kb: f.svg.length / 1024, gz: gzipSync(f.svg).length / 1024, before: f.pic / 1024, pic: med(m.pic), bytes: med(m.bytes) / 1024, sound: med(m.sound), load: med(m.load), waits: Math.max(...m.waits), playing: m.playing.every(Boolean) });
    const x = rows[rows.length - 1];
    console.log(`${x.name} ${how}: ${x.kb.toFixed(0)} KB, picture at ${Math.round(x.pic)} ms (${x.bytes.toFixed(0)} KB in), sound at ${Math.round(x.sound)} ms, file in at ${Math.round(x.load)} ms${x.long ? `, waits while playing 25 s: ${x.waits}` : ''}${x.playing ? '' : ', NOT PLAYING'}`);
  }
} finally { await browser.close(); server.close(); }
// The picture shows within 1.5 s, sound starts within 5 s of navigation, and a long scene plays on without waiting.
const bad = rows.filter((r) => r.pic > 1500 || r.sound > 5000 || r.waits > 0 || !r.playing);
console.log(`slow connection: ${rows.length} cases, ${bad.length} fail (picture over 1.5 s, sound over 5 s, or a wait while playing)`);
if (write) {
  const n = (x) => Math.round(x).toLocaleString('en');
  writeFileSync('bench/SLOW.md', `# The picture before the sound

Generated by \`node tools/slow-check.mjs --write\` (Chromium through Playwright, one machine; compare rows, not machines). Each file is served from a local server behind a slow connection (${KBIT / 1000} Mbit/s down, ${LATENCY} ms latency, through CDP \`Network.emulateNetworkConditions\`; no compression, as a plain static server would send it) and opened directly or pasted inline into an HTML page. *Picture* is when the scene's last shape before the sound data is in the page and two frames have been drawn; *bytes in* is what had arrived then; then a click 0.3 s later, and *sound* is when the first sound starts (\`AudioBufferSourceNode.start\`); *file in* is the load event. The long scenes then play on for 25 s while the file still loads; *waits* counts the frames in which the player showed \"…\" (waiting for sound) in that time. Median of ${runs} (one run for the long scenes, whose times are the transfer). The long scenes are those of tools/long-check.mjs (voice none); their poster frame falls on a part boundary, so their picture is the background and floor. Fails when the picture takes over 1.5 s, sound over 5 s, or the player waits while playing.

| file | opened | size | gzip | picture after | picture | bytes in | sound | file in | waits |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
${rows.map((r) => `| ${r.name} | ${r.how} | ${n(r.kb)} KB | ${n(r.gz)} KB | ${r.before.toFixed(1)} KB | ${n(r.pic)} ms | ${n(r.bytes)} KB | ${n(r.sound)} ms | ${n(r.load)} ms | ${r.long ? r.waits : '–'} |`).join('\n')}

*Picture after* is the bytes of the file before the player: the compiler writes the title, the style and the shapes first, then the player, then \`<audio-code>\` with its tracks in start order (D-096). Before phase 106 the player came last: at 10 minutes the picture showed in 0.7 s but the first sound needed the whole file, 64 s. ${bad.length ? `${bad.length} of ${rows.length} fail.` : 'All cases pass.'}
`);
}
process.exit(bad.length ? 1 : 0);
