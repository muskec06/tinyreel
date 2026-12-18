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
