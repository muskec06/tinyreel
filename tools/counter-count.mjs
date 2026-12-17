// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
// Counts "faked counters" in saved answers: two or more text shapes at one place whose content is a number
// ("40%", "$1.2k", "3 s") and that take turns through show/hide/fade lines, as models write a number that counts.
// Reports answers, groups, the tokens those lines take, what one text plus one counting line would save, and groups
// where two numbers show at once (estimated from the source on a 0.1 s grid). No model calls.
// Usage: node tools/counter-count.mjs [--json]
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getEncoding } from 'js-tiktoken';
import { extractReel } from './eval.mjs';
import { parse } from '../src/parse.js';

const enc = getEncoding('o200k_base'), tok = (s) => enc.encode(s).length;
export const NUMBER = /^\s*[$€£+-]?\d[\d.,]*\s*(%|[A-Za-z]{1,3}|\/\d+)?\s*$/;
const t0 = (m) => parseFloat(String(m.args[0] ?? '').split('..')[0]);

/**
 * Visibility of one shape at time t from its own lines, as the compiler reads them: fade/show/hide are one chain in
 * time order, and each scale is a factor that holds its first value before its span. Fades count once they end.
 */
function level(o, own, t) {
  const chain = own.filter((m) => m.kind !== 'scale').sort((a, b) => t0(a) - t0(b)), end = (m) => (String(m.args[0]).includes('..') ? parseFloat(String(m.args[0]).split('..')[1]) : t0(m));
  const first = chain[0], startsIn = (m) => m.kind === 'show' || (m.kind === 'fade' && (m.args[1] === undefined || String(m.args[1]).startsWith('0..')));
  let v = (o.kw.op !== undefined && +o.kw.op <= 0.02) || (first && startsIn(first)) ? 0 : 1;
  for (const m of chain) {
    if (t0(m) > t) break;
    if (m.kind === 'show') v = 1;
    else if (m.kind === 'hide') v = 0;
    else if (t >= end(m)) v = m.args[1] === undefined ? 1 : parseFloat(String(m.args[1]).split('..').at(-1));
  }
  for (const m of own.filter((x) => x.kind === 'scale')) {
    const [a, b] = String(m.args[1] ?? '0..1').includes('..') ? String(m.args[1]).split('..').map(Number) : [1, +m.args[1]];
    v *= t < t0(m) ? a : t >= end(m) ? b : Math.max(a, b);
  }
  return v;
}

/** Faked counters in one source: groups of number texts at one place that take turns. */
export function counters(src) {
  const ast = parse(src), lines = src.split('\n'), dur = ast.scene?.dur ?? parseFloat((/^reel\s+\S+\s+([\d.]+)s/m.exec(src) || [])[1] || '5');
  const texts = ast.objects.filter((o) => o.kind === 'text' && NUMBER.test(String(o.args[1] ?? '')));
  const at = {};
  const partOf = Object.fromEntries((ast.parts || []).flatMap((p, k) => p.ids.map((id) => [id, k])));
  for (const o of texts) (at[`${o.args[0]}|${o.kw.in ?? ''}|${partOf[o.id] ?? ''}`] ||= []).push(o); // texts in different parts never show together
  const out = [];
  for (const group of Object.values(at)) {
    if (group.length < 2) continue;
    const ids = new Set(group.map((o) => o.id));
    const motions = ast.motions.filter((m) => ids.has(m.id) && ['show', 'hide', 'fade', 'scale'].includes(m.kind) && !m.part);
    if (!motions.some((m) => m.kind !== 'scale')) continue;
    // scale lines decide what shows, but stay with a count line too (a pop-in), so they are not counted as saved
    const used = [...group.map((o) => o.ln), ...motions.filter((m) => m.kind !== 'scale').map((m) => m.ln)];
    const tokens = used.reduce((s, ln) => s + tok(lines[ln - 1] ?? ''), 0);
    const first = group[0], one = `${lines[first.ln - 1]}\ncount ${first.id} 0s..${dur}s 0..100`;
    let both = false;
    for (let i = 0; i <= Math.round(dur * 10) && !both; i++) {
      const t = i / 10 + 0.05;
      both = group.filter((o) => level(o, motions.filter((m) => m.id === o.id), t) > 0.5).length > 1;
    }
    // what each value gets besides switching: a pop-in (scale from 0), a colour, a pulse, a sound at its start
    const startOf = (o) => Math.min(...ast.motions.filter((m) => m.id === o.id && !m.part).map(t0).filter((x) => x >= 0), Infinity);
    const sfxAt = ast.sounds.filter((x) => x.kind === 'sfx' || x.kind === 'tone').map((x) => x.at);
    const per = group.map((o) => {
      const own = ast.motions.filter((m) => m.id === o.id && !m.part), st = startOf(o);
      return { pop: own.some((m) => m.kind === 'scale' && String(m.args[1] ?? '').startsWith('0..')), color: own.some((m) => m.kind === 'color'), pulse: own.some((m) => m.kind === 'pulse'), sound: Number.isFinite(st) && sfxAt.some((x) => Math.abs(x - st) <= 0.1) };
    });
    const nums = group.map((o) => parseFloat(String(o.args[1]).replace(/[^\d.-]/g, '')));
    const effects = Object.fromEntries(['pop', 'color', 'pulse', 'sound'].map((k) => [k, per.filter((x) => x[k]).length]));
    const effTokens = ast.motions.filter((m) => ids.has(m.id) && !m.part && ['scale', 'color', 'pulse'].includes(m.kind)).reduce((x, m) => x + tok(lines[m.ln - 1] ?? ''), 0);
    out.push({ falling: nums.length > 1 && nums.at(-1) < nums[0], effects, effTokens, texts: group.length, lines: used.length, tokens, saved: Math.max(0, tokens - tok(one)), both, values: group.map((o) => o.args[1]) });
  }
  return { answerTokens: tok(src), groups: out };
}

