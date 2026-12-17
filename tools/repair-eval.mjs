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
//   node tools/repair-eval.mjs --covers 12 --label today [--live]   the 12 newest short answers of the four models whose
//       only warnings are covered texts, sent back once; answers in evals/repair/covers/<model>@<label>/. Prints how many
//       lost every covers warning with no new warning.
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

/** The n newest saved short answers (runs v99 → v1) of the four models whose only warnings are covered texts. */
export async function coversTodo(n) {
  const briefs = Object.fromEntries(loadBriefs('evals/prompts.jsonl').map((b) => [b.id, b])), out = [];
  const tags = [...new Set(readdirSync('evals/responses').map((d) => d.split('@')[1]).filter(Boolean))].sort((a, b) => +b.slice(1) - +a.slice(1) || b.localeCompare(a));
  for (const tag of tags) for (const model of MODELS) {
    const dir = join('evals/responses', `${dirOf(model)}@${tag}`);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.txt')).sort()) {
      const text = readFileSync(join(dir, f), 'utf8'), score = await scoreAnswer(text), id = f.slice(0, -4);
      if (out.length < n && briefs[id] && score.valid && score.warnings.length && score.warnings.every((w) => /covers/.test(w))) out.push({ set: 'covers', model, brief: briefs[id], text, score, from: tag });
    }
  }
  return out;
}

/** Send each item back once; answers in evals/repair/<set>/<model>@<label>/. */
async function send(items, label, maxUsd, maxTokens) {
  const system = readFileSync('ai/SYSTEM_PROMPT.md', 'utf8'), key = process.env.OPENROUTER_API_KEY || 'proxy-injected';
  let spent = 0;
  for (const t of items) {
    const dir = join('evals/repair', t.set, `${dirOf(t.model)}@${label}`), uf = join(dir, 'usage.json'), f = join(dir, `${t.from ? `${t.from}-` : ''}${t.brief.id}.txt`);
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
    usage.answers[f.split('/').pop().slice(0, -4)] = { prompt: u.prompt_tokens, completion: u.completion_tokens, cost: +cost.toFixed(6), finish: c.finish_reason };
    writeFileSync(uf, JSON.stringify(usage, null, 1) + '\n');
    console.error(`${t.set} ${t.model}/${t.brief.id}: ${u.completion_tokens} tokens, $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
  }
  return spent;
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

/** The loop for one set: answers, clean in one pass, clean after one repair, empty (nothing to send back). */
export async function loop(tag = 'v13', set = 'short') {
  const [, root, file] = SETS.find(([s]) => s === set), r = { answers: 0, once: 0, repaired: 0, empty: 0 };
  for (const model of MODELS) {
    const dir = join(root, `${dirOf(model)}@${tag}`);
    if (!existsSync(dir)) continue;
    for (const b of loadBriefs(file)) {
      const f = join(dir, `${b.id}.txt`);
      if (!existsSync(f)) continue;
      const text = readFileSync(f, 'utf8'), s = await scoreAnswer(text), fix = join('evals/repair', set, `${dirOf(model)}@${tag}`, `${b.id}.txt`);
      r.answers++;
      if (s.clean) { r.once++; r.repaired++; continue; }
      if (!extractReel(text)) { r.empty++; continue; }
      if (existsSync(fix) && (await scoreAnswer(readFileSync(fix, 'utf8'))).clean) r.repaired++;
    }
  }
  return r;
}

if (process.argv[1]?.endsWith('repair-eval.mjs')) {
  const a = process.argv.slice(2), arg = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d), tag = arg('--tag', 'v13');
  if (a.includes('--covers')) {
    const items = await coversTodo(+arg('--covers', 12)), label = arg('--label', 'today');
    if (a.includes('--live')) console.error(`spent $${(await send(items, label, +arg('--max-usd', 0.15), +arg('--max-tokens', 16000))).toFixed(3)}`);
    let fixed = 0, tried = 0, cost = 0;
    for (const t of items) {
      const dir = join('evals/repair/covers', `${dirOf(t.model)}@${label}`), f = join(dir, `${t.from}-${t.brief.id}.txt`);
      if (!existsSync(f)) continue;
      const s = await scoreAnswer(readFileSync(f, 'utf8')), ok = s.valid && s.warnings.length === 0;
      tried++; fixed += ok; cost += JSON.parse(readFileSync(join(dir, 'usage.json'), 'utf8')).answers[`${t.from}-${t.brief.id}`]?.cost || 0;
      console.log(`${ok ? 'fixed' : 'left '} ${t.model} ${t.from}/${t.brief.id}${ok ? '' : `: ${s.error || s.warnings[0]}`}`.slice(0, 220));
    }
    console.log(`covers (${label}): ${fixed} of ${tried} fixed in one round, $${cost.toFixed(3)}`);
    process.exit(0);
  }
  if (a.includes('--live')) console.error(`spent $${(await live(tag, +arg('--max-usd', 0.4), +arg('--max-tokens', 16000))).toFixed(3)}`);
  const rows = await table(tag), all = Object.values(rows).reduce((s, r) => { for (const k in r) s[k] = (s[k] || 0) + r[k]; return s; }, {});
  const line = (m, r) => `| ${m} | ${r.tried} (${r.errors} failed, ${r.warned} warned) | ${r.valid} | ${r.clean} | ${r.empty} | $${r.cost.toFixed(3)} |`;
  const md = `# One round of repair (${tag})\n\nEvery ${tag} answer (20 short and 6 long briefs, four models) that failed or warned, sent back once to the same model with its compiler messages, as \`tinyreel check\` prints them. Answers with no reel line are not sent. Regenerate with \`node tools/repair-eval.mjs --write\`.\n\n| model | sent back | now valid | now clean | empty, not sent | cost |\n| --- | ---: | ---: | ---: | ---: | ---: |\n${Object.entries(rows).map(([m, r]) => line(m, r)).join('\n')}\n${line('**all**', all)}\n${await (async () => { const out = []; for (const set of ['short', 'long']) { const l = await loop(tag, set); out.push(`| ${set} | ${l.answers} | ${l.once} | ${l.repaired} | ${l.empty} |`); } return `\n## The loop: write, check, fix once\n\n| briefs | answers | clean in one pass | clean after one repair | empty |\n| --- | ---: | ---: | ---: | ---: |\n${out.join('\n')}\n`; })()}`;
  console.log(md);
  if (a.includes('--write')) writeFileSync('bench/REPAIR.md', md);
}
