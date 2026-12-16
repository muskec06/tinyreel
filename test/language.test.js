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
