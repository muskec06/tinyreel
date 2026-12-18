#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The playground under bad input: paste huge, binary and all-error scenes, open broken share links,
// press Build, Alt+Enter and Share, and count uncaught errors, console errors and freezes.
// Fails on any uncaught error, any freeze over 2 s or a case with no picture and no message.
//   node tools/playground-fuzz.mjs [--write]   (--write: bench/PLAYGROUND-FUZZ.md)
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { deflateRawSync } from 'node:zlib';

const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/plain', '.reel': 'text/plain' };
const server = createServer((req, res) => {
  let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!p.startsWith(ROOT) || !existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const port = server.address().port;

// deterministic inputs
let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32);
const hello = readFileSync('examples/hello.reel', 'utf8');
const big = (() => { let s = 'reel 1280x720 10s\n'; while (s.length < 1 << 20) s += `text t${s.length} ${Math.floor(rnd() * 1200)},${Math.floor(rnd() * 700)} "line ${s.length}" size=14\n`; return s; })();
const binary = Array.from({ length: 4000 }, () => String.fromCharCode(Math.floor(rnd() * 32))).join('') + '\0'.repeat(50) + hello;
const longLine = `reel 640x360 3s\ntext long 20,40 "${'x'.repeat(20000)}" size=12\n`;
const shapes = 'reel 1280x720 6s\n' + Array.from({ length: 5000 }, (_, i) => `rect r${i} ${i % 1200},${(i * 7) % 700} 20x20 fill=#${((i * 2654435761) >>> 8).toString(16).padStart(6, '0').slice(0, 6)}`).join('\n') + '\n';
const allErr = 'reel 640x360 2s\n' + Array.from({ length: 400 }, (_, i) => `recct b${i} ${i},${i} 10x10 fill=#fff`).join('\n');
const z = (t) => deflateRawSync(Buffer.from(t)).toString('base64url');
const CASES = [
  { name: 'paste: 1 MB scene', paste: big },
  { name: 'paste: control characters and NUL', paste: binary },
  { name: 'paste: one 20,000-character line', paste: longLine },
  { name: 'paste: 5,000 shapes', paste: shapes },
  { name: 'paste: every line an error (400)', paste: allErr },
  { name: 'share link: #z= broken', hash: 'z=@@notbase64' },
  { name: 'share link: #z= valid base64, not deflate', hash: 'z=' + Buffer.from('hello there').toString('base64url') },
  { name: 'share link: #z= empty', hash: 'z=' },
  { name: 'share link: #z= 2 MB', hash: 'z=' + z(big + big) },
];

const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, permissions: ['clipboard-read', 'clipboard-write'] });

// time until the page answers again: a round trip through its main thread
async function settle(page) { const t = Date.now(); await page.evaluate(() => new Promise((r) => setTimeout(r, 0))); return Date.now() - t; }
const shown = (page) => page.evaluate(() => ({ err: (document.getElementById('err').firstChild?.textContent ?? '').slice(0, 160), pic: !!document.querySelector('#stage svg') }));

const rows = [];
for (const c of CASES) {
  const page = await ctx.newPage(), uncaught = [], consoleErr = [];
  page.setDefaultTimeout(15000);
  page.on('pageerror', (e) => uncaught.push(e.message.slice(0, 120)));
  page.on('console', (m) => m.type() === 'error' && !/favicon|404|media\/index/.test(m.text()) && consoleErr.push(m.text().slice(0, 120)));
  let freeze = 0;
  const step = async (fn) => {
    const t = Date.now();
    try { await fn(); await page.waitForTimeout(500); freeze = Math.max(freeze, Date.now() - t - 500 + (await settle(page))); } catch (e) { freeze = Math.max(freeze, Date.now() - t); uncaught.push(`no answer: ${e.message.split('\n')[0].slice(0, 80)}`); }
  };
  await step(() => page.goto(`http://127.0.0.1:${port}/playground/?ex=hello${c.hash ? '#' + c.hash : ''}`, { waitUntil: 'load' }));
  await page.waitForFunction(() => document.getElementById('err').textContent || document.querySelector('#stage svg'), null, { timeout: 30000 }).catch(() => {});
  if (c.paste) {
    await step(() => page.evaluate((t) => { const s = document.getElementById('src'); s.focus(); s.value = t; s.dispatchEvent(new Event('input')); }, c.paste));
    await page.waitForTimeout(400);
    freeze = Math.max(freeze, await settle(page));
  }
  await step(() => page.click('#run'));
  await step(() => page.evaluate(() => { const s = document.getElementById('src'); s.focus(); s.setSelectionRange(0, 0); }).then(() => page.keyboard.press('Alt+Enter')));
  await step(() => page.click('#share'));
  const s = await shown(page).catch(() => ({ err: '', pic: false }));
  rows.push({ name: c.name, uncaught, consoleErr, freeze, said: s.err ? s.err.split('\n')[0] : s.pic ? '(picture built)' : '' });
  await page.close();
}
await browser.close(); server.close();

const bad = rows.filter((r) => r.uncaught.length || r.freeze > 2000 || !r.said);
const table = ['| Input | Uncaught | Console errors | Longest freeze | What the page says |', '|---|---:|---:|---:|---|',
  ...rows.map((r) => `| ${r.name} | ${r.uncaught.length} | ${r.consoleErr.length} | ${(r.freeze / 1000).toFixed(2)} s | ${r.said.replace(/\|/g, '\\|').slice(0, 90) || '**nothing**'} |`)];
for (const r of rows) for (const e of [...r.uncaught, ...r.consoleErr]) console.error(`  ${r.name}: ${e}`);
console.log(table.join('\n'));
console.log(`playground fuzz: ${rows.length} inputs, ${bad.length} bad`);
if (process.argv.includes('--write')) {
  writeFileSync('bench/PLAYGROUND-FUZZ.md', `# The playground under bad input\n\nMade by \`node tools/playground-fuzz.mjs --write\`. Each input is pasted into the editor (or opened as a share link) in Chromium, then Build, Alt+Enter and Share are pressed. *Longest freeze* is how long the page took to answer again after one of those actions. Passing means no uncaught error, no freeze over 2 s and a picture or a message for every input.\n\n${table.join('\n')}\n\n${rows.length} inputs, ${bad.length} bad.\n`);
}
process.exit(bad.length ? 1 : 0);
