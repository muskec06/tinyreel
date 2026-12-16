#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How much would `kind a,b,c t stagger=s` save in the answers models wrote? Finds runs of adjacent motion lines with the
// same kind and the same other arguments whose times step by a constant, and counts the lines and tokens one line would save.
//   node tools/stagger-savings.mjs [evals/responses evals/responses-long]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getEncoding } from 'js-tiktoken';
import { extractReel } from './eval.mjs';
import { MOTIONS, parse } from '../src/parse.js';

const enc = getEncoding('o200k_base'), tok = (s) => enc.encode(s).length;
const dirs = process.argv.slice(2).length ? process.argv.slice(2) : ['evals/responses', 'evals/responses-long'];
const times = (t) => (String(t).includes('..') ? t.split('..') : [t]).map((v) => parseFloat(v));

/** Lines and tokens saved in one .reel source. */
export function savings(src) {
  const lines = src.split('\n'), out = { answerTokens: tok(src), lines: 0, tokens: 0, groups: 0, wild: 0, wildGroups: 0 };
  let ids = [];
  try { ids = parse(src).objects.map((o) => o.id); } catch { /* invalid answers: no wildcard count */ }
  // `prefix-*` would also replace the id list when the run names exactly the shapes whose ids start with the prefix.
  const wildcard = (run) => {
    const p = run.map((r) => r.id).reduce((a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(0, i); });
    if (!p) return 0;
    const all = ids.filter((x) => x.startsWith(p));
    return all.length === run.length && all.every((x, i) => x === run[i].id) ? tok(run.map((r) => r.id).join(',')) - tok(`${p}*`) : 0;
  };
  let run = [];
  const flush = () => {
    if (run.length > 1) {
      const one = `${run[0].cmd} ${run.map((r) => r.id).join(',')} ${run[0].time}${run[0].rest ? ` ${run[0].rest}` : ''}${run.length > 1 && run[1].d ? ` stagger=${+run[1].d.toFixed(3)}` : ''}`;
      out.lines += run.length - 1; out.groups++;
      const w = wildcard(run); if (w > 0) { out.wild += w; out.wildGroups++; }
      out.tokens += run.reduce((s, r) => s + tok(r.line), 0) - tok(one);
    }
    run = [];
  };
  for (const line of lines) {
    const p = line.trim().split(/\s+/), [cmd, id, time] = p;
    if (!MOTIONS.includes(cmd) || !id || !time || id.includes(',') || !/^[\d.]/.test(time)) { flush(); continue; }
    const r = { cmd, id, time, rest: p.slice(3).join(' '), line: line.trim(), t: times(time) };
    const prev = run.at(-1);
    if (prev && prev.cmd === cmd && prev.rest === r.rest && prev.t.length === r.t.length) {
      const d = +(r.t[0] - prev.t[0]).toFixed(4), same = r.t.every((v, i) => Math.abs(v - prev.t[i] - d) < 1e-6);
      if (same && (run.length < 2 || Math.abs(d - run[1].d) < 1e-6)) { r.d = d; run.push(r); continue; }
    }
    flush();
    run = [r];
  }
  flush();
  return out;
}

if (process.argv[1] && process.argv[1].endsWith('stagger-savings.mjs')) {
  const tot = { answers: 0, answerTokens: 0, lines: 0, tokens: 0, groups: 0, hit: 0, wild: 0, wildGroups: 0 };
  for (const d of dirs) for (const m of readdirSync(d)) {
    if (!statSync(join(d, m)).isDirectory()) continue;
    for (const f of readdirSync(join(d, m)).filter((f) => f.endsWith('.txt'))) {
      const src = extractReel(readFileSync(join(d, m, f), 'utf8'));
      if (!src) continue;
      const s = savings(src);
      tot.wild += s.wild; tot.wildGroups += s.wildGroups;
      tot.answers++; tot.answerTokens += s.answerTokens; tot.lines += s.lines; tot.tokens += s.tokens; tot.groups += s.groups; if (s.groups) tot.hit++;
    }
  }
  console.log(`${tot.answers} saved answers: ${tot.hit} have repeated motion lines (${tot.groups} runs); one line each would save ${tot.lines} lines and ${tot.tokens} tokens of ${tot.answerTokens} (${((100 * tot.tokens) / tot.answerTokens).toFixed(1)} %).`);
  console.log(`prefix-* on top: ${tot.wildGroups} of those runs name every shape with a common prefix; it would save ${tot.wild} more tokens (${((100 * tot.wild) / tot.answerTokens).toFixed(2)} %).`);
}
