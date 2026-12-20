#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Edit eval: a working reel and a one-sentence change request; does a model change only a few lines, and does the change land?
//   node tools/edit-eval.mjs [--write|--check]   score evals/edits/<model>/<id>.txt; --write -> bench/EDIT.md, --check: it is current
//   node tools/edit-eval.mjs --self         each case's check fails on the unedited reel (the checks test the change)
//   node tools/edit-eval.mjs --live --model a/b,c/d [--max-usd 1] [--max-tokens 16000]
//       one pass through OpenRouter with ai/SYSTEM_PROMPT.md as the system prompt; answers + usage saved, spend limit kept.
//   --edits (phase 90, with --live): the answer is a JSON list of {old, new} pairs instead of the whole scene
//   --dir evals/edits-trial (phase 176): answers go to and are scored from that folder; prints a summary, bench/EDIT.md untouched
//       (evals/edits-pairs/), applied with applyEdits and scored the same way; bench/EDIT.md compares the two.
// Cases: evals/edits.jsonl — { id, file, request, must?: [regex], mustNot?: [regex], voices?: n } (regexes use the m flag).
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getEncoding } from 'js-tiktoken';
import { compile } from '../src/index.js';
import { extractReel, modelDir } from './eval.mjs';
import { applyEdits } from '../bin/tinyreel-mcp.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const enc = getEncoding('o200k_base');
const BASE = join(ROOT, 'evals/edits'), PAIRS = join(ROOT, 'evals/edits-pairs');

export const loadCases = () => readFileSync(join(ROOT, 'evals/edits.jsonl'), 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));

export const userMessage = (c) => `Here is a tinyreel scene:\n\n\`\`\`reel\n${readFileSync(join(ROOT, c.file), 'utf8').trimEnd()}\n\`\`\`\n\nChange: ${c.request}\nReply with the whole edited scene in one \`\`\`reel block. Change only what is asked: keep the reel line, parts and ids.\n`;

export const pairsMessage = (c) => `Here is a tinyreel scene:\n\n\`\`\`reel\n${readFileSync(join(ROOT, c.file), 'utf8').trimEnd()}\n\`\`\`\n\nChange: ${c.request}\nDo not reply with the whole scene. Reply with the change as a JSON list of replacements in one \`\`\`json block: [{"old": "…", "new": "…"}]. Each old is text copied exactly from the scene (a line, or part of one) that occurs there once; new is what takes its place (new lines included, joined with \\n). They are applied in order. Change only what is asked: keep the reel line, parts and ids.`;

/** A pairs answer applied to the case's scene: { src } or { src: '', why }. */
export function applyAnswer(c, text) {
  const m = /```json\s*\n([\s\S]*?)```/.exec(text) || /(\[[\s\S]*\])/.exec(text);
  if (!m) return { src: '', why: 'no JSON list in the answer' };
  let pairs;
  try { pairs = JSON.parse(m[1]); } catch (e) { return { src: '', why: `JSON does not parse: ${e.message}` }; }
  const r = applyEdits(readFileSync(join(ROOT, c.file), 'utf8'), pairs);
  return r.error ? { src: '', why: r.error } : { src: r.src };
}

/** The lines only in a (out) and only in b (in), as multisets of trimmed lines; blank lines ignored. */
export function lineChanges(a, b) {
  const bag = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean);
  const left = new Map(), plus = [];
  for (const l of bag(a)) left.set(l, (left.get(l) || 0) + 1);
  for (const l of bag(b)) left.get(l) ? left.set(l, left.get(l) - 1) : plus.push(l);
  const minus = bag(a).filter((l) => left.get(l) > 0 && left.set(l, left.get(l) - 1));
  return { minus, plus };
}

/** Lines added and removed between two sources. */
export function lineDiff(a, b) {
  const { minus, plus } = lineChanges(a, b);
  return { added: plus.length, removed: minus.length };
}

