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

test('parts: local times, auto duration, shapes scoped to their part', async () => {
  const a = parse(`reel 320x180 auto
text title 160,20 "kept"
part 4s intro
rect a 10,10 50x20
fade a 1s..2s
sub 0.5s..3s "one"
part 6s main
circle b 50,50 10
move b 1s..2.5s from=0,20
sfx 0.5s pop
drums 1s..5s "kh"
say 2 "Hello there."`);
  assert.equal(a.scene.dur, 10);
  assert.deepEqual(a.parts.map((p) => [p.name, p.t0, p.len]), [['intro', 0, 4], ['main', 4, 6]]);
  assert.equal(a.motions[0].args[0], '1s..2s');
  assert.equal(a.motions[1].args[0], '5s..6.5s');
  assert.deepEqual([a.subs[0].t0, a.subs[0].t1], [0.5, 3]);
  assert.deepEqual(a.sounds.map((s) => [s.at, s.until]), [[4.5, null], [5, 9], [6, null]]);
  const extra = a.motions.slice(2).map((m) => `${m.kind} ${m.id} ${m.args[0]}`);
  assert.deepEqual(extra, ['hide a 4s', 'show b 4s']); // "title" stays; the last part runs to the end
  assert.deepEqual(a.warnings, []);
  const w = parse('reel 320x180 5s\npart 3s x\nrect r 0,0 1x1\nfade r 4s..5s\npart 3s y').warnings;
  assert.equal(w.length, 2);
  assert.match(w[0], /line 4: 4s is after the end of part "x" \(3s long\)/);
  assert.match(w[1], /parts end at 6s, after the reel \(5s\); use "reel 320x180 auto"/);
  assert.throws(() => parse('reel 320x180 auto\nrect r 0,0 1x1'), /"auto" needs part lines/);
  const { compile } = await import('../src/index.js');
  const r = await compile('reel 320x180 auto\npart 2s a\nsay 0 "One two three four five six seven"\npart 2s b\nsay 0.5 "Eight"', { tts: null });
  assert.ok(r.warnings.some((x) => /\(in part "b", which starts at 2s\)/.test(x)), r.warnings.join('\n'));
});

test('lenient geometry: rect size with a comma, circle radius as r=', async () => {
  const { compile } = await import('../src/index.js');
  const r = await compile('reel 100x100 1s\nrect a 0,0 40,20\ncircle c 50,50 r=8', { tts: null });
  assert.match(r.svg, /<rect x="0" y="0" width="40" height="20"/);
  assert.match(r.svg, /<circle cx="50" cy="50" r="8"/);
});
