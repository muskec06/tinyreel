#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Visual check: two frames of every gallery scene, shrunk to 32x18 grey cells, against bench/stills.json.
// Small cells hide font differences between machines but catch a shape that moved, vanished or changed colour.
//
//   node tools/stills-check.mjs            compare; exit 1 when a frame moved more than the tolerance
//   node tools/stills-check.mjs --update   write bench/stills.json from this machine
//
// Needs playwright-core and Chrome/Chromium ($CHROME_PATH or common paths), like tools/render.mjs.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const GW = 32, GH = 18, MEAN = 4, CELL = 160; // tolerance: mean cell difference and worst cell, out of 255
const REF = 'bench/stills.json', update = process.argv.includes('--update');
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const names = only.length ? only : readdirSync('docs/gallery').filter((f) => /^[\w.-]+\.svg$/.test(f) && !f.includes('.preview')).map((f) => f.slice(0, -4)).sort();

const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage({ deviceScaleFactor: 1 }), lab = await browser.newPage();

/** Mean luma of each cell of a PNG, as hex (2 chars a cell). */
const cells = (png) => lab.evaluate(async ([b64, gw, gh]) => {
  const img = new Image();
  img.src = `data:image/png;base64,${b64}`;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.width; c.height = img.height;
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height).data, sum = new Float64Array(gw * gh), n = new Float64Array(gw * gh);
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
    const k = Math.min(gh - 1, Math.floor((y * gh) / c.height)) * gw + Math.min(gw - 1, Math.floor((x * gw) / c.width)), i = (y * c.width + x) * 4;
    sum[k] += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; n[k]++;
  }
  return Array.from(sum, (s, k) => Math.round(s / n[k]).toString(16).padStart(2, '0')).join('');
}, [png.toString('base64'), GW, GH]);

const ref = existsSync(REF) ? JSON.parse(readFileSync(REF, 'utf8')) : {}, out = {}, bad = [];
for (const name of names) {
  await page.goto(pathToFileURL(resolve(`docs/gallery/${name}.svg`)).href);
  await page.waitForFunction(() => window.tinyreel);
  const { w, h, dur, poster } = await page.evaluate(() => {
    const v = document.documentElement.viewBox.baseVal; tinyreel.hideUi();
    return { w: v.width, h: v.height, dur: tinyreel.duration, poster: parseFloat(document.documentElement.getAttribute('data-poster') || 'NaN') };
  });
  await page.setViewportSize({ width: Math.round(w), height: Math.round(h) });
  out[name] = {};
  for (const t of [Number.isFinite(poster) ? poster : dur / 3, +(dur * 0.8).toFixed(2)]) {
    await page.evaluate((s) => tinyreel.seek(s), t);
    const got = await cells(await page.screenshot({ type: 'png' })), want = ref[name]?.[t];
    out[name][t] = got;
    if (update || !want) continue;
    const diff = Array.from({ length: GW * GH }, (_, k) => Math.abs(parseInt(got.substr(2 * k, 2), 16) - parseInt(want.substr(2 * k, 2), 16)));
    const mean = diff.reduce((a, b) => a + b, 0) / diff.length, worst = Math.max(...diff), at = diff.indexOf(worst);
    const line = `${name} @${t}s: mean ${mean.toFixed(1)}, worst ${worst} at cell ${at % GW},${Math.floor(at / GW)}`;
    if (mean > MEAN || worst > CELL) bad.push(line); else if (process.argv.includes('--verbose')) console.log(line);
  }
}
await browser.close();
if (update) {
  writeFileSync(REF, JSON.stringify({ ...ref, ...out }, null, 1) + '\n');
  console.log(`wrote ${REF}: ${names.length} scenes, ${GW}x${GH} cells`);
} else {
  const missing = names.filter((n) => !ref[n]);
  if (missing.length) console.log(`no reference yet: ${missing.join(', ')} (run with --update)`);
  console.log(bad.length ? `frames that moved:\n${bad.join('\n')}` : `stills: ${names.length - missing.length} scenes match (mean ≤ ${MEAN}, cell ≤ ${CELL})`);
  if (bad.length) process.exit(1);
}