const stubs = { voice: null, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' };

/** Score one edited reel against its case: { valid, landed, failed: [why], warnings, added, removed, tokens }. */
export async function scoreEdit(c, src) {
  const orig = readFileSync(join(ROOT, c.file), 'utf8');
  const r = { valid: false, landed: false, failed: [], warnings: [], ...lineDiff(orig, src), tokens: enc.encode(src).length };
  if (!src) return { ...r, failed: ['no reel in the answer'] };
  let out;
  try { out = await compile(src, stubs); r.valid = true; } catch (e) { return { ...r, failed: [String(e.message)] }; }
  r.warnings = out.warnings.filter((w) => !/no voice engine/.test(w));
  for (const m of c.must || []) if (!new RegExp(m, 'm').test(src)) r.failed.push(`missing /${m}/`);
  for (const m of c.mustNot || []) if (new RegExp(m, 'm').test(src)) r.failed.push(`still /${m}/`);
  if (c.voices != null && out.voices.length !== c.voices) r.failed.push(`${out.voices.length} voices, want ${c.voices}`);
  r.landed = r.failed.length === 0;
  return r;
}

async function live(models, cases, maxUsd, maxTokens, pairs = false, base = pairs ? PAIRS : BASE) {
  const system = readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8');
  const key = process.env.OPENROUTER_API_KEY || 'proxy-injected';
  let spent = 0;
  for (const model of models) {
    const dir = join(base, modelDir(model)), uf = join(dir, 'usage.json');
    mkdirSync(dir, { recursive: true });
    const usage = existsSync(uf) ? JSON.parse(readFileSync(uf, 'utf8')) : { model, answers: {} };
    for (const c of cases) {
      if (existsSync(join(dir, `${c.id}.txt`))) continue;
      if (spent >= maxUsd) { console.error(`spend limit $${maxUsd} reached`); return spent; }
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, temperature: 0, max_tokens: maxTokens, usage: { include: true },
          messages: [{ role: 'system', content: system }, { role: 'user', content: pairs ? pairsMessage(c) : userMessage(c) }] }),
      });
      const j = await res.json().catch(() => ({}));
      const ch = j.choices?.[0], text = ch?.message?.content || '';
      if (!res.ok || !ch) { console.error(`${model}/${c.id}: ${res.status} ${JSON.stringify(j.error || j).slice(0, 200)}`); continue; }
      const u = j.usage || {}, cost = +(u.cost || 0);
      spent += cost;
      writeFileSync(join(dir, `${c.id}.txt`), text.trimEnd() + '\n');
      usage.answers[c.id] = { prompt: u.prompt_tokens, completion: u.completion_tokens, cost: +cost.toFixed(6), finish: ch.finish_reason };
      writeFileSync(uf, JSON.stringify(usage, null, 1) + '\n');
      console.error(`${model}/${c.id}: ${u.completion_tokens} tokens, $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
    }
  }
  return spent;
}

/** Every saved answer scored: [{ model, id, ...score, completion, cost }]. */
export async function scoreAll(cases = loadCases(), base = BASE) {
  const rows = [];
  if (!existsSync(base)) return rows;
  for (const m of readdirSync(base).sort()) {
    const uf = join(base, m, 'usage.json'), usage = existsSync(uf) ? JSON.parse(readFileSync(uf, 'utf8')) : { model: m, answers: {} };
    for (const c of cases) {
      const f = join(base, m, `${c.id}.txt`);
      if (!existsSync(f)) continue;
      const text = readFileSync(f, 'utf8'), a = base === PAIRS ? applyAnswer(c, text) : { src: extractReel(text) };
      const s = await scoreEdit(c, a.src);
      if (a.why) s.failed = [a.why];
      const u = usage.answers[c.id] || {}, jf = join(base, m, `${c.id}.judge.json`), judge = existsSync(jf) ? JSON.parse(readFileSync(jf, 'utf8')) : null;
      rows.push({ model: usage.model, id: c.id, ...s, applied: !a.why, completion: u.completion, cost: u.cost || 0, judge });
    }
  }
  return rows;
}

const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : 0; };

async function table() {
  const cases = loadCases(), rows = await scoreAll(cases);
  const models = [...new Set(rows.map((r) => r.model))];
  const judged = (rs) => rs.filter((r) => r.judge), follow = (rs) => judged(rs).length ? (judged(rs).reduce((s, r) => s + r.judge.follow, 0) / judged(rs).length).toFixed(2) : '–';
  const low = (rs) => judged(rs).filter((r) => r.judge.follow <= 3).length;
  const L = ['| model | answered | compile | change landed | landed, no new warnings | median lines changed (+/−) | median answer tokens | rest follows (judge, mean 1–5) | judge ≤ 3 | cost |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'];
  for (const m of models) {
    const rs = rows.filter((r) => r.model === m);
    L.push(`| ${m} | ${rs.length}/${cases.length} | ${rs.filter((r) => r.valid).length} | ${rs.filter((r) => r.landed).length} | ${rs.filter((r) => r.landed && !r.warnings.length).length} | ${median(rs.map((r) => r.added))} / ${median(rs.map((r) => r.removed))} | ${median(rs.map((r) => r.completion || 0))} | ${follow(rs)} | ${low(rs)} | $${rs.reduce((s, r) => s + r.cost, 0).toFixed(3)} |`);
  }
  const all = rows.length, landed = rows.filter((r) => r.landed);
  // phase 90: the same cases answered as {old, new} pairs
  const prow = await scoreAll(cases, PAIRS), pm = [...new Set(prow.map((r) => r.model))];
  const pairsMd = prow.length ? `
## Pairs instead of the whole scene

[Phase 90](../docs/steps/phase-90/01-edit-pairs.md): the same cases and models, one pass, the same system prompt, but the user message asks for the change as a JSON list of \`{old, new}\` replacements (each old copied from the scene, found once) instead of the whole scene. The pairs are applied with \`applyEdits\` (the MCP server's), then scored with the same checks; a list that does not parse or apply counts as not compiled. Answers: [evals/edits-pairs/](../evals/edits-pairs/). \`node tools/edit-eval.mjs --live --edits --model …\`

| model | answered | applied | change landed | landed, no new warnings | median answer tokens | whole scene: landed, median tokens | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
${pm.map((m) => { const rs = prow.filter((r) => r.model === m), ws = rows.filter((r) => r.model === m); return `| ${m} | ${rs.length}/${cases.length} | ${rs.filter((r) => r.applied).length} | ${rs.filter((r) => r.landed).length} | ${rs.filter((r) => r.landed && !r.warnings.length).length} | ${median(rs.map((r) => r.completion || 0))} | ${ws.filter((r) => r.landed).length}, ${median(ws.map((r) => r.completion || 0))} | $${rs.reduce((t, r) => t + r.cost, 0).toFixed(3)} |`; }).join('\n')}

${prow.filter((r) => !r.landed || r.warnings.length).map((r) => `- ${r.model} · ${r.id}: ${[...r.failed, ...r.warnings].join('; ').slice(0, 200)}`).join('\n') || '- every pair answer landed without new warnings'}
` : '';
  const miss = rows.filter((r) => !r.landed || r.warnings.length).map((r) => `- ${r.model} · ${r.id}: ${[...r.failed, ...r.warnings].join('; ').slice(0, 200)}`);
  const per = cases.map((c) => { const rs = rows.filter((r) => r.id === c.id); return `| ${c.id} | ${c.request.replace(/\|/g, '\\|')} | ${enc.encode(readFileSync(join(ROOT, c.file), 'utf8')).length} | ${rs.filter((r) => r.landed).length}/${rs.length} | ${median(rs.map((r) => r.added + r.removed))} | ${follow(rs)} |`; });
  return `# Edit eval

<!-- written by: node tools/edit-eval.mjs --write -->

A working reel from examples/ and a one-sentence change request, one pass, no tools: the model gets [\`ai/SYSTEM_PROMPT.md\`](../ai/SYSTEM_PROMPT.md) and returns the whole edited scene. The change **landed** when a check written with the case passes (a regex on the result, or the count of voices); lines changed count trimmed lines added and removed against the original (comments and blank lines included in the reel, blank lines ignored). Cases: [\`evals/edits.jsonl\`](../evals/edits.jsonl); answers: [\`evals/edits/\`](../evals/edits/).

| All answers | landed | median lines added / removed |
| --- | ---: | ---: |
| ${all} | ${landed.length} | ${median(rows.map((r) => r.added))} / ${median(rows.map((r) => r.removed))} |

${L.join('\n')}

| case | request | reel tokens | landed | median lines changed | rest follows (judge) |
| --- | --- | ---: | ---: | ---: | ---: |
${per.join('\n')}

## Not landed, or with warnings

${miss.join('\n') || '- none'}

## Does the rest of the scene follow?

[\`tools/edit-judge.mjs\`](../tools/edit-judge.mjs): one judge model (${[...new Set(judged(rows).map((r) => r.judge.model))].join(', ') || '–'}) sees the request, the lines out and in, and the poster and 80 % frames before and after, and rates 1–5 whether the rest of the scene still fits the change (not whether the change was made), naming a cause below 5. Judged: ${judged(rows).length} of ${all}, $${judged(rows).reduce((s, r) => s + r.judge.cost, 0).toFixed(3)}. Notes and causes by hand: [\`evals/EDIT-NOTES.md\`](../evals/EDIT-NOTES.md).

| cause (score below 5) | edits | of them ≤ 3 |
| --- | ---: | ---: |
${['position', 'text', 'color', 'timing', 'other'].map((k) => [k, judged(rows).filter((r) => r.judge.follow < 5 && r.judge.cause === k)]).filter(([, rs]) => rs.length).map(([k, rs]) => `| ${k} | ${rs.length} | ${rs.filter((r) => r.judge.follow <= 3).length} |`).join('\n')}

${judged(rows).filter((r) => r.judge.follow <= 3).sort((x, y) => x.judge.follow - y.judge.follow || x.id.localeCompare(y.id)).map((r) => `- ${r.judge.follow} · ${r.model} · ${r.id} (${r.judge.cause}): ${r.judge.note}`).join('\n')}
${pairsMd}`;
}

