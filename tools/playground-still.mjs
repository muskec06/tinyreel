#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Open the playground on a local static server, build one example and take a screenshot.
// Fails when the page shows a build error or a browser error.
//   node tools/playground-still.mjs [example] [-o out/playground.png]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const a = process.argv.slice(2), phone = a.includes('--phone') && a.splice(a.indexOf('--phone'), 1), oi = a.indexOf('-o'), out = oi >= 0 ? a.splice(oi, 2)[1] : phone ? 'out/playground-phone.png' : 'out/playground.png', ex = a[0] || 'passwords';
const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/plain', '.reel': 'text/plain' };
const server = createServer((req, res) => {
  let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!p.startsWith(ROOT) || !existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const port = server.address().port;

const { chromium, devices } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = phone ? await (await browser.newContext({ ...devices['iPhone 13'] })).newPage() : await browser.newPage({ viewport: { width: 1280, height: 720 } }), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
if (phone && ex === 'listen') {
  // the listening page: every control and row inside the screen, no sideways scroll
  await page.goto(`http://127.0.0.1:${port}/playground/listen.html`);
  await page.waitForFunction(() => /made and encoded/.test(document.getElementById('status').textContent), null, { timeout: 90000 });
  const bad = await page.evaluate(() => {
    const W = Math.min(innerWidth, screen.width), out = [];
    for (const el of document.querySelectorAll('h1, p, table, tr, td, button, canvas, svg')) {
      if (getComputedStyle(el).display === 'none') continue;
      const r = el.getBoundingClientRect();
      if (r.width && (r.left < -0.5 || r.right > W + 0.5)) out.push(`${el.tagName.toLowerCase()} ${el.id || el.className || el.textContent.trim().slice(0, 20)} runs off (${Math.round(r.left)}..${Math.round(r.right)} of ${W})`);
    }
    if (document.documentElement.scrollWidth > W + 1) out.push(`the page scrolls sideways (${document.documentElement.scrollWidth} px wide)`);
    return [...new Set(out)].slice(0, 8);
  });
  await page.screenshot({ path: out.replace('playground-phone', 'listen-phone'), fullPage: true });
  await browser.close(); server.close();
  if (bad.length) { console.error(`listening page on a phone: ${bad.join('; ')}`); process.exit(1); }
  console.log(`${out.replace('playground-phone', 'listen-phone')}  listening page on a phone (iPhone 13): everything on screen, no sideways scroll`);
  process.exit(0);
}
await page.goto(`http://127.0.0.1:${port}/playground/?ex=${ex}`);
await page.waitForFunction(() => document.querySelector('#stage svg') && document.querySelector('#s-svg').textContent !== '–', null, { timeout: 30000 });
// --phone: every header control and footer item inside the screen, no sideways scroll, the picture above the editor.
if (phone) {
  const bad = await page.evaluate(() => {
    const W = Math.min(innerWidth, screen.width), out = [];
    for (const el of document.querySelectorAll('header > *, footer > *')) {
      if (el.hidden || getComputedStyle(el).display === 'none') continue;
      const r = el.getBoundingClientRect();
      if (r.width && (r.left < -0.5 || r.right > W + 0.5)) out.push(`${el.id || el.textContent.trim().slice(0, 20)} runs off the screen (${Math.round(r.left)}..${Math.round(r.right)} of ${W})`);
      if (el.tagName === 'BUTTON' && r.height > 40) out.push(`${el.textContent.trim()} wraps onto two lines`);
    }
    if (document.documentElement.scrollWidth > W + 1) out.push(`the page scrolls sideways (${document.documentElement.scrollWidth} px wide)`);
    if (document.getElementById('stage').getBoundingClientRect().top > document.getElementById('src').getBoundingClientRect().top) out.push('the editor comes before the picture');
    return out;
  });
  await page.screenshot({ path: out, fullPage: true });
  await browser.close(); server.close();
  if (bad.length) { console.error(`playground on a phone: ${bad.join('; ')}`); process.exit(1); }
  console.log(`${out}  playground on a phone (iPhone 13): every control on screen, no sideways scroll, the picture first`);
  process.exit(0);
}
const err = (await page.$$eval('#err .e', (d) => d.map((x) => x.textContent))).join('; ');
const sound = await page.textContent('#s-snd');
// The captions button shows only when the scene has subtitles, and saves the same .vtt as `tinyreel vtt`.
const cap = await page.evaluate(async () => {
  const b = document.getElementById('vtt'), subs = document.querySelectorAll('#stage .sub').length;
  if (b.hidden) return { subs, hidden: true };
  let saved = '';
  const make = URL.createObjectURL; URL.createObjectURL = (blob) => { saved = blob; return 'about:blank'; };
  const click = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () {};
  b.click(); URL.createObjectURL = make; HTMLAnchorElement.prototype.click = click;
  return { subs, hidden: false, cues: saved ? (await saved.text()).split('-->').length - 1 : -1 };
});
if (cap.hidden !== !cap.subs) errors.push(`the captions button is ${cap.hidden ? 'hidden' : 'shown'} with ${cap.subs} subtitles on the stage`);
else if (!cap.hidden && cap.cues !== cap.subs) errors.push(`the captions button saved ${cap.cues} cues for ${cap.subs} subtitles`);
await page.screenshot({ path: out });
// The voice lane: one bar per say line; clicking a bar selects its line.
const bars = await page.$$eval('#lane div', (d) => d.map((x) => +x.textContent));
const says = await page.evaluate(() => document.getElementById('src').value.split('\n').map((l, i) => (/^\s*say\b/.test(l) ? i + 1 : 0)).filter(Boolean));
if ([...bars].sort((x, y) => x - y).join() !== says.join()) errors.push(`the voice lane shows lines ${bars} but the say lines are ${says}`);
if (bars.length) {
  await page.click(`#lane div >> nth=${bars.length - 1}`);
  const sel = await page.evaluate(() => { const s = document.getElementById('src'); return s.value.slice(0, s.selectionStart).split('\n').length; });
  if (sel !== bars.at(-1)) errors.push(`clicking the voice bar of line ${bars.at(-1)} selected line ${sel}`);
}
// A broken line must show as an error mark on that line in the gutter.
const n = await page.evaluate(() => { const s = document.getElementById('src'); s.value += '\nrect broken 0,0'; s.dispatchEvent(new Event('input')); return s.value.split('\n').length; });
await page.waitForFunction((ln) => document.querySelector('#gut .e')?.textContent.endsWith(` ${ln}`), n, { timeout: 10000 })
  .catch(() => errors.push(`no error mark on line ${n} for a broken rect`));
await page.screenshot({ path: out.replace(/\.png$/, '-error.png') });
await page.click('#err .e');
const picked = await page.evaluate(() => { const s = document.getElementById('src'); return s.value.slice(0, s.selectionStart).split('\n').length; });
if (picked !== n) errors.push(`clicking the error selected line ${picked}, not ${n}`);
// A typo shows a "fix" button; one click puts the suggested word on the line and the error goes away.
await page.evaluate(() => { const s = document.getElementById('src'); s.value = 'reel 320x180 2s\nrcet box 20,20 40x40\n'; s.dispatchEvent(new Event('input')); });
await page.waitForSelector('#err .fix', { timeout: 10000 }).catch(() => errors.push('no fix button for "rcet"'));
if (await page.$('#err .fix')) {
  await page.click('#err .fix');
  await page.waitForFunction(() => !document.querySelector('#err .e'), null, { timeout: 10000 }).catch(() => errors.push('the error stayed after the fix'));
  const line = await page.evaluate(() => document.getElementById('src').value.split('\n')[1]);
  if (line !== 'rect box 20,20 40x40') errors.push(`the fix button wrote "${line}"`);
}
// Alt+Enter on a line applies its fix; Ctrl+Z takes it back.
await page.evaluate(() => { const s = document.getElementById('src'); s.value = 'reel 320x180 2s\nrect box 20,20 40x40\nfade bxo 0s..1s\n'; s.dispatchEvent(new Event('input')); });
await page.waitForSelector('#err .fix', { timeout: 10000 }).catch(() => errors.push('no fix button for "bxo"'));
await page.evaluate(() => { const s = document.getElementById('src'); s.focus(); s.setSelectionRange(s.value.indexOf('fade') + 2, s.value.indexOf('fade') + 2); });
await page.keyboard.press('Alt+Enter');
const after = await page.evaluate(() => document.getElementById('src').value.split('\n')[2]);
if (after !== 'fade box 0s..1s') errors.push(`Alt+Enter wrote "${after}"`);
await page.keyboard.press('Control+z');
const undone = await page.evaluate(() => document.getElementById('src').value.split('\n')[2]);
if (undone !== 'fade bxo 0s..1s') errors.push(`Ctrl+Z after a fix gave "${undone}"`);
await browser.close();
server.close();
if (err || errors.length) { console.error(`playground: ${err || errors.join('; ')}`); process.exit(1); }
console.log(`${out}  playground built "${ex}" without errors; sound ${sound}; ${bars.length} voices in the lane; ${cap.hidden ? 'no subtitles, no captions button' : `captions button saves ${cap.cues} cues`}; a fix button and Alt+Enter mend a typo, Ctrl+Z undoes it; a broken line is marked in the gutter`);
