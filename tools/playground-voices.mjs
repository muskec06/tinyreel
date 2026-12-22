#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Who speaks in the playground: which say lines keep the recorded voice and which the browser reads, for an example
// from the menu, the same with one line edited, with "One voice for all lines", and opened from a share link.
// Then the natural voice: a click, the edited line spoken, one more edit, and a click that fails. Without --model a
// small stand-in for voice-worker.js hums each line; with it the real worker runs (node tools/vendor.mjs first) and
// the model is read from that .onnx (its .onnx.json beside it) instead of the network.
//   node tools/playground-voices.mjs [example] [-o edited.png] [--model voice.onnx] [--save spoken.svg]     prints one JSON line
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { decodeModel, xmlToModel } from '../src/codeaudio.js';

const a = process.argv.slice(2), oi = a.indexOf('-o'), out = oi >= 0 ? a.splice(oi, 2)[1] : null, take = (f) => { const i = a.indexOf(f); return i >= 0 ? a.splice(i, 2)[1] : null; }, model = take('--model'), save = take('--save'), ex = a[0] ?? 'hello';
const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = createServer((req, res) => {
  let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!p.startsWith(ROOT) || !existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'text/plain' }).end(readFileSync(p));
}).listen(0);
const url = `http://127.0.0.1:${server.address().port}/playground/`;
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const read = (page) => page.evaluate(() => {
  const all = [...document.querySelectorAll('#stage track[kind=voice]')], el = (id) => document.getElementById(id);
  return { lines: all.length, browser: all.filter((x) => x.getAttribute('frames') === '0').length, marked: document.querySelectorAll('#lane .browser').length, message: el('mix').hidden ? '' : el('mixmsg').textContent, choice: !el('mix').hidden && !el('onelabel').hidden, natural: el('mix').hidden || el('natural').hidden ? '' : el('natural').textContent };
});
/** Run act, then wait for the build it starts to put a new picture on the stage. */
const built = async (page, act) => {
  await page.evaluate(() => document.querySelector('#stage > svg')?.setAttribute('data-old', ''));
  await act();
  await page.waitForFunction(() => document.querySelector('#stage > svg:not([data-old])'), null, { timeout: 60000 });
  return read(page);
};
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }), r = {};
r.menu = await built(page, () => page.goto(`${url}?ex=${ex}`));
const text = await page.inputValue('#src');
const edited = text.replace(/^(\s*say\b[^"\n]*"[^"\n]*)"/m, '$1 Indeed."');
r.edited = await built(page, () => page.fill('#src', edited));
if (out) await page.screenshot({ path: out });
if (r.edited.choice) r.oneVoice = await built(page, () => page.check('#one'));
r.undone = await built(page, () => page.fill('#src', text));
for (const [k, s] of [['link', text], ['linkEdited', edited]]) {
  const p = await browser.newPage();
  r[k] = await built(p, () => p.goto(`${url}#z=${deflateRawSync(s).toString('base64url')}`));
}
// the natural voice, in a context of its own: a page that never had the model
const HUM = `onmessage = ({ data: d }) => { if (d.load) { postMessage({ got: 5e6, total: 63e6 }); postMessage({ id: d.id, done: true }); return; }
  const pcm = Float32Array.from({ length: d.sr }, (_, i) => 0.5 * Math.sin(i * 0.06)); postMessage({ id: d.id, pcm }); };`;
const natural = async (worker) => {
  const c = await browser.newContext(), p = await c.newPage();
  if (worker !== null) await c.route('**/voice-worker.js', (q) => q.fulfill({ contentType: 'text/javascript', body: worker }));
  else await c.route('https://huggingface.co/**', (q) => q.fulfill({ path: q.request().url().endsWith('.json') ? `${model}.json` : model, headers: { 'access-control-allow-origin': '*' } }));
  await built(p, () => p.goto(`${url}?ex=${ex}`));
  await built(p, () => p.fill('#src', edited));
  return p;
};
const quiet = (p) => p.waitForFunction(() => document.getElementById('mix').hidden, null, { timeout: 120000 });
{
  const p = await natural(model ? null : HUM), t0 = Date.now();
  r.offer = await read(p);
  await p.click('#natural');
  // the load, or its failure, ends in a build; then either every line has sound or the message says why not
  await p.waitForFunction(() => document.getElementById('mix').hidden || /did not work/.test(document.getElementById('mixmsg').textContent), null, { timeout: 120000 });
  r.natural = { ...await read(p), ms: Date.now() - t0 };
  if (!r.natural.browser) {
    // the file a visitor gets from "Download SVG": how loud is the edited line in it?
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#dl')]), svg = readFileSync(await d.path(), 'utf8');
    if (save) writeFileSync(save, svg);
    const xml = /<audio-code[\s\S]*<\/audio-code>/.exec(svg)[0], m = xmlToModel(xml), t = m.tracks.find((x) => /Indeed\.$/.test(x.text ?? '')), y = decodeModel(m).slice(t.at * m.sr, t.at * m.sr + t.frames * m.hop);
    r.natural.downloadedDb = +(10 * Math.log10(y.reduce((s, v) => s + v * v, 0) / y.length)).toFixed(1);
    const t1 = Date.now();
    await built(p, () => p.fill('#src', edited.replace('Indeed.', 'Indeed so.')));
    await quiet(p);
    r.again = { ...await read(p), ms: Date.now() - t1 };
  }
  if (!model) {
    const f = await natural('throw new Error("no such part")');
    await f.click('#natural');
    await f.waitForFunction(() => /did not work/.test(document.getElementById('mixmsg').textContent), null, { timeout: 30000 });
    r.failed = await read(f);
  }
}
await browser.close();
server.close();
console.log(JSON.stringify(r));
