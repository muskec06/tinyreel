#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Token benchmark: what a model writes (.reel) versus the SVG + CSS it would
// otherwise have to write by hand for the same picture and motion. The SVG side
// is the compiler's own output (already compact), so the ratio is a lower bound.
// Sound is not counted on the SVG side: nobody writes MDCT coefficients by hand.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { getEncoding } from 'js-tiktoken';
import { compile } from '../src/index.js';

const enc = getEncoding('o200k_base'), tok = (s) => enc.encode(s).length;
const rows = [];
for (const f of readdirSync('examples').filter((f) => f.endsWith('.reel')).sort()) {
  const src = readFileSync(`examples/${f}`, 'utf8'), body = src.replace(/^#.*\n/gm, '');
  const r = await compile(src, { voice: null });
  const visual = r.svg.match(/<style>[\s\S]*?(?=\n<audio-code|\n<script|\n<\/svg>)/)[0];
  const full = readFileSync(`docs/gallery/${f.replace('.reel', '.svg')}`, 'utf8');
  rows.push({ name: f, reel: tok(body), svg: tok(visual), file: full.length });
}
const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
const line = (r) => `| ${r.name} | ${r.reel} | ${r.svg} | ${(r.svg / r.reel).toFixed(1)}× | ${(r.file / 1024).toFixed(1)} KB |`;
const md = [
  '| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |',
  '| --- | ---: | ---: | ---: | ---: |',
  ...rows.map(line),
  `| **total** | **${sum('reel')}** | **${sum('svg')}** | **${(sum('svg') / sum('reel')).toFixed(1)}×** | |`,
].join('\n');
const doc = `# Token benchmark\n\nTokenizer: o200k_base (js-tiktoken). Comment lines are not counted.\nRegenerate with \`npm run bench\`.\n\n${md}\n`;
if (process.argv.includes('--write')) writeFileSync('bench/RESULTS.md', doc);
console.log(md);
