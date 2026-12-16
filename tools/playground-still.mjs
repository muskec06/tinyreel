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

const a = process.argv.slice(2), oi = a.indexOf('-o'), out = oi >= 0 ? a.splice(oi, 2)[1] : 'out/playground.png', ex = a[0] || 'passwords';
const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/plain', '.reel': 'text/plain' };
const server = createServer((req, res) => {
  let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!p.startsWith(ROOT) || !existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const port = server.address().port;

const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`http://127.0.0.1:${port}/playground/?ex=${ex}`);
await page.waitForFunction(() => document.querySelector('#stage svg') && document.querySelector('#s-svg').textContent !== '–', null, { timeout: 30000 });
const err = await page.textContent('#err');
const sound = await page.textContent('#s-snd');
await page.screenshot({ path: out });
await browser.close();
server.close();
if (err || errors.length) { console.error(`playground: ${err || errors.join('; ')}`); process.exit(1); }
console.log(`${out}  playground built "${ex}" without errors; sound ${sound}`);
