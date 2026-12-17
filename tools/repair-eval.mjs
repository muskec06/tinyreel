#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// One round of repair: every saved answer of a run (short and long briefs) that does not compile or has warnings is
// sent back to the same model once, with the system prompt, the brief, its own answer and the compiler's messages,
// as an agent would see them from `tinyreel check`. Answers with no reel line (the model said nothing) are not sent.
// Repaired answers go to evals/repair/<set>/<model>@<tag>/ with usage, so they never mix with the one-pass runs.
//   NODE_USE_ENV_PROXY=1 node tools/repair-eval.mjs --live [--tag v13] [--max-usd 0.4] [--max-tokens 16000]
//   node tools/repair-eval.mjs --write        (table from saved repairs -> bench/REPAIR.md)
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { extractReel, loadBriefs, scoreAnswer } from './eval.mjs';

const SETS = [['short', 'evals/responses', 'evals/prompts.jsonl'], ['long', 'evals/responses-long', 'evals/prompts-long.jsonl']];
const MODELS = ['anthropic/claude-haiku-5.5', 'openai/gpt-6.2-sol', 'google/gemini-3.8-flash', 'qwen/qwen3.8-flash'];
const dirOf = (m) => m.replace(/[^\w.-]+/g, '--');

/** What the model is told: the error, or each warning, as `tinyreel check` would print them. */
export function feedback(score) {
  const msgs = score.error ? [score.error] : score.warnings;
  return `tinyreel check scene.reel:\n${msgs.map((m) => `scene.reel:${m.replace(/^line (\d+): /, '$1: ')}`).join('\n')}\n\nFix the scene and send the whole corrected .reel.`;
}

/** Every answer of the run that needs a repair: [{ set, model, brief, text, score }]. */
export async function todo(tag) {
  const out = [];
  for (const [set, root, file] of SETS) for (const model of MODELS) {
    const dir = join(root, `${dirOf(model)}@${tag}`);
    if (!existsSync(dir)) continue;
    for (const b of loadBriefs(file)) {
      const f = join(dir, `${b.id}.txt`);
      if (!existsSync(f)) continue;
      const text = readFileSync(f, 'utf8'), score = await scoreAnswer(text);
      if (!score.clean) out.push({ set, model, brief: b, text, score });
    }
  }
  return out;
}

async function live(tag, maxUsd, maxTokens) {
  const system = readFileSync('ai/SYSTEM_PROMPT.md', 'utf8'), key = process.env.OPENROUTER_API_KEY || 'proxy-injected';
  let spent = 0;
  for (const t of await todo(tag)) {
    if (!extractReel(t.text)) continue;
    const dir = join('evals/repair', t.set, `${dirOf(t.model)}@${tag}`), uf = join(dir, 'usage.json'), f = join(dir, `${t.brief.id}.txt`);
    if (existsSync(f)) continue;
    if (spent >= maxUsd) { console.error(`spend limit $${maxUsd} reached`); break; }
    mkdirSync(dir, { recursive: true });
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: t.model, temperature: 0, max_tokens: maxTokens, usage: { include: true },
        messages: [{ role: 'system', content: system }, { role: 'user', content: t.brief.brief }, { role: 'assistant', content: t.text }, { role: 'user', content: feedback(t.score) }] }),
    });
    const j = await res.json().catch(() => ({})), c = j.choices?.[0];
    if (!res.ok || !c) { console.error(`${t.model}/${t.brief.id}: ${res.status} ${JSON.stringify(j.error || j).slice(0, 200)}`); continue; }
    const u = j.usage || {}, cost = +(u.cost || 0);
    spent += cost;
    writeFileSync(f, (c.message?.content || '').trimEnd() + '\n');
    const usage = existsSync(uf) ? JSON.parse(readFileSync(uf, 'utf8')) : { model: t.model, answers: {} };
    usage.answers[t.brief.id] = { prompt: u.prompt_tokens, completion: u.completion_tokens, cost: +cost.toFixed(6), finish: c.finish_reason, before: t.score.error ? 'error' : 'warnings' };
    writeFileSync(uf, JSON.stringify(usage, null, 1) + '\n');
    console.error(`${t.set} ${t.model}/${t.brief.id}: ${u.completion_tokens} tokens, $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
  }
  return spent;
}

/** Per model: tried (errors, warnings), now valid, now clean, empty skipped, cost. */
export async function table(tag = 'v13') {
  const rows = {};
  for (const t of await todo(tag)) {
    const r = (rows[t.model] ||= { tried: 0, errors: 0, warned: 0, valid: 0, clean: 0, empty: 0, cost: 0 });
    if (!extractReel(t.text)) { r.empty++; continue; }
    const dir = join('evals/repair', t.set, `${dirOf(t.model)}@${tag}`), f = join(dir, `${t.brief.id}.txt`);
    if (!existsSync(f)) continue;
    const s = await scoreAnswer(readFileSync(f, 'utf8')), u = JSON.parse(readFileSync(join(dir, 'usage.json'), 'utf8')).answers[t.brief.id];
    r.tried++; r[t.score.error ? 'errors' : 'warned']++; r.valid += s.valid; r.clean += s.clean; r.cost += u?.cost || 0;
  }
  return rows;
}

if (process.argv[1]?.endsWith('repair-eval.mjs')) {
  const a = process.argv.slice(2), arg = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d), tag = arg('--tag', 'v13');
  if (a.includes('--live')) console.error(`spent $${(await live(tag, +arg('--max-usd', 0.4), +arg('--max-tokens', 16000))).toFixed(3)}`);
  const rows = await table(tag), all = Object.values(rows).reduce((s, r) => { for (const k in r) s[k] = (s[k] || 0) + r[k]; return s; }, {});
  const line = (m, r) => `| ${m} | ${r.tried} (${r.errors} failed, ${r.warned} warned) | ${r.valid} | ${r.clean} | ${r.empty} | $${r.cost.toFixed(3)} |`;
  const md = `# One round of repair (${tag})\n\nEvery ${tag} answer (20 short and 6 long briefs, four models) that failed or warned, sent back once to the same model with its compiler messages, as \`tinyreel check\` prints them. Answers with no reel line are not sent. Regenerate with \`node tools/repair-eval.mjs --write\`.\n\n| model | sent back | now valid | now clean | empty, not sent | cost |\n| --- | ---: | ---: | ---: | ---: | ---: |\n${Object.entries(rows).map(([m, r]) => line(m, r)).join('\n')}\n${line('**all**', all)}\n`;
  console.log(md);
  if (a.includes('--write')) writeFileSync('bench/REPAIR.md', md);
}
