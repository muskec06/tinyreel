#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Every scene we keep (examples/, saved eval answers) must compile to an SVG a browser can open. A tag with the same
// attribute twice makes the whole file fail to parse (no picture, no player) while compile() reports no warning:
// `draw` on a `dash=` path did that to 18 saved answers until phase-17/02.
//   node tools/svg-check.mjs [--check]     (--check: exit 1 on any such tag)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from '../src/index.js';
import { extractReel } from './eval.mjs';

const stubs = { voice: null, lint: true, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' };

/** The first tag in an SVG that repeats an attribute, as [attribute, tag], or null. Player and styles are skipped. */
export function repeatedAttribute(svg) {
  const body = svg.replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
  for (const m of body.matchAll(/<[a-zA-Z][^<>]*>/g)) {
    const names = [...m[0].matchAll(/\s([\w:-]+)="/g)].map((x) => x[1]);
    const d = names.find((x, i) => names.indexOf(x) !== i);
    if (d) return [d, m[0].slice(0, 120)];
  }
  return null;
}

if (process.argv[1] && process.argv[1].endsWith('svg-check.mjs')) {
  const files = [];
  const walk = (d) => { for (const f of readdirSync(d)) { const q = join(d, f); statSync(q).isDirectory() ? walk(q) : /\.(txt|reel)$/.test(f) && files.push(q); } };
  walk('examples'); walk('evals');
  let n = 0;
  const bad = [];
  for (const f of files) {
    const src = f.endsWith('.reel') ? readFileSync(f, 'utf8') : extractReel(readFileSync(f, 'utf8'));
    if (!src) continue;
    let svg;
    try { svg = (await compile(src, stubs)).svg; } catch { continue; }
    n++;
    const r = repeatedAttribute(svg);
    if (r) bad.push(`${f}: ${r[0]} twice in ${r[1]}`);
  }
  for (const b of bad) console.log(b);
  console.log(`svg: ${n - bad.length} of ${n} compiled scenes open in a browser (no repeated attributes)`);
  if (process.argv.includes('--check') && bad.length) process.exit(1);
}
