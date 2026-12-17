#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Which parts of ai/SYSTEM_PROMPT.md do saved model answers use, and which ones break?
// Reads every v11 and v13 answer (short and long briefs), no spend.
//   node tools/prompt-usage.mjs [--write]   (--write: bench/PROMPT-USAGE.md)
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { getEncoding } from 'js-tiktoken';
import { extractReel, scoreAnswer } from './eval.mjs';

const ROOT = resolve(import.meta.dirname, '..'), TAGS = ['v11', 'v13'], TRIM = join(ROOT, 'ai/SYSTEM_PROMPT.trim.md');
const enc = getEncoding('o200k_base'), tok = (s) => enc.encode(s).length;

// A feature: what the prompt teaches, and a test on one answer's lines. `k` is the first word of a line.
const cmd = (name) => (ls) => ls.some((l) => l.k === name);
const opt = (re) => (ls) => ls.some((l) => re.test(l.s));
const on = (name, re) => (ls) => ls.some((l) => l.k === name && re.test(l.s));
export const FEATURES = [
  ['scene: poster=', on('reel', /\bposter=/)], ['scene: sub=dark', on('reel', /\bsub=\S*dark/)], ['scene: sub=words', on('reel', /\bsub=\S*words/)],
  ['scene: audio=', on('reel', /\baudio=/)], ['scene: langs= (and tr="…")', on('reel', /\blangs=/)], ['scene: auto + part', cmd('part')], ['part in=', on('part', /\bin=/)],
  ['rect', cmd('rect')], ['rect r=', on('rect', /\br=/)], ['circle', cmd('circle')], ['ellipse', cmd('ellipse')], ['line (shape)', (ls) => ls.some((l) => l.k === 'line' && /^line\s+[\w-]+\s+-?[\d.]+,/.test(l.s))],
  ['path', cmd('path')], ['poly', cmd('poly')], ['text', cmd('text')], ['text anchor=', on('text', /\banchor=/)], ['text font=mono', opt(/\bfont=mono/)],
  ['code', cmd('code')], ['code lh=', opt(/\blh=/)], ['icon', cmd('icon')], ['image', cmd('image')], ['chart', cmd('chart')], ['chart trend=', opt(/\btrend=/)],
  ['in=parent (nesting)', (ls) => ls.some((l) => !['part', 'reel'].includes(l.k) && /\bin=(?!fade|slide|wipe)[\w-]+/.test(l.s))],
  ['paint: op=', opt(/\bop=/)], ['paint: dash=', opt(/\bdash=/)], ['paint: cap= / join=', opt(/\b(cap|join)=/)],
  ['move', cmd('move')], ['move from=', on('move', /\bfrom=/)], ['fade', cmd('fade')], ['scale', cmd('scale')], ['scale axis=', opt(/\baxis=/)], ['origin=', opt(/\borigin=/)],
  ['spin', cmd('spin')], ['color', cmd('color')], ['color prop=stroke', opt(/\bprop=stroke/)], ['pulse', cmd('pulse')], ['draw', cmd('draw')],
  ['show / hide', (ls) => ls.some((l) => l.k === 'show' || l.k === 'hide')], ['type', cmd('type')], ['type cursor', on('type', /\bcursor\b/)], ['count', cmd('count')],
  ['ease=', opt(/\bease=/)], ['ease=back', opt(/\bease=back/)], ['stagger=', opt(/\bstagger=/)], ['one motion, many ids (a,b)', (ls) => ls.some((l) => /^(move|fade|scale|spin|color|pulse|draw|show|hide)$/.test(l.k) && /^\S+\s+[\w-]+,[\w-]/.test(l.s))],
  ['say', cmd('say')], ['say +0.3s', on('say', /^say\s+\+/)], ['say voice= / rate=', on('say', /\b(voice|rate)=/)], ['say nosub', on('say', /\bnosub\b/)],
  ['sub (no voice)', cmd('sub')], ['sfx', cmd('sfx')], ['tone', cmd('tone')], ['notes', cmd('notes')], ['notes chord C4+E4', on('notes', /[A-G]#?\d\+[A-G]/)], ['drums', cmd('drums')],
  ['wave=', opt(/\bwave=/)], ['vol=', opt(/\bvol=/)],
];

function answers() {
  const out = [];
  for (const set of ['responses', 'responses-long']) {
    const base = join(ROOT, 'evals', set);
    if (!existsSync(base)) continue;
    for (const d of readdirSync(base)) {
      const tag = d.split('@')[1];
      if (!TAGS.includes(tag)) continue;
      for (const f of readdirSync(join(base, d)).filter((x) => /\.(txt|reel)$/.test(x))) out.push({ set, model: d, file: join(base, d, f), text: readFileSync(join(base, d, f), 'utf8') });
    }
  }
  return out;
}

export async function usage() {
  const all = answers(), rows = FEATURES.map(([name]) => ({ name, used: 0, broke: 0 }));
  for (const a of all) {
    const src = extractReel(a.text);
    const lines = src.split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#')).map((s) => ({ s, k: s.split(/\s+/)[0] }));
    const r = await scoreAnswer(a.text), msgs = [r.error, ...r.warnings].filter(Boolean).join('\n');
    FEATURES.forEach(([name, test], i) => {
      if (!test(lines)) return;
      rows[i].used++;
      // a message names the line's command: count it against that command's own feature
      const word = name.split(/[ :(]/)[0];
      if (msgs && new RegExp(`\\b${word}\\b`).test(msgs) && /^[a-z]+$/.test(word)) rows[i].broke++;
    });
  }
  return { n: all.length, rows };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { n, rows } = await usage();
  const prompt = readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8');
  const md = `# What saved answers use from the prompt\n\n${n} answers (v11 and v13, short and long briefs, four models), read by \`node tools/prompt-usage.mjs --write\`. ` +
    `"Used" counts answers with at least one such line; "named in a message" counts those whose error or warnings name the command (a rough sign of trouble, not proof). ` +
    `The prompt is ${tok(prompt)} tokens (o200k_base).\n\n| taught | used by | named in a message |\n|---|---:|---:|\n` +
    rows.map((r) => `| ${r.name} | ${r.used} | ${r.broke} |`).join('\n') + '\n' +
    (existsSync(TRIM) ? `\n## The draft trim\n\nLow counts follow the briefs, not the models: no brief asks for a picture (\`image\`) or a caption without a voice, so no feature is cut. ` +
      `[\`ai/SYSTEM_PROMPT.trim.md\`](../ai/SYSTEM_PROMPT.trim.md) keeps every line and writes the three tables as lists: ${tok(prompt)} → ${tok(readFileSync(TRIM, 'utf8'))} tokens. ` +
      'Eval v14 (phase-44/02) ran it: 71 of 80 clean, against 74 (v13) and 72 (v11) with the full prompt, under the 72 it had to reach, so the prompt keeps its tables (D-067).\n' : '');
  if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'bench/PROMPT-USAGE.md'), md);
  console.log(md);
}
