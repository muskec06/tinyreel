// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How much of the written reels are `line` commands that share an end point (a fan-out, like a network's weights),
// and what a fan-out form would save. No spend: saved answers and examples only.
//   node tools/line-share.mjs
// The form priced here: `lines id x,y to a,b c,d … [paint]`, one command for the lines that share one point and the
// same options (ids id-1…; motions keep their token count). Each line joins at most one group (largest first).
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getEncoding } from 'js-tiktoken';
import { extractReel } from './eval.mjs';

const enc = getEncoding('o200k_base'), tok = (s) => enc.encode(s).length;
const LINE = /^line\s+(\S+)\s+(-?[\d.]+,-?[\d.]+)\s+(-?[\d.]+,-?[\d.]+)\s*(.*)$/;

/** One reel: { tokens, lines, lineTokens, shared, sharedTokens, saved } */
export function lineShare(src) {
  const rows = src.split('\n').map((l) => l.trim()).map((l) => [l, LINE.exec(l)]).filter(([, m]) => m)
    .map(([l, m]) => ({ text: l, a: m[2], b: m[3], opts: m[4], t: tok(l) }));
  const ends = new Map();
  for (const r of rows) for (const p of [r.a, r.b]) ends.set(p, (ends.get(p) || 0) + 1);
  const shared = rows.filter((r) => ends.get(r.a) > 1 || ends.get(r.b) > 1);
  // groups: a point and the same options; largest first, each line once
  const groups = new Map();
  for (const r of rows) for (const [p, q] of [[r.a, r.b], [r.b, r.a]]) {
    const k = `${p}|${r.opts}`;
    groups.set(k, [...(groups.get(k) || []), { r, q }]);
  }
  const used = new Set();
  let saved = 0;
  for (const [k, g] of [...groups].sort((x, y) => y[1].length - x[1].length)) {
    const free = g.filter(({ r }) => !used.has(r));
    if (free.length < 2) continue;
    const [p, opts] = k.split('|');
    const one = tok(`lines g ${p} to ${free.map(({ q }) => q).join(' ')}${opts ? ' ' + opts : ''}`);
    const before = free.reduce((s, { r }) => s + r.t, 0);
    if (one >= before) continue;
    saved += before - one;
    for (const { r } of free) used.add(r);
  }
  return { tokens: tok(src), lines: rows.length, lineTokens: rows.reduce((s, r) => s + r.t, 0), shared: shared.length, sharedTokens: shared.reduce((s, r) => s + r.t, 0), saved };
}

function sources() {
  const out = [];
  for (const f of readdirSync('examples').filter((x) => x.endsWith('.reel'))) out.push(['gallery', readFileSync(join('examples', f), 'utf8')]);
  const dirs = [...readdirSync('evals').filter((x) => x === 'responses' || x.startsWith('responses-')).map((x) => join('evals', x)), 'evals/edits'];
  for (const d of dirs.filter(existsSync)) for (const m of readdirSync(d)) {
    if (!statSync(join(d, m)).isDirectory()) continue;
    for (const f of readdirSync(join(d, m)).filter((x) => x.endsWith('.txt'))) {
      const src = extractReel(readFileSync(join(d, m, f), 'utf8'));
      if (src) out.push([d === 'evals/edits' ? 'edits' : 'answers', src]);
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const sum = {};
  for (const [set, src] of sources()) {
    const r = lineShare(src), s = (sum[set] ??= { reels: 0, withShared: 0, tokens: 0, lines: 0, lineTokens: 0, shared: 0, sharedTokens: 0, saved: 0, top: [] });
    s.reels++; if (r.shared) s.withShared++;
    for (const k of ['tokens', 'lines', 'lineTokens', 'shared', 'sharedTokens', 'saved']) s[k] += r[k];
    s.top.push(r.saved / (r.tokens || 1));
  }
  const pct = (a, b) => `${(100 * a / (b || 1)).toFixed(2)} %`;
  console.log('| set | reels | with shared-point lines | tokens | `line` tokens | shared-point line tokens | a fan-out form saves | reels saving ≥ 10 % |');
  console.log('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const [k, s] of Object.entries(sum)) console.log(`| ${k} | ${s.reels} | ${s.withShared} | ${s.tokens} | ${s.lineTokens} (${pct(s.lineTokens, s.tokens)}) | ${s.sharedTokens} (${pct(s.sharedTokens, s.tokens)}) | ${s.saved} (${pct(s.saved, s.tokens)}) | ${s.top.filter((x) => x >= 0.1).length} |`);
}
