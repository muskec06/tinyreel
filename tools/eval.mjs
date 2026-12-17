#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How well do models write tinyreel? Scores saved model answers to the briefs in evals/prompts.jsonl.
//   node tools/eval.mjs [--write]          score evals/responses/<model>/<id>.txt (or .reel); --write -> bench/EVAL.md
//   node tools/eval.mjs --brief <id>       print the system prompt + brief to send to a model by hand
//   node tools/eval.mjs --live --model a/b,c/d [--max-usd 5] [--tag v2] [--max-tokens 8000] [--think N]   (--tag: answers go to <model>@v2/;
//       --think: at most N tokens of model thinking, OpenRouter `reasoning.max_tokens`)
//   --set long: briefs from evals/prompts-long.jsonl, answers in evals/responses-long/
//       ask models through OpenRouter (key in OPENROUTER_API_KEY), save answers + usage, stop at the spend limit.
//       Existing answers are kept (delete one to ask again). Node 22 behind a proxy: NODE_USE_ENV_PROXY=1.
// An answer is "valid" when it parses and compiles, "clean" when it also has no warnings.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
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
    const out = await compile(src, { voice: null, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' });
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

/** Folder name for a model id: "openai/gpt-x" -> "openai--gpt-x". */
export const modelDir = (id) => id.replace(/[^\w.-]+/g, '--');

/** Ask each model for each brief once, one request at a time so the spend limit holds; returns dollars spent. */
async function live(models, briefs, maxUsd, tag = '', maxTokens = 8000, set = '', think = 0) {
  const system = readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8');
  const key = process.env.OPENROUTER_API_KEY || 'proxy-injected';
  let spent = 0;
  for (const model of models) {
    const dir = join(ROOT, `evals/responses${set && `-${set}`}`, modelDir(model) + (tag ? `@${tag}` : '')), uf = join(dir, 'usage.json');
    mkdirSync(dir, { recursive: true });
    const usage = existsSync(uf) ? JSON.parse(readFileSync(uf, 'utf8')) : { model, prompt: createHash('sha256').update(system).digest('hex').slice(0, 12), answers: {} };
    for (const b of briefs) {
      if (existsSync(join(dir, `${b.id}.txt`))) continue;
      if (spent >= maxUsd) { console.error(`spend limit $${maxUsd} reached`); return spent; }
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, temperature: 0, max_tokens: maxTokens, usage: { include: true }, ...(think ? { reasoning: { max_tokens: think } } : {}),
          messages: [{ role: 'system', content: system }, { role: 'user', content: b.brief }] }),
      });
      const j = await res.json().catch(() => ({}));
      const c = j.choices?.[0], text = c?.message?.content || ''; // empty answer (e.g. thinking ran out of tokens) scores as a failure
      if (!res.ok || !c) { console.error(`${model}/${b.id}: ${res.status} ${JSON.stringify(j.error || j).slice(0, 200)}`); continue; }
      const u = j.usage || {}, cost = +(u.cost || 0);
      spent += cost;
      writeFileSync(join(dir, `${b.id}.txt`), text.trimEnd() + '\n');
      usage.answers[b.id] = { prompt: u.prompt_tokens, completion: u.completion_tokens, cost: +cost.toFixed(6), finish: c.finish_reason };
      writeFileSync(uf, JSON.stringify(usage, null, 1) + '\n');
      console.error(`${model}/${b.id}: ${u.completion_tokens} tokens, $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
    }
  }
  return spent;
}

/** Dollars spent on a model's saved answers (from usage.json), or '' when they came from elsewhere. */
function cost(dir) {
  const f = join(dir, 'usage.json');
  if (!existsSync(f)) return '';
  const usd = Object.values(JSON.parse(readFileSync(f, 'utf8')).answers).reduce((a, x) => a + (x.cost || 0), 0);
  return '$' + usd.toFixed(3);
}

async function main() {
  const args = process.argv.slice(2), si = args.indexOf('--set'), set = si >= 0 ? args[si + 1] : '';
  const briefs = loadBriefs(join(ROOT, `evals/prompts${set && `-${set}`}.jsonl`));
  const bi = args.indexOf('--brief');
  if (bi >= 0) {
    const b = briefs.find((x) => x.id === args[bi + 1]);
    if (!b) throw new Error(`no brief "${args[bi + 1]}"; ids: ${briefs.map((x) => x.id).join(' ')}`);
    console.log(`${readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8')}\n---\n${b.brief}`);
    return;
  }
  if (args.includes('--live')) {
    const mi = args.indexOf('--model'), ui = args.indexOf('--max-usd'), ti = args.indexOf('--tag');
    if (mi < 0) throw new Error('--live needs --model <openrouter id>[,<id>...]');
    const spent = await live(args[mi + 1].split(','), briefs, ui >= 0 ? +args[ui + 1] : 5, ti >= 0 ? args[ti + 1] : '', args.includes('--max-tokens') ? +args[args.indexOf('--max-tokens') + 1] : 8000, set, args.includes('--think') ? +args[args.indexOf('--think') + 1] : 0);
    console.error(`spent $${spent.toFixed(3)}`);
  }
  const { md, notes } = await table(set, briefs);
  console.log(md);
  if (notes.length) console.log(`\n${notes.length} answers with errors or warnings`);
  if (args.includes('--write')) {
    const long = existsSync(join(ROOT, 'evals/prompts-long.jsonl')) ? await table('long', loadBriefs(join(ROOT, 'evals/prompts-long.jsonl'))) : null;
    const longMd = long ? `\n## Long videos in parts\n\n${loadBriefs(join(ROOT, 'evals/prompts-long.jsonl')).length} briefs of 30–60 s in evals/prompts-long.jsonl (\`--set long\`), answers in evals/responses-long/.\n\n${long.md}\n` : '';
    const all = [...notes, ...(long ? long.notes.map((n) => n.replace('- ', '- long: ')) : [])];
    writeFileSync(join(ROOT, 'bench/EVAL.md'), `# Model eval\n\n${briefs.length} briefs in evals/prompts.jsonl; answers in evals/responses/<model>/. Valid = compiles; clean = no warnings (voice lengths estimated at 0.36 s a word, no voice engine). Tokenizer: o200k_base. Live answers: OpenRouter, temperature 0, ai/SYSTEM_PROMPT.md as the system message, one pass.\nRegenerate with \`node tools/eval.mjs --write\`.\n\n${md}\n${longMd}${existsSync(join(ROOT, "evals/NOTES.md")) ? `\n${readFileSync(join(ROOT, "evals/NOTES.md"), "utf8")}` : ""}${all.length ? `\n## First problem per answer\n\n${all.join('\n')}\n` : ''}`);
  }
}

async function table(set, briefs) {
  const base = join(ROOT, `evals/responses${set && `-${set}`}`);
  const models = existsSync(base) ? readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort() : [];
  const lines = ['| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer | cost of the answers |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: |'];
  const notes = [];
  for (const m of models) {
    const s = await scoreModel(join(base, m), briefs);
    lines.push(`| ${m} | ${s.answered}/${briefs.length} | ${s.valid} | ${s.clean} | ${s.tokens} | ${s.warnings} | ${cost(join(base, m))} |`);
    for (const r of s.rows) if (!r.missing && !r.clean) notes.push(`- ${m}/${r.id}: ${r.error || r.warnings[0]}`);
  }
  if (!models.length) lines.push('| (no saved answers yet) | | | | | | |');
  return { md: lines.join('\n'), notes };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