async function main() {
  const args = process.argv.slice(2), cases = loadCases(), di = args.indexOf('--dir');
  if (args.includes('--self')) {
    let bad = 0;
    for (const c of cases) { const s = await scoreEdit(c, readFileSync(join(ROOT, c.file), 'utf8')); if (s.landed || !s.valid) { bad++; console.log(`${c.id}: check ${s.landed ? 'passes on the unedited reel' : 'reel does not compile'}`); } }
    console.log(bad ? `${bad} bad cases` : `${cases.length} cases: every check fails on the unedited reel`);
    process.exit(bad ? 1 : 0);
  }
  if (args.includes('--live')) {
    const mi = args.indexOf('--model'), ui = args.indexOf('--max-usd'), ti = args.indexOf('--max-tokens');
    if (mi < 0) throw new Error('--live needs --model <openrouter id>[,<id>...]');
    const usd = await live(args[mi + 1].split(','), cases, ui < 0 ? 1 : +args[ui + 1], ti < 0 ? 16000 : +args[ti + 1], args.includes('--edits'), di < 0 ? undefined : join(ROOT, args[di + 1]));
    console.error(`spent $${usd.toFixed(3)}`);
  }
  if (di >= 0) { // phase 176: a trial folder is summed up, never written into bench/EDIT.md
    for (const [m, rs] of Object.entries(Object.groupBy(await scoreAll(cases, join(ROOT, args[di + 1])), (r) => r.model)))
      console.log(`${m}: ${rs.length} answers, ${rs.filter((r) => r.landed).length} landed, ${rs.filter((r) => r.landed && !r.warnings.length).length} without warnings, median lines +${median(rs.map((r) => r.added))}/-${median(rs.map((r) => r.removed))}, $${rs.reduce((t, r) => t + r.cost, 0).toFixed(3)}`);
    return;
  }
  const md = await table();
  if (args.includes('--check')) { const ok = readFileSync(join(ROOT, 'bench/EDIT.md'), 'utf8') === md; console.log(ok ? 'bench/EDIT.md is current' : 'bench/EDIT.md is stale: node tools/edit-eval.mjs --write'); process.exit(ok ? 0 : 1); }
  if (args.includes('--write')) { writeFileSync(join(ROOT, 'bench/EDIT.md'), md); console.log('wrote bench/EDIT.md'); } else console.log(md);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
