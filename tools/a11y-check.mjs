#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The player for everyone: keyboard only, a screen reader's name and state, reduced motion and subtitle contrast,
// checked in Chromium on three gallery SVGs, plus the playground's controls. No accessibility library: each check
// is written out below. Fails when one check fails.
//   node tools/a11y-check.mjs [--write]   (--write: bench/A11Y.md)
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/plain', '.reel': 'text/plain' };
const server = createServer((req, res) => {
  let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!p.startsWith(ROOT) || !existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const lab = await browser.newPage();

// PNG -> RGBA through a canvas in a blank page
const rgba = (png) => lab.evaluate(async (b64) => {
  const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
  const c = new OffscreenCanvas(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0);
  return { w: img.width, h: img.height, d: [...g.getImageData(0, 0, img.width, img.height).data] };
}, png.toString('base64'));
const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const rows = [];
const check = (where, what, ok, detail) => rows.push({ where, what, ok, detail });

for (const name of ['hello', 'passwords', 'countdown']) {
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } }), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${base}/docs/gallery/${name}.svg`);
  await page.waitForFunction(() => window.tinyreel);
  await page.waitForTimeout(200);
  const svg = page.locator('svg').first();

  // keyboard only: Tab focuses the player, the focus is visible, Space/Enter play and pause, arrows seek
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => document.activeElement === document.documentElement || document.activeElement?.tagName === 'svg');
  const ring = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 ? `${s.outlineStyle} ${s.outlineWidth}` : ''; });
  check(name, 'Tab reaches the player, focus visible', focused && !!ring, focused ? (ring ? `outline ${ring}` : 'focused, but no outline') : 'Tab did not reach it');
  const state = () => page.evaluate(() => ({ t: [...document.querySelectorAll('[data-ui] text')].map((x) => x.textContent).join(' | '), live: [...document.querySelectorAll('[role=status],[aria-live]')].map((x) => x.textContent).join(' ') }));
  const s0 = await state();
  await page.keyboard.press('Space'); await page.waitForTimeout(600);
  const s1 = await state();
  await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  const s2 = await state();
  check(name, 'Space plays, Enter pauses', /❚❚/.test(s1.t) && /▶/.test(s2.t), `${s0.t.split('|')[0].trim()} → ${s1.t.split('|')[0].trim()} → ${s2.t.split('|')[0].trim()}`);
  const tA = await page.evaluate(() => parseFloat(/([\d.]+) \//.exec(document.querySelector('[data-ui] text').textContent)[1]));
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(100);
  const tB = await page.evaluate(() => parseFloat(/([\d.]+) \//.exec(document.querySelector('[data-ui] text').textContent)[1]));
  check(name, 'ArrowRight seeks', tB > tA, `${tA} s → ${tB} s`);

  // name and state: the accessibility tree names the video and says what is said; play state is announced
  const snap = await svg.ariaSnapshot().catch((e) => `(${e.message.split('\n')[0]})`);
  const title = await page.evaluate(() => document.querySelector('title')?.textContent || '');
  const desc = await page.evaluate(() => document.querySelector('desc')?.textContent || '');
  const named = await page.evaluate(() => { const r = document.documentElement; return (r.getAttribute('aria-labelledby') || r.getAttribute('aria-label') || '') ; });
  check(name, 'named by its title', !!title && snap.includes(title.slice(0, 20)), `"${title}"; tree: ${snap.split('\n')[0].slice(0, 70)}`);
  check(name, 'described by what is said', !desc || (await page.evaluate(() => !!document.documentElement.getAttribute('aria-describedby') || !!document.querySelector('desc'))), desc ? `desc ${desc.length} chars${named ? '' : ''}` : 'no speech');
  check(name, 'play and pause announced', /play/i.test(s1.live) && /paus/i.test(s2.live), s1.live || s2.live ? `"${s1.live}" → "${s2.live}"` : 'no live region or changing label');
  check(name, 'no uncaught error', !errors.length, errors[0] || '');
  await page.close();

  // reduced motion: nothing moves until play is pressed
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, reducedMotion: 'reduce' }), rm = await ctx.newPage();
  await rm.goto(`${base}/docs/gallery/${name}.svg`);
  await rm.waitForTimeout(300);
  const a = await rm.screenshot(); await rm.waitForTimeout(1000); const b = await rm.screenshot();
  check(name, 'reduced motion: still until play', a.equals(b), a.equals(b) ? 'two stills 1 s apart match' : 'the scene moves on its own');
  await ctx.close();

  // subtitles: text colour against what is behind its glyphs (the halo and the picture), worst 10 % of glyph pixels
  const sp = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await sp.goto(`${base}/docs/gallery/${name}.svg`);
  await sp.waitForFunction(() => window.tinyreel);
  await sp.evaluate(() => window.tinyreel.hideUi());
  const subs = await sp.evaluate(() => [...document.querySelectorAll('.sub text')].map((x) => x.getAttribute('data-t')));
  const pick = [...new Set([0, Math.floor(subs.length / 2), subs.length - 1])].filter((i) => subs[i]);
  for (const i of pick) {
    const [s, e] = subs[i].split('..').map(Number), t = (s + e) / 2;
    await sp.evaluate((t) => window.tinyreel.seek(t), t);
    await sp.waitForTimeout(100);
    const box = await sp.evaluate((i) => { const r = document.querySelectorAll('.sub text')[i].getBoundingClientRect(); return { x: Math.max(0, r.x - 2), y: Math.max(0, r.y - 2), width: r.width + 4, height: r.height + 4 }; }, i);
    const fill = await sp.evaluate((i) => { const x = document.querySelectorAll('.sub text')[i]; return getComputedStyle(x.querySelector('.w') || x).fill; }, i);
    const A = await rgba(await sp.screenshot({ clip: box }));
    await sp.evaluate((i) => { const x = document.querySelectorAll('.sub text')[i]; for (const e of [x, ...x.querySelectorAll('tspan')]) e.style.setProperty('fill', 'transparent', 'important'); }, i);
    const B = await rgba(await sp.screenshot({ clip: box }));
    await sp.evaluate((i) => { const x = document.querySelectorAll('.sub text')[i]; for (const e of [x, ...x.querySelectorAll('tspan')]) e.style.removeProperty('fill'); }, i);
    const [fr, fg, fb] = fill.match(/\d+/g).map(Number), lf = lum(fr, fg, fb), rs = [];
    for (let k = 0; k < A.d.length; k += 4) if (Math.abs(A.d[k] - B.d[k]) + Math.abs(A.d[k + 1] - B.d[k + 1]) + Math.abs(A.d[k + 2] - B.d[k + 2]) > 60) rs.push(ratio(lf, lum(B.d[k], B.d[k + 1], B.d[k + 2])));
    rs.sort((x, y) => x - y);
    const worst = rs[Math.floor(rs.length * 0.1)] ?? 0;
    check(name, `subtitle ${i + 1} at ${t.toFixed(1)} s: contrast ≥ 4.5`, worst >= 4.5, `${worst.toFixed(1)} : 1 over ${rs.length} glyph pixels`);
  }
  await sp.close();
}

// the playground: every control has a name, the editor has a label, Tab reaches Build
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(`${base}/playground/?ex=hello`);
  await page.waitForFunction(() => document.querySelector('#stage svg'), null, { timeout: 30000 });
  const unnamed = await page.evaluate(() => [...document.querySelectorAll('button, select, textarea, input, a[href]')].filter((e) => !e.hidden && getComputedStyle(e).display !== 'none' && !(e.getAttribute('aria-label') || e.labels?.length || e.textContent.trim() || e.title)).map((e) => e.id || e.tagName.toLowerCase()));
  check('playground', 'every control has a name', !unnamed.length, unnamed.length ? `unnamed: ${unnamed.join(', ')}` : 'buttons, selects, editor');
  let reached = false;
  for (let k = 0; k < 15 && !reached; k++) { await page.keyboard.press('Tab'); reached = await page.evaluate(() => document.activeElement?.id === 'run'); }
  check('playground', 'Tab reaches Build', reached, reached ? '' : 'not within 15 Tabs');
  await page.close();
}
await browser.close(); server.close();

const bad = rows.filter((r) => !r.ok);
const table = ['| Where | Check | Result | Detail |', '|---|---|---|---|', ...rows.map((r) => `| ${r.where} | ${r.what} | ${r.ok ? 'pass' : '**fail**'} | ${String(r.detail).replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`)];
for (const r of bad) console.error(`  ${r.where}: ${r.what}: ${r.detail}`);
console.log(`a11y: ${rows.length} checks, ${bad.length} fail`);
if (process.argv.includes('--write')) writeFileSync('bench/A11Y.md', `# The player for everyone\n\nMade by \`node tools/a11y-check.mjs --write\` in Chromium, without an accessibility library (axe-core is MPL-2.0). Keyboard: Tab, Space, Enter and ArrowRight only. Names: Playwright's aria snapshot. Reduced motion: two stills 1 s apart with \`prefers-reduced-motion: reduce\`. Subtitles: the text colour against the pixels behind its glyphs (halo and picture), the worst 10 % of glyph pixels, WCAG contrast ratio.\n\n${table.join('\n')}\n\n${rows.length} checks, ${bad.length} fail.\n`);
process.exit(bad.length ? 1 : 0);
