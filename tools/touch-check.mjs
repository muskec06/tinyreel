#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The player on a touch screen: a gallery SVG opened on its own as an iPhone 13 (Chromium with touch). A tap plays,
// another pauses; a touch drag along the bottom strip seeks; that strip is at least 24 CSS px high at the shown size.
//   node tools/touch-check.mjs [hello passwords …] [--still out/touch.png]
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const a = process.argv.slice(2), si = a.indexOf('--still'), still = si >= 0 ? a.splice(si, 2)[1] : null;
const names = a.length ? a : ['hello', 'passwords'];
const { chromium, devices } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
try {
  for (const name of names) {
    const ctx = await browser.newContext({ ...devices['iPhone 13'] }), page = await ctx.newPage();
    await page.goto(pathToFileURL(resolve(`docs/gallery/${name}.svg`)).href);
    await page.waitForFunction(() => document.querySelector('[data-ui] text')?.textContent.includes('/'), null, { timeout: 15000 });
    const label = () => page.evaluate(() => document.querySelector('[data-ui] text').textContent);
    const box = await page.evaluate(() => { const r = document.documentElement.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    // a tap in the middle plays, a second tap pauses
    await page.touchscreen.tap(box.x + box.w / 2, box.y + box.h / 3);
    await page.waitForTimeout(400);
    if (!(await label()).includes('❚❚')) errors.push(`${name}: a tap did not play (${await label()})`);
    await page.touchscreen.tap(box.x + box.w / 2, box.y + box.h / 3);
    await page.waitForTimeout(200);
    if (!(await label()).startsWith('▶')) errors.push(`${name}: a second tap did not pause (${await label()})`);
    // the seek strip: high enough to hit, and a drag along it moves the time
    const strip = await page.evaluate(() => { const r = [...document.querySelectorAll('[data-ui] rect')].at(-1).getBoundingClientRect(); return { top: r.top, h: r.height }; });
    if (strip.h < 24) errors.push(`${name}: the seek strip is ${strip.h.toFixed(1)} CSS px high`);
    const cdp = await ctx.newCDPSession(page), y = strip.top + strip.h / 2;
    const touch = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await touch('touchStart', box.x + box.w * 0.1);
    for (const f of [0.2, 0.35, 0.5, 0.6]) await touch('touchMove', box.x + box.w * f);
    await touch('touchEnd');
    await page.waitForTimeout(200);
    const [now, dur] = (await label()).replace(/^\S+\s+/, '').split('/').map(parseFloat);
    if (!(Math.abs(now / dur - 0.6) < 0.03)) errors.push(`${name}: a drag to 60 % of the bar left the time at ${now} of ${dur} s`);
    if (!(await label()).startsWith('▶')) errors.push(`${name}: a drag while paused started playback`);
    if (still && name === names[0]) await page.screenshot({ path: still });
    console.log(`${name}: tap plays and pauses; seek strip ${strip.h.toFixed(0)} CSS px; a drag to 60 % shows ${now} of ${dur} s`);
    await ctx.close();
  }
} finally { await browser.close(); }
if (errors.length) { console.error(`touch: ${errors.join('; ')}`); process.exit(1); }
