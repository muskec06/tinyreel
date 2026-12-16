// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compile } from '../src/index.js';
import { blocks } from '../tools/language-stills.mjs';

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
