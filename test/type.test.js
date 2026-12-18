// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compile as compileRaw } from '../src/index.js';
import { plainCompile } from './plain.js';

const compile = plainCompile(compileRaw);

const SRC = String.raw`reel 400x200 4s
code src 20,30 "rect box 10,10 50x20 fill=#3cff9a\nsay 0.5s \"Hi.\" # greet" size=10
text t 200,150 "abc" anchor=start
type src 1s..3s cursor
type t 0s..1s`;

test('code renders one tspan line per \\n with .reel colours', async () => {
  const { svg } = await compile(SRC, { voice: null });
  const code = /<text font-size="10"[^>]*xml:space="preserve"[^>]*>([\s\S]*?)<\/text>/.exec(svg)[1];
  assert.equal((code.match(/<tspan x="20" y="/g) || []).length, 2);
  assert.match(code, /y="45">/, 'second line at 30 + 1.5 * 10');
  assert.match(code, /<tspan fill="#c792ea">rect<\/tspan>/);
  assert.match(code, /<tspan fill="#3cff9a">#3cff9a<\/tspan>/, 'a colour is drawn in itself');
  assert.match(code, /<tspan fill="#a6e3a1">&quot;Hi.&quot;<\/tspan>/);
  assert.match(code, /<tspan fill="#6b7a90"># greet<\/tspan>/);
});

test('type: a clip rect per line grows in character steps; cursor follows', async () => {
  const { svg } = await compile(SRC, { voice: null });
  assert.match(svg, /<clipPath id="k0"><rect class="a" x="20" y="19" width="0"[^>]*animation-name:k0_0"\/><rect [^>]*animation-name:k0_1"\/><\/clipPath>/);
  assert.match(svg, /clip-path="url\(#k0\)"/);
  // 33 + 22 characters over 2 s: line 0 ends at 1 + 2 * 33 / 55 = 2.2 s = 55 %
  assert.match(svg, /@keyframes k0_0\{0%\{width:0px\}25\.000%\{width:0px;animation-timing-function:steps\(33,end\)\}55\.000%\{width:200px\}/);
  assert.match(svg, /@keyframes k0_c\{/);
  assert.match(svg, /@keyframes k1_0\{0%\{width:0px\}0\.000%\{width:0px;animation-timing-function:steps\(3,end\)/);
  assert.doesNotMatch(svg, /k1_c/, 'no cursor unless asked');
});

test('type errors: wrong kind, twice on one id', async () => {
  await assert.rejects(compile('reel 100x100 2s\nrect r 0,0 10x10\ntype r 0s..1s'), /line 3: type needs a text or code object, "r" is a rect/);
  await assert.rejects(compile('reel 100x100 2s\ntext t 0,0 "x"\ntype t 0s..1s\ntype t 1s..2s'), /line 4: "t" is already typed by line 3/);
});