export function scan(dirs = ['evals/responses', 'evals/responses-long']) {
  const res = [];
  const add = (where, src) => { try { res.push({ where, ...counters(src) }); } catch { /* does not parse */ } };
  for (const d of dirs) for (const m of readdirSync(d)) {
    if (!statSync(join(d, m)).isDirectory()) continue;
    for (const f of readdirSync(join(d, m)).filter((x) => x.endsWith('.txt'))) { const src = extractReel(readFileSync(join(d, m, f), 'utf8')); if (src) add(`${d}/${m}/${f}`, src); }
  }
  return res;
}

export function agentScan() {
  const res = [];
  for (const d of readdirSync('evals').filter((x) => /^agent/.test(x) && statSync(join('evals', x)).isDirectory())) for (const f of readdirSync(join('evals', d)).filter((x) => x.endsWith('.json'))) {
    const r = JSON.parse(readFileSync(join('evals', d, f), 'utf8'));
    if (typeof r.reel === 'string' && r.reel) { try { res.push({ where: `evals/${d}/${f}`, ...counters(r.reel) }); } catch { /* does not parse */ } }
  }
  return res;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const one = scan(), agents = existsSync('evals/agent') ? agentScan() : [];
  const sum = (list) => {
    const hit = list.filter((r) => r.groups.length), g = hit.flatMap((r) => r.groups), all = list.reduce((s, r) => s + r.answerTokens, 0);
    return { answers: list.length, withCounter: hit.length, groups: g.length, tokens: g.reduce((s, x) => s + x.tokens, 0), saved: g.reduce((s, x) => s + x.saved, 0), allTokens: all, both: g.filter((x) => x.both).length, bothAnswers: hit.filter((r) => r.groups.some((x) => x.both)).length, hit };
  };
  const a = sum(one), b = sum(agents);
  if (process.argv.includes('--effects')) {
    for (const [name, s] of [['one-pass', a], ['agents', b]]) for (const dir of [true, false]) {
      const g = s.hit.flatMap((r) => r.groups).filter((x) => x.falling === dir), every = (k) => g.filter((x) => x.effects[k] === x.texts).length, some = (k) => g.filter((x) => x.effects[k] > 0 && x.effects[k] < x.texts).length;
      console.log(`${name} ${dir ? 'countdowns' : 'rising counters'}: ${g.length} · pop on every value ${every('pop')} (some ${some('pop')}) · colour ${every('color')} (${some('color')}) · pulse ${every('pulse')} (${some('pulse')}) · sound at every value ${every('sound')} (${some('sound')}) · tokens of their lines ${g.reduce((x, y) => x + y.tokens, 0)} + effects ${g.reduce((x, y) => x + y.effTokens, 0)}`);
    }
    process.exit(0);
  }
  if (process.argv.includes('--json')) { console.log(JSON.stringify({ oneShot: a, agents: b }, null, 1)); process.exit(0); }
  for (const [name, s] of [['one-pass answers', a], ['agent final scenes', b]]) {
    console.log(`${name}: ${s.answers} · with a faked counter ${s.withCounter} (${s.groups} groups) · their lines ${s.tokens} tokens · one count line would save ${s.saved} of ${s.allTokens} answer tokens (${((100 * s.saved) / Math.max(1, s.allTokens)).toFixed(2)} %) · two numbers at once: ${s.both} groups in ${s.bothAnswers} answers`);
    for (const r of s.hit.slice(0, 12)) console.log(`  ${r.where}: ${r.groups.map((g) => `${g.texts} texts [${g.values.slice(0, 4).join(' ')}${g.values.length > 4 ? ' …' : ''}]${g.both ? ' BOTH' : ''}`).join('; ')}`);
  }
}
