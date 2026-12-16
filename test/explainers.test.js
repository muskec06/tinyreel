// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compile, voiceCache, builtVoice } from '../src/index.js';
import { voiceData, envelopePath, windowing, cosines, ladder, reconstruction } from '../tools/explainers.mjs';

const d = voiceData(readFileSync('docs/gallery/hello.svg', 'utf8'));

test('explainers: data comes from the real voice track', () => {
  assert.equal(d.pcm.length, d.tr.frames * 512);
  assert.ok(d.frames.length > 50);
  assert.match(reconstruction(d), new RegExp(`say 0.4s ${JSON.stringify(d.tr.text).replace(/[.?]/g, '\\$&')}`));
});

test('explainers: envelope paths stay small', () => {
  const p = envelopePath(Float32Array.from([0, 1, -1, 0.5]), 0, 4, 0, 50, 100, 100, 2);
  assert.equal(p, 'M25 0 L25 50 L75 25 L75 100');
  assert.ok(windowing(d).split('\n').every((l) => l.length < 4000), 'about 300 points per path at most');
});

test('explainers: all four scenes compile without warnings (voices from the gallery)', async () => {
  for (const fn of [windowing, cosines, ladder, reconstruction]) {
    const svg = readFileSync(`docs/gallery/explain-${fn.name}.svg`, 'utf8');
    const r = await compile(fn(d), { voice: null, reuse: voiceCache(svg), defaultVoice: builtVoice(svg) });
    assert.equal(r.svg, svg, `${fn.name}: committed gallery file is current`);
    assert.deepEqual(r.warnings.filter((w) => !/no voice engine/.test(w)), [], fn.name);
  }
});
