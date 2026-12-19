#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How often does each kind of compiler warning fire on the answers models wrote (saved eval answers and the last scene
// of each agent run)? Run it before and after adding a warning to see how many answers it touches.
//   node tools/warning-counts.mjs [--show kind]   (kind: a word from the table, e.g. off-frame, to list those answers)
//   node tools/warning-counts.mjs --sizes         also: how large voice overlaps and late voices are (seconds)
//   node tools/warning-counts.mjs --write | --check   write bench/WARNINGS.md, or fail when it is out of date (check.sh)
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from '../src/index.js';
import { extractReel } from './eval.mjs';

export const KINDS = [
  ['off-frame', /" runs (off|above|below) /], ['empty-poster', /nothing is visible at (the poster|any time)|has no shapes/], ['voice-overlap', /voice starts at .* while line/],
  ['voice-late', /after the reel/], ['motion-late', /so it is cut off/], ['relative-child', /in= children use reel coordinates/], ['unread-word', /is not read|are not read/], ['second-color', /a second color|still changing/], ['never-seen', /is never visible/], ['covers-text', /covers (text|code) "/], ['unknown-key', /unknown key \w+=|is not one of/], ['other', /./],
];
export const kindOf = (w) => KINDS.find(([, re]) => re.test(w))[0];

/** Every saved answer: { where, src }. */
export function answers() {
  const out = [];
  for (const d of ['evals/responses', 'evals/responses-long']) for (const m of existsSync(d) ? readdirSync(d) : []) {
    if (!statSync(join(d, m)).isDirectory()) continue;
    for (const f of readdirSync(join(d, m)).filter((f) => f.endsWith('.txt'))) {
      const src = extractReel(readFileSync(join(d, m, f), 'utf8'));
      if (src) out.push({ where: `${m}/${f}`, src });
    }
  }
  for (const d of ['evals/agent', 'evals/agent-v2', 'evals/agent-v3']) for (const f of existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')) : []) {
    const r = JSON.parse(readFileSync(join(d, f), 'utf8'));
    if (r.reel) out.push({ where: `${d.split('/')[1]}/${f}`, src: r.reel });
  }
  return out;
}

if (process.argv[1] && process.argv[1].endsWith('warning-counts.mjs')) {
  const a = process.argv.slice(2), show = a.includes('--show') ? a[a.indexOf('--show') + 1] : null;
  const count = Object.fromEntries(KINDS.map(([k]) => [k, 0])), listed = [];
  let valid = 0, n = 0;
  const sizes = { 'voice-overlap': [], 'voice-late': [] };
  for (const { where, src } of answers()) {
    n++;
    let r;
    try { r = await compile(src, { voice: null, lint: true }); } catch { continue; }
    valid++;
    const kinds = new Set(r.warnings.filter((w) => !/no voice engine/.test(w)).map(kindOf));
    for (const k of kinds) count[k]++;
    if (show) for (const w of r.warnings) if (kindOf(w) === show) listed.push(`${where}: ${w}`);
    for (const w of r.warnings) {
      const o = /voice starts at ([\d.]+)s while line \d+ speaks until ([\d.]+)s/.exec(w), l = /voice ends at ([\d.]+)s, after the reel \(([\d.]+)s\)/.exec(w);
      if (o) sizes['voice-overlap'].push(o[2] - o[1]);
      if (l) sizes['voice-late'].push(l[1] - l[2]);
    }
  }
  const table = ['| kind | answers | share of compiling answers |', '| --- | ---: | ---: |', ...KINDS.map(([k]) => `| ${k} | ${count[k]} | ${((100 * count[k]) / valid).toFixed(1)} % |`)].join('\n');
  const md = `# Compiler warnings on saved answers\n\n${valid} of ${n} saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: \`node tools/warning-counts.mjs --write\`; check.sh fails when this file is out of date.\n\n${table}\n`;
  if (a.includes('--write')) writeFileSync('bench/WARNINGS.md', md);
  if (a.includes('--check')) {
    const old = existsSync('bench/WARNINGS.md') ? readFileSync('bench/WARNINGS.md', 'utf8') : '';
    if (old !== md) { console.error('bench/WARNINGS.md is out of date: node tools/warning-counts.mjs --write'); process.exit(1); }
  }
  console.log(`${valid} of ${n} saved answers compile. Answers with at least one warning of each kind:`);
  console.log(table);
  if (a.includes('--sizes')) {
    const edges = [0.5, 0.75, 1, 1.5, 2, 3, Infinity];
    for (const [k, v] of Object.entries(sizes)) {
      let lo = 0;
      console.log(`\n${k}: ${v.length} warnings, by size`);
      for (const hi of edges) { console.log(`  ${lo}–${hi === Infinity ? '…' : hi} s: ${v.filter((x) => x > lo && x <= hi).length}`); lo = hi; }
    }
  }
  if (show) console.log(listed.join('\n'));
}
