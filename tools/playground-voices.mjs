#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Who speaks in the playground: which say lines keep the recorded voice and which the browser reads, for an example
// from the menu, the same with one line edited, with "One voice for all lines", and opened from a share link.
//   node tools/playground-voices.mjs [example] [-o edited.png]     prints one JSON line
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { deflateRawSync } from 'node:zlib';

const a = process.argv.slice(2), oi = a.indexOf('-o'), out = oi >= 0 ? a.splice(oi, 2)[1] : null, ex = a[0] ?? 'hello';
const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json' };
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
  return { lines: all.length, browser: all.filter((x) => x.getAttribute('frames') === '0').length, marked: document.querySelectorAll('#lane .browser').length, message: el('mix').hidden ? '' : el('mixmsg').textContent, choice: !el('mix').hidden && !el('onelabel').hidden };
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
await browser.close();
server.close();
console.log(JSON.stringify(r));
