// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../bin/tinyreel.js', import.meta.url));
const ROOT = fileURLToPath(new URL('..', import.meta.url));

test('cli fuzz finds (phase 96): bad arguments fail with a message and never overwrite the input', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-cli-'));
  try {
    const reel = 'reel 200x100 2s\nrect a 10,10 20x20\n';
    writeFileSync(join(dir, 'a.reel'), reel);
    writeFileSync(join(dir, 'a.txt'), reel);
    copyFileSync(join(ROOT, 'docs/gallery/hello.svg'), join(dir, 'hello.svg'));
    const run = (...args) => spawnSync(process.execPath, [CLI, ...args], { cwd: dir, encoding: 'utf8', env: { ...process.env, TINYREEL_VOICE: 'none' } });
    const fails = (args, re) => { const p = run(...args); assert.notEqual(p.status, 0, args.join(' ')); assert.match(p.stderr, re, args.join(' ')); assert.doesNotMatch(p.stderr, /\n\s+at /); };
    fails(['build', 'a.reel', '-o', 'a.reel'], /the output a\.reel is the input file/);
    assert.equal(readFileSync(join(dir, 'a.reel'), 'utf8'), reel, 'the scene is still there');
    fails(['build', 'a.reel', '-o'], /-o needs a value/);
    fails(['build', 'a.reel', '--lang', '-o', 'x.svg'], /--lang needs a value/);
    fails(['build', 'a.reel', '--reuse', 'missing.svg'], /--reuse missing\.svg: no such file/);
    fails(['build', 'a.reel', '--sr', 'abc'], /--sr abc: give a sample rate from 8000 to 48000/);
    fails(['build', 'a.reel', '--wat'], /unknown flag --wat for "build"/);
    for (const c of ['check', 'tokens', 'share', 'stats', 'wav', 'vtt']) fails([c], new RegExp(`${c} needs a file`));
    for (const c of ['stats', 'wav', 'vtt']) fails([c, 'a.reel'], /a\.reel is not a compiled SVG: build it first/);
    assert.equal(readFileSync(join(dir, 'a.reel'), 'utf8'), reel);
    // a scene without the .reel extension builds next to itself, not over itself
    assert.equal(run('build', 'a.txt').status, 0);
    assert.match(readFileSync(join(dir, 'a.txt.svg'), 'utf8'), /^<svg/);
    assert.equal(readFileSync(join(dir, 'a.txt'), 'utf8'), reel);
    assert.equal(run('wav', 'hello.svg').status, 0, 'a compiled SVG still decodes');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('stats says what repeats saved and how many bytes come before the first sound (phase 113)', async () => {
  const { compile, loadStats } = await import('../src/index.js');
  const { longScene } = await import('../tools/long-check.mjs');
  const svg = (await compile(longScene(1), { voice: null })).svg, l = loadStats(svg);
  assert.ok(l.repeats > 0 && l.saved > svg.length, `repeats ${l.repeats}, saved ${l.saved}`);
  const at15 = [...svg.matchAll(/<track\b[^>]* at="([\d.]+)s"[^>]*>/g)].find((m) => +m[1] >= 15);
  assert.equal(l.firstSound, at15.index + at15[0].length, 'up to the first track the player waits for');
  assert.ok(svg.lastIndexOf('</script>', l.firstSound) > 0, 'the player comes before it');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-stats-'));
  try {
    writeFileSync(join(dir, 'long.svg'), svg);
    const run = (...a) => spawnSync(process.execPath, [CLI, ...a], { cwd: dir, encoding: 'utf8' });
    const j = JSON.parse(run('stats', '--json', 'long.svg').stdout);
    assert.deepEqual([j.repeats, j.repeatSavedBytes, j.firstSoundBytes, j.bytes], [l.repeats, l.saved, l.firstSound, svg.length]);
    assert.match(run('stats', 'long.svg').stdout, /repeats +\d+ tracks written once \(same=\), saving [\d.]+ KB\n  first sound after [\d.]+ KB of the file/);
    const g = JSON.parse(run('stats', '--json', join(ROOT, 'docs/gallery/agent-edit.svg')).stdout);
    assert.deepEqual([g.repeats, g.repeatSavedBytes, g.firstSoundBytes], [0, 0, g.bytes], 'a short file: no repeats, all of it before the sound');
    assert.match(run('stats', join(ROOT, 'docs/gallery/agent-edit.preview.svg')).stdout, /no sound/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
