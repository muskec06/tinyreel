// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compile } from '../src/index.js';
import { lineTimes, schedule, splitReel } from '../tools/split.mjs';

const SRC = `# demo
reel 200x100 3s
rect a 10,10 20x20   # a box
fade a 1s..2s
say 0.2s "Hi."`;

test('split: line -> time mapping and typing schedule', () => {
  const l = lineTimes(SRC);
  assert.deepEqual(l.map((x) => [x.ln, x.t]), [[2, null], [3, null], [4, 1], [5, 0.2]]);
  assert.equal(l[1].text, 'rect a 10,10 20x20 # a box', 'runs of spaces collapse');
  const s = schedule(l);
  assert.equal(s[0].t0, undefined, 'shapes are on screen from the start');
  assert.deepEqual([s[3].t0, s[3].t1], [0.05, 0.2], 'say finishes when it is spoken');
  assert.deepEqual([s[2].t0, s[2].t1], [0.85, 1], 'fade finishes when it starts');
});

test('split: the generated scene compiles and places the scene on a stage', async () => {
  const reel = splitReel(SRC);
  assert.match(reel, /^rect a 10,10 20x20 in=_stage$/m);
  assert.match(reel, /^type _l5 0.05s\.\.0.2s$/m);
  const r = await compile(reel, { voice: null });
  assert.match(r.svg, /<g id="_stage">/);
  await compile(splitReel(readFileSync('examples/hello.reel', 'utf8')), { voice: null });
});
