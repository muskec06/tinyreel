// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

test('the README first screen and every launch text lead with the same six scenes (phase 190)', () => {
  const readme = readFileSync('README.md', 'utf8');
  const top = readme.slice(0, readme.indexOf('## Overview'));
  const six = [...top.matchAll(/media\/([\w-]+)\.mp4/g)].map((m) => m[1]).filter((n) => n !== 'banner');
  assert.equal(six.length, 6);
  for (const n of six) {
    assert.ok(existsSync(`examples/${n}.reel`) && existsSync(`docs/gallery/${n}.svg`), n);
    assert.ok(readme.slice(readme.indexOf('## Gallery')).includes(`media/${n}.mp4`) || n === 'agent-edit', `${n} also in the full gallery`);
  }
  for (const f of readdirSync('docs/launch').filter((f) => f !== 'RELEASE.md')) {
    const t = readFileSync(`docs/launch/${f}`, 'utf8');
    const found = [...t.matchAll(/media\/([\w-]+)\.mp4/g)].map((m) => m[1]);
    assert.deepEqual(found, six, f);
  }
});
