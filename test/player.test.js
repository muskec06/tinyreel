// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { compile } from '../src/index.js';

const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));

test('the player works from the keyboard: Space plays and pauses, arrows seek 2 s', { skip: !chrome && 'no Chrome' }, async () => {
  const { chromium } = await import('playwright-core');
  const { svg } = await compile('reel 320x180 10s poster=5\nrect r 0,0 40x40\nmove r 0s..10s to=200,0', { voice: null });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'k.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const pg = await browser.newPage();
    await pg.goto(pathToFileURL(f).href);
    await pg.waitForFunction(() => window.tinyreel);
    const root = await pg.evaluate(() => [document.documentElement.getAttribute('tabindex'), document.documentElement.getAttribute('aria-roledescription')]);
    assert.deepEqual(root, ['0', 'video']);
    const clock = () => pg.evaluate(() => parseFloat(/([\d.]+) \//.exec(document.querySelector('[data-ui] text').textContent)[1]));
    await pg.focus('svg');
    assert.equal(await clock(), 5);
    await pg.keyboard.press('ArrowRight');
    assert.equal(await clock(), 7);
    await pg.keyboard.press('ArrowLeft');
    await pg.keyboard.press('ArrowLeft');
    assert.equal(await clock(), 3);
    await pg.keyboard.press('Space');
    await pg.waitForTimeout(600);
    await pg.keyboard.press('Space');
    const t = await clock();
    assert.ok(t > 3.2 && t < 5, `played from 3 s for about 0.6 s, at ${t}`);
    await pg.keyboard.press('Enter');
    await pg.waitForTimeout(300);
    assert.ok((await clock()) > t, 'Enter plays too');
  } finally { await browser.close(); }
});

test('render --no-subs leaves the drawn subtitles out and still writes the .vtt', { skip: !chrome && 'no Chrome', timeout: 120000 }, async () => {
  const { execFileSync } = await import('node:child_process');
  const { readFileSync } = await import('node:fs');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-'));
  const base = 'reel 320x180 4s poster=2\nrect r 20,20 60x60 fill=#38bdf8';
  const run = (svg, name, ...flags) => {
    writeFileSync(join(dir, `${name}.svg`), svg);
    execFileSync(process.execPath, ['tools/render.mjs', join(dir, `${name}.svg`), '-o', join(dir, `${name}.png`), '--still', '2', '--scale', '1', ...flags], { env: { ...process.env, CHROME_PATH: chrome } });
    return readFileSync(join(dir, `${name}.png`));
  };
  const said = (await compile(`${base}\nsay 0.5s "A short line."`, { voice: null })).svg;
  const plain = (await compile(base, { voice: null })).svg;
  assert.notDeepEqual(run(said, 'with'), run(plain, 'plain'), 'the subtitle is drawn by default');
  assert.deepEqual(run(said, 'clean', '--no-subs'), run(plain, 'plain2'), 'with --no-subs the frame is the scene without its subtitle');
  execFileSync(process.execPath, ['tools/render.mjs', join(dir, 'with.svg'), '-o', join(dir, 'v.mp4'), '--fps', '5', '--scale', '1', '--no-subs'], { env: { ...process.env, CHROME_PATH: chrome } });
  assert.match(readFileSync(join(dir, 'v.vtt'), 'utf8'), /A short line\./);
});
