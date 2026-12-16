#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Stills for docs/LANGUAGE.md: every ```reel block is compiled (no voice) and rendered at its poster= time to
// <out>/<name>.png, where <name> is the alt text of the ![name](…) image right after the block. Built in Pages CI
// (media/lang/), never committed. A block with no image after it is only compiled.
//   node tools/language-stills.mjs [--out media/lang] [--check]   (--check: compile only, no browser)
//   node tools/language-stills.mjs --links   (add or refresh the "Open in the playground" link under each still)
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { compile } from '../src/index.js';
import { shareLink } from './share.mjs';

/** The page with an "Open in the playground" link (the scene in the URL) after each block's still. */
export function withLinks(md) {
  return md.replace(/```reel\n([\s\S]*?)```\n(!\[[\w-]+\]\([^)]*\)\n)(?:\[Open in the playground\]\([^)]*\)\n)?/g,
    (_, src, img) => `\`\`\`reel\n${src}\`\`\`\n${img}[Open in the playground](${shareLink(src)})\n`);
}

/** The reel code blocks of a Markdown page, each with the still name that follows it (or null). */
export function blocks(md) {
  const out = [], re = /```reel\n([\s\S]*?)```\n(?:!\[([\w-]+)\]\([^)]*\/\2\.png\))?/g;
  for (let m; (m = re.exec(md));) out.push({ src: m[1], name: m[2] ?? null });
  return out;
}

if (process.argv[1] && process.argv[1].endsWith('language-stills.mjs')) {
  const a = process.argv.slice(2), oi = a.indexOf('--out'), out = oi >= 0 ? a[oi + 1] : 'media/lang', check = a.includes('--check');
  if (a.includes('--links')) {
    const md = readFileSync('docs/LANGUAGE.md', 'utf8'), next = withLinks(md);
    if (next !== md) writeFileSync('docs/LANGUAGE.md', next);
    console.log(`language: links ${next === md ? 'already current' : 'updated'}`); process.exit(0);
  }
  const list = blocks(readFileSync('docs/LANGUAGE.md', 'utf8')), bad = [];
  const built = [];
  for (const b of list) {
    const r = await compile(b.src, { voice: null });
    const warn = r.warnings.filter((w) => !/no voice engine/.test(w));
    if (warn.length) bad.push(`${b.name ?? b.src.split('\n')[0]}: ${warn.join('; ')}`);
    built.push({ ...b, svg: r.svg });
  }
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  if (check) { console.log(`language: ${list.length} blocks compile`); process.exit(0); }
  const { chromium } = await import('playwright-core');
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  const page = await browser.newPage({ deviceScaleFactor: 2 }), tmp = join(tmpdir(), `tinyreel-lang-${process.pid}.svg`);
  mkdirSync(out, { recursive: true });
  let n = 0;
  for (const b of built.filter((x) => x.name)) {
    writeFileSync(tmp, b.svg);
    await page.goto(pathToFileURL(resolve(tmp)).href);
    await page.waitForFunction(() => window.tinyreel);
    const { w, h } = await page.evaluate(() => {
      const v = document.documentElement.viewBox.baseVal, r = document.documentElement;
      tinyreel.hideUi(); tinyreel.seek(parseFloat(r.getAttribute('data-poster') || String(tinyreel.duration / 2)));
      return { w: v.width, h: v.height };
    });
    await page.setViewportSize({ width: Math.round(w), height: Math.round(h) });
    await page.waitForTimeout(50);
    await page.screenshot({ path: join(out, `${b.name}.png`) });
    n++;
  }
  rmSync(tmp, { force: true });
  await browser.close();
  console.log(`language: ${list.length} blocks compile, ${n} stills in ${out}/`);
}
