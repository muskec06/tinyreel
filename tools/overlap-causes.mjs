// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
// Why voices overlap in saved answers: for every voice-overlap warning (no voice engine, as bench/WARNINGS.md), the
// overlap in seconds, whether the late voice has an absolute time or `say +…`, the gap the author left after the
// voice before it against the prompt's 0.4 s a word and the compiler's estimate, whether a motion starts with the late
// voice (D-043: moving the voice alone would put it out of step), and the model. No model calls.
// Usage: node tools/overlap-causes.mjs [--json]
import { compile, parse, estimateSpeech } from '../src/index.js';
import { answers } from './warning-counts.mjs';

const RE = /^line (\d+): voice starts at ([\d.]+)s while line (\d+) speaks until ([\d.]+)s/;
const words = (s) => String(s).split(/\s+/).filter(Boolean).length;

export async function causes(list = answers()) {
  const out = [];
  for (const { where, src } of list) {
    let r;
    try { r = await compile(src, { voice: null, lint: true }); } catch { continue; }
    const hits = r.warnings.map((w) => RE.exec(w)).filter(Boolean);
    if (!hits.length) continue;
    const ast = parse(src), byLn = Object.fromEntries(ast.sounds.map((s) => [s.ln, s]));
    for (const [, ln, t0, pln, p1] of hits) {
      const v = byLn[+ln], p = byLn[+pln];
      if (!v || !p) continue;
      const rel = v.after !== undefined, gap = +(v.at - p.at).toFixed(2), w = words(p.args[0]);
      const withMotion = ast.motions.some((m) => !m.part && Math.abs(parseFloat(String(m.args[0]).split('..')[0]) - v.at) <= 0.1);
      out.push({ where, model: where.split('/')[0].replace(/@.*/, ''), ln: +ln, overlap: +(+p1 - +t0).toFixed(2), rel, gap, words: w, rule: +(w * 0.4).toFixed(2), estimate: +estimateSpeech(p.args[0]).toFixed(2), withMotion });
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const c = await causes();
  if (process.argv.includes('--json')) { console.log(JSON.stringify(c, null, 1)); process.exit(0); }
  const n = c.length, pct = (k) => `${k} (${Math.round((100 * k) / Math.max(1, n))} %)`, med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  console.log(`overlaps ${n} in ${new Set(c.map((x) => x.where)).size} answers · median overlap ${med(c.map((x) => x.overlap))} s · over 1 s ${pct(c.filter((x) => x.overlap > 1).length)}`);
  console.log(`late voice with + time ${pct(c.filter((x) => x.rel).length)} · absolute ${pct(c.filter((x) => !x.rel).length)}`);
  console.log(`gap left ≥ 0.4 s a word (the prompt's rule kept) ${pct(c.filter((x) => x.gap >= x.rule - 1e-9).length)} · gap shorter than the rule ${pct(c.filter((x) => x.gap < x.rule - 1e-9).length)}`);
  console.log(`a motion starts with the late voice (±0.1 s) ${pct(c.filter((x) => x.withMotion).length)}`);
  console.log(`estimate per word (median) ${med(c.map((x) => x.estimate / Math.max(1, x.words))).toFixed(2)} s`);
  const by = {};
  for (const x of c) by[x.model] = (by[x.model] || 0) + 1;
  console.log('by model:', Object.entries(by).sort((a, b) => b[1] - a[1]).map(([m, k]) => `${m} ${k}`).join(', '));
}
