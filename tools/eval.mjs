#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How well do models write tinyreel? Scores saved model answers to the briefs in evals/prompts.jsonl.
//   node tools/eval.mjs [--write]          score evals/responses/<model>/<id>.txt (or .reel); --write -> bench/EVAL.md
//   node tools/eval.mjs --brief <id>       print the system prompt + brief to send to a model by hand
// An answer is "valid" when it parses and compiles, "clean" when it also has no warnings.
// Live API calls are not part of this file yet: they need the owner's choice of API, models and spend limit.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getEncoding } from 'js-tiktoken';
import { parse, compile } from '../src/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const enc = getEncoding('o200k_base');

export const loadBriefs = (file = join(ROOT, 'evals/prompts.jsonl')) =>
  readFileSync(file, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));

/** The .reel inside a model answer: a fenced block that holds a `reel` line, else the text from the first `reel` line. */
export function extractReel(text) {
  for (const m of text.matchAll(/```[\w-]*\n([\s\S]*?)```/g)) if (/^\s*reel\s/m.test(m[1])) return m[1].trimEnd() + '\n';
  const i = text.search(/^\s*reel\s/m);
  return i < 0 ? '' : text.slice(i).trimEnd() + '\n';
}

/** Score one answer: { valid, clean, error, warnings, tokens }. Voices, clips and images are stubbed: no engine needed. */
export async function scoreAnswer(text) {
  const src = extractReel(text);
  const r = { valid: false, clean: false, error: null, warnings: [], tokens: enc.encode(src).length };
  if (!src) return { ...r, error: 'no reel line in the answer' };
  try {
    parse(src);
    const out = await compile(src, { voice: null, clip: async () => new Float32Array(1), image: async () => 'data:,' });
    r.warnings = out.warnings.filter((w) => !/no voice engine/.test(w));
    r.valid = true; r.clean = r.warnings.length === 0;
  } catch (e) { r.error = String(e.message); }
  return r;
}

/** Score every saved answer of one model folder against the briefs. */
export async function scoreModel(dir, briefs) {
  const rows = [];
  for (const b of briefs) {
    const f = ['txt', 'reel'].map((x) => join(dir, `${b.id}.${x}`)).find(existsSync);
    rows.push({ id: b.id, ...(f ? await scoreAnswer(readFileSync(f, 'utf8')) : { missing: true }) });
  }
  const got = rows.filter((r) => !r.missing), n = got.length || 1;
  return {
    rows, answered: got.length,
    valid: got.filter((r) => r.valid).length, clean: got.filter((r) => r.clean).length,
    tokens: Math.round(got.reduce((a, r) => a + r.tokens, 0) / n),
    warnings: +(got.reduce((a, r) => a + r.warnings.length, 0) / n).toFixed(2),
  };
}

async function main() {
  const args = process.argv.slice(2), briefs = loadBriefs();
  const bi = args.indexOf('--brief');
  if (bi >= 0) {
    const b = briefs.find((x) => x.id === args[bi + 1]);
    if (!b) throw new Error(`no brief "${args[bi + 1]}"; ids: ${briefs.map((x) => x.id).join(' ')}`);
    console.log(`${readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8')}\n---\n${b.brief}`);
    return;
  }
  const base = join(ROOT, 'evals/responses');
  const models = existsSync(base) ? readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort() : [];
  const lines = ['| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer |', '| --- | ---: | ---: | ---: | ---: | ---: |'];
  const notes = [];
  for (const m of models) {
    const s = await scoreModel(join(base, m), briefs);
    lines.push(`| ${m} | ${s.answered}/${briefs.length} | ${s.valid} | ${s.clean} | ${s.tokens} | ${s.warnings} |`);
    for (const r of s.rows) if (!r.missing && !r.clean) notes.push(`- ${m}/${r.id}: ${r.error || r.warnings[0]}`);
  }
  if (!models.length) lines.push('| (no saved answers yet) | | | | | |');
  const md = lines.join('\n');
  console.log(md);
  if (notes.length) console.log(`\n${notes.length} answers with errors or warnings`);
  if (args.includes('--write')) {
    writeFileSync(join(ROOT, 'bench/EVAL.md'), `# Model eval\n\n${briefs.length} briefs in evals/prompts.jsonl; answers in evals/responses/<model>/. Valid = compiles; clean = no warnings. Tokenizer: o200k_base.\nRegenerate with \`node tools/eval.mjs --write\`.\n\n${md}\n${notes.length ? `\n## First problem per answer\n\n${notes.join('\n')}\n` : ''}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
