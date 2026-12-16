// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/index.js';

test('scene, shapes, motions, sounds and comments', () => {
  const a = parse(`# comment
reel 320x180 3s bg=#101010   # trailing comment
rect box 10,10 50x20 fill=#ff0000 r=4
text t 160,90 "Say \\"hi\\" #1" size=20
move box 0s..1s from=0,20
say 0.5s "Hello there."`);
  assert.equal(a.scene.w, 320);
  assert.equal(a.scene.dur, 3);
  assert.equal(a.scene.bg, '#101010');
  assert.equal(a.objects[0].kw.fill, '#ff0000');
  assert.equal(a.objects[1].args[1], 'Say "hi" #1');
  assert.equal(a.motions[0].kind, 'move');
  assert.equal(a.sounds[0].at, 0.5);
});

test('errors carry line numbers', () => {
  assert.throws(() => parse('rect a 0,0 1x1'), /line 1: a scene must start/);
  assert.throws(() => parse('reel 10x10 1s\nwobble a'), /line 2: unknown command "wobble"/);
  assert.throws(() => parse('reel 10x10 1s\nrect a 0,0 1x1\nrect a 0,0 1x1'), /line 3: duplicate id "a"/);
  assert.throws(() => parse('reel 10x10 1s\nfade ghost 0s..1s'), /line 2: no object "ghost"/);
  assert.throws(() => parse('reel 10x10 1s\nrect a 0,0 1x1 in=b'), /line 2: in=b must name an earlier object/);
  assert.throws(() => parse('reel 10x10 1s\ntext a 0,0 "open'), /line 2: unclosed quote/);
});
