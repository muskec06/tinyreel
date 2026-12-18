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
const packed = new Map();
import { compile } from '../src/index.js';
import { longScene } from './long-check.mjs';

const args = process.argv.slice(2), write = args.includes('--write'), gz = args.includes('--gzip');
const runs = Number(args[args.indexOf('--runs') + 1]) || 3;
const KBIT = 1600, LATENCY = 150;
mkdirSync('out/slow', { recursive: true });
const files = [];
for (const n of ['hello', 'countdown', 'explain-cosines']) files.push({ name: `${n}.svg`, svg: readFileSync(`docs/gallery/${n}.svg`, 'utf8') });
for (const m of [5, 10]) files.push({ long: true, name: `long ${m} min`, svg: (await compile(longScene(m), { voice: null })).svg });
files.push({ long: true, name: 'long 10 min, no repeats', svg: (await compile(longScene(10, { vary: true }), { voice: null, wholeLines: true })).svg }); // every line whole, so nothing repeats (D-100)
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
  // --gzip: sent compressed (zlib's default level, what most servers use), as most static hosts send SVG and HTML
  const head = { 'content-type': p.endsWith('.svg') ? 'image/svg+xml' : 'text/html; charset=utf-8', 'cache-control': 'no-store' };
  if (gz) { if (!packed.has(p)) packed.set(p, gzipSync(readFileSync(p))); head['content-encoding'] = 'gzip'; }
  res.writeHead(200, head);
  res.end(gz ? packed.get(p) : readFileSync(p));
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
const rows = [], seeks = [], onlySeek = args.includes('--only-seek');
const longest = files[files.length - 1];
// Seeking while it loads (phase 107): play the 10-minute scene with no repeats (8.9 MB), then on the bar's strip jump to 8 min (not loaded
// yet), back to 1 min, and PageDown; each time the time from the press to sound and where the label says it plays.
// Then play on past the load and check the hand-over to the whole mix: the source started then begins at the
// position the player shows (within 50 ms), and the label keeps counting.
async function seekPass() {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: LATENCY, downloadThroughput: (KBIT * 1000) / 8, uploadThroughput: (KBIT * 1000) / 8 });
  await page.addInitScript(() => {
    window.__s = [];
    const go = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (when = 0, off = 0) {
      const c = this.context, l = document.querySelector('[data-ui] text');
      window.__s.push({ at: performance.now(), now: c.currentTime, when, off, shown: l ? parseFloat(l.textContent.replace(/^\S+\s+/, '')) : NaN });
      return go.call(this, when, off);
    };
    addEventListener('load', () => { window.__load = performance.now(); });
  });
  const go = page.goto(base + longest.path, { timeout: 180000 });
  await page.waitForFunction(() => window.tinyreel, null, { timeout: 60000 });
  const shown = () => page.evaluate(() => document.querySelector('[data-ui] text').textContent);
  const pos = async () => parseFloat((await shown()).replace(/^\S+\s+/, ''));
  const startsAfter = async (n) => { await page.waitForFunction((k) => window.__s.length > k, n, { timeout: 180000 }); return page.evaluate(() => window.__s.length); };
  await page.mouse.click(320, 150);
  let n = await startsAfter(0);
  await page.waitForTimeout(3000);
  const D = 600, strip = (sec) => page.mouse.click((640 * sec) / D, 357);
  for (const [name, act, want] of [['bar to 8:00 (not loaded)', () => strip(480), 480], ['bar to 1:00', () => strip(60), 60], ['PageDown', () => page.keyboard.press('PageDown'), null]]) {
    const before = await pos(), target = want ?? Math.ceil((before + 0.05) / 30) * 30, k0 = await page.evaluate(() => window.__s.length), t0 = await page.evaluate(() => performance.now());
    await act();
    await page.waitForTimeout(150);
    const waiting = (await shown()).startsWith('…');
    // the first source started at the target is the seek's own (phase 115: a later hand-over to the whole mix is not)
    const mine = await page.waitForFunction(([k, x]) => window.__s.slice(k).find((s) => s.shown >= x - 0.05 && s.shown < x + 1), [k0, target], { timeout: 180000 }).then((h) => h.jsonValue());
    await page.waitForTimeout(1200);
    const at = mine.shown, playing = /❚❚/.test(await shown());
    n = await page.evaluate(() => window.__s.length);
    const t1 = mine.at;
    seeks.push({ name, ms: t1 - t0, waiting, at, target, ok: playing && at >= target - 0.05 && at < target + 0.5 });
    console.log(`seek ${name}: sound after ${Math.round(t1 - t0)} ms${waiting ? ' (… shown)' : ''}, playing at ${at.toFixed(1)} s${seeks.at(-1).ok ? '' : ' — WRONG'}`);
  }
  await go;
  await page.waitForFunction(() => window.__load, null, { timeout: 180000 });
  const k = await page.evaluate(() => window.__s.length);
  // the hand-over: the next start with an offset (the whole mix, 0.1 s ahead)
  await page.waitForFunction((m) => window.__s.slice(m).some((x) => x.off > 1), k - 3, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(2000);
  const h = await page.evaluate(() => window.__s.filter((x) => x.off > 1).pop());
  const p1 = await pos(); await page.waitForTimeout(1000); const p2 = await pos();
  // where the player is at `when`: the label read at the start call plus the time until `when`
  const drift = h ? Math.abs(h.off - (h.shown + (h.when - h.now))) : Infinity;
  seeks.push({ name: 'hand-over to the whole mix at load', ms: NaN, waiting: false, at: p2, target: NaN, drift, ok: h && drift < 0.05 + 1 / 60 + 0.05 && p2 - p1 > 0.8 && p2 - p1 < 1.2 });
  console.log(`hand-over: offset ${h ? h.off.toFixed(3) : '?'} s against ${h ? (h.shown + h.when - h.now).toFixed(3) : '?'} s shown (drift ${Math.round(drift * 1000)} ms), label ${p1.toFixed(1)} → ${p2.toFixed(1)} s in 1 s${seeks.at(-1).ok ? '' : ' — WRONG'}`);
  await page.close();
}
try {
  await seekPass();
  for (const f of onlySeek ? [] : files) for (const how of ['direct', 'inline']) {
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
const bad = [...rows.filter((r) => r.pic > 1500 || r.sound > 5000 || r.waits > 0 || !r.playing), ...seeks.filter((x) => !x.ok)];
console.log(`slow connection: ${rows.length} cases and ${seeks.length} seeks, ${bad.length} fail (picture over 1.5 s, sound over 5 s, a wait while playing, a seek that plays elsewhere, a hand-over that moves)`);
if (write && !onlySeek) {
  const n = (x) => Math.round(x).toLocaleString('en');
  writeFileSync(gz ? 'bench/SLOW-GZIP.md' : 'bench/SLOW.md', `# The picture before the sound${gz ? ', sent compressed' : ''}

Generated by \`node tools/slow-check.mjs${gz ? ' --gzip' : ''} --write\` (Chromium through Playwright, one machine; compare rows, not machines). Each file is served from a local server behind a slow connection (${KBIT / 1000} Mbit/s down, ${LATENCY} ms latency, through CDP \`Network.emulateNetworkConditions\`; ${gz ? 'sent with `Content-Encoding: gzip` at the default zlib level, as most static hosts send SVG and HTML: *size* is still the file, *gzip* what goes over the wire' : 'no compression, as a plain static server would send it; [SLOW-GZIP.md](SLOW-GZIP.md) is the same check sent compressed'}) and opened directly or pasted inline into an HTML page. *Picture* is when the scene's last shape before the sound data is in the page and two frames have been drawn; *bytes in* is what had arrived then; then a click 0.3 s later, and *sound* is when the first sound starts (\`AudioBufferSourceNode.start\`); *file in* is the load event. The long scenes then play on for 25 s while the file still loads; *waits* counts the frames in which the player showed \"…\" (waiting for sound) in that time. Median of ${runs} (one run for the long scenes, whose times are the transfer). The long scenes are those of tools/long-check.mjs (voice none); their poster frame falls on a part boundary, so their picture is the background and floor. Their drum bar and notes repeat every part, and since phase 108 a repeated track is written once (\`same=\`), and since phase 114 a drums line longer than 8 s is written in parts of about 4 s, which repeat too, so the 10-minute scene is 0.33 MB instead of 12 MB; *no repeats* has a different drum tempo in every part and is compiled with every line whole (only its notes repeat: 8.9 MB): it stands for a long video whose sound does not repeat, such as a voice-over. Its first sound waits for the first 30 s drum track (440 KB): a part needs every track that sounds in it. Fails when the picture takes over 1.5 s, sound over 5 s, or the player waits while playing.

| file | opened | size | gzip | picture after | picture | bytes in | sound | file in | waits |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
${rows.map((r) => `| ${r.name} | ${r.how} | ${n(r.kb)} KB | ${n(r.gz)} KB | ${r.before.toFixed(1)} KB | ${n(r.pic)} ms | ${n(r.bytes)} KB | ${n(r.sound)} ms | ${n(r.load)} ms | ${r.long ? r.waits : '–'} |`).join('\n')}

*Picture after* is the bytes of the file before the player: the compiler writes the title, the style and the shapes first, then the player, then \`<audio-code>\` with its tracks in start order (D-096). Before phase 106 the player came last: at 10 minutes the picture showed in 0.7 s but the first sound needed the whole file, 64 s.

## Seeking while it loads

The 10-minute scene with no repeats (8.9 MB), playing while it loads: a press on the bar's strip at 8:00 (data not in yet), then at 1:00, then PageDown (the next part, every 30 s). *Sound after* is from the press to the first \`AudioBufferSourceNode.start\` at the target (since phase 115; a later hand-over to the whole mix does not count); *waiting shown* is whether the label showed "…" 0.15 s after the press; *plays at* is the label at that start (passing: within 0.5 s of the target, and still playing 1.2 s later). Then it plays on past the load: the whole mix takes over 0.1 s ahead, and its start offset is compared with the position the player shows at that moment (the label has 0.1 s steps, so up to 50 ms of the difference is rounding; passing: under 116 ms, and the label then counts 1 s per second).

| action | sound after | waiting shown | plays at | check |
|---|---:|---|---:|---|
${seeks.map((x) => `| ${x.name} | ${Number.isNaN(x.ms) ? '–' : `${n(x.ms)} ms`} | ${Number.isNaN(x.ms) ? '–' : x.waiting ? 'yes' : 'no'} | ${x.at.toFixed(1)} s | ${x.drift !== undefined ? `offset off by ${Math.round(x.drift * 1000)} ms` : `want ${x.target} s`}${x.ok ? '' : ' **fail**'} |`).join('\n')}

The jump to 8:00 waits for its data, which at this speed arrives long after the click (the transfer, not the player). The player asks for the parts up to a minute after the play position one after another as their tracks arrive (phase 116), and since phase 115 the whole mix decodes in a worker of its own, so those parts are ready early: the seeks to 1:00 and PageDown find theirs decoded and sound at once (before, they waited 0.25–2.1 s). ${bad.length ? `${bad.length} of ${rows.length + seeks.length} fail.` : 'All cases pass.'}
`);
}
process.exit(bad.length ? 1 : 0);
