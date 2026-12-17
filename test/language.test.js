// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compile } from '../src/index.js';
import { blocks, withLinks } from '../tools/language-stills.mjs';
import { readCode } from '../tools/share.mjs';

test('docs/LANGUAGE.md: every reel block compiles without warnings and names its still', async () => {
  const list = blocks(readFileSync('docs/LANGUAGE.md', 'utf8'));
  assert.ok(list.length >= 20);
  for (const b of list) {
    const r = await compile(b.src, { voice: null });
    assert.deepEqual(r.warnings.filter((w) => !/no voice engine/.test(w)), [], b.src);
    assert.ok(b.name, `no ![name](…/name.png) after:\n${b.src}`);
  }
  assert.equal(new Set(list.map((b) => b.name)).size, list.length);
});

test('docs/LANGUAGE.md: each still has a playground link that carries its block', () => {
  const md = readFileSync('docs/LANGUAGE.md', 'utf8');
  assert.equal(withLinks(md), md, 'run: node tools/language-stills.mjs --links');
  const codes = [...md.matchAll(/\[Open in the playground\]\([^)]*#z=([\w-]+)\)/g)].map((m) => readCode(m[1]));
  assert.deepEqual(codes, blocks(md).map((b) => b.src));
});

test('tinyreel share prints a playground link that decodes to the file', async () => {
  const { execFileSync } = await import('node:child_process');
  const out = execFileSync(process.execPath, ['bin/tinyreel.js', 'share', 'examples/hello.reel'], { encoding: 'utf8' }).trim();
  assert.match(out, /^https:\/\/muskec06\.github\.io\/tinyreel\/playground\/#z=[\w-]+$/);
  assert.equal(readCode(out.split('#z=')[1]), readFileSync('examples/hello.reel', 'utf8'));
});

test('docs/LANGUAGE.md names every command and key the parser knows', async () => {
  const { COMMANDS, KEYS } = await import('../src/parse.js');
  const md = readFileSync('docs/LANGUAGE.md', 'utf8');
  const bare = ['cursor', 'loop', 'nosub', 'pop']; // flags written as a word on the line
  for (const c of COMMANDS) assert.match(md, new RegExp(`^### .*\\b${c}\\b|\`${c}[ \`]`, 'm'), `command ${c}`);
  for (const k of KEYS) assert.match(md, new RegExp(bare.includes(k) ? `\\b${k}\\b` : `\\b${k}=`), `key ${k}=`);
});

test('the forms docs/LANGUAGE.md gives for files and rarer keys compile', async () => {
  const shot = async (p) => readFileSync(`examples/${p}`, 'utf8');
  const r = await compile('reel 320x180 3s\nshot s 20,20 160x90 "atom.shot.svg" at=1s loop\ncode c 20,150 "x = 1" lang=none\nchart q 180,20 120x100 bars 1,2 values=1k,2k\nimage i 20,20 40x40 "a.png" fit=cover\nclip 1s intro.wav\n',
    { voice: null, shot, image: async () => 'data:,', clip: async () => new Float32Array(100) });
  assert.match(r.svg, /xMidYMid slice/);
  assert.match(r.svg, />1k</);
});
