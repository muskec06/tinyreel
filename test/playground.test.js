// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const dir = chrome ? mkdtempSync(join(tmpdir(), 'tinyreel-pg-')) : '';
const still = (ex) => execFileSync(process.execPath, ['tools/playground-still.mjs', ex, '-o', join(dir, `${ex}.png`)], { encoding: 'utf8', env: { ...process.env, CHROME_PATH: chrome } });

test('the playground offers captions only for a scene with subtitles, one cue per subtitle', { skip: !chrome && 'no Chrome', timeout: 120000 }, () => {
  assert.match(still('countdown'), /captions button saves 4 cues/);
  assert.match(still('banner'), /no subtitles, no captions button/);
});

test('the playground lists every example in examples/', async () => {
  const { readFileSync, readdirSync } = await import('node:fs');
  const html = readFileSync(new URL('../playground/index.html', import.meta.url), 'utf8');
  const listed = /const EXAMPLES = \[([^\]]*)\]/.exec(html)[1].split(',').map((x) => x.trim().replace(/'/g, ''));
  const files = readdirSync(new URL('../examples/', import.meta.url)).filter((f) => f.endsWith('.reel')).map((f) => f.slice(0, -5));
  assert.deepEqual([...listed].sort(), files.sort());
});

test('playground voices: a share link keeps the recorded voice, an edited line is named, one voice reads all on request', { skip: !chrome && 'no Chrome', timeout: 120000 }, () => {
  const r = JSON.parse(execFileSync(process.execPath, ['tools/playground-voices.mjs', 'hello'], { encoding: 'utf8', env: { ...process.env, CHROME_PATH: chrome } }));
  const n = r.menu.lines;
  assert.ok(n > 1);
  for (const k of ['menu', 'link', 'undone']) assert.deepEqual([r[k].browser, r[k].message], [0, ''], k);
  for (const k of ['edited', 'linkEdited']) { assert.deepEqual([r[k].browser, r[k].marked, r[k].choice], [1, 1, true], k); assert.match(r[k].message, /^Line \d+ is new or changed/); }
  assert.deepEqual([r.oneVoice.browser, r.oneVoice.choice], [n, true]);
  // the natural voice (a stand-in worker): offered with its size, speaks the edited line and the next edit; a failure is said and can be tried again
  assert.match(r.offer.natural, /^Natural voice \(about \d+ MB, once\)$/);
  for (const k of ['natural', 'again']) assert.deepEqual([r[k].browser, r[k].message], [0, ''], k);
  assert.ok(r.natural.downloadedDb > -40, `the edited line in the downloaded SVG is at ${r.natural.downloadedDb} dB`);
  assert.match(r.failed.message, /^The natural voice did not work \(.+\)\. Line \d+ is new or changed/);
  assert.match(r.failed.natural, /^Try/);
});
