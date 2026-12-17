#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Do error examples help a model fix a broken line? A fixed-seed sample of broken scenes from tools/fuzz.mjs (short
// hand-written examples, one error kind after another, only where the message changed in phase 72), each sent once
// to one cheap model with the scene and its error: the message as of 0.72.0 (src from git 7073f73) and as built.
//   node tools/fix-eval.mjs --list                       the sample, with both messages
//   NODE_USE_ENV_PROXY=1 node tools/fix-eval.mjs --live [--max-usd 0.3]   answers -> evals/fix/<old|new>/
//   node tools/fix-eval.mjs --write                      table from saved answers -> bench/FIX.md
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compile } from '../src/index.js';
import { extractReel, scoreAnswer } from './eval.mjs';
import { errorKind, mutations } from './fuzz.mjs';

export const OLD = '7073f73', MODEL = 'anthropic/claude-haiku-5.5', SIZE = 30;
const SCENES = ['countdown', 'data-story', 'greeting', 'hello', 'jingle', 'request-flow'];
const opts = { voice: null, lint: true, shot: async (p) => readFileSync(`examples/${p}`, 'utf8') };

/** The src folder as of OLD, in a temp folder; compileOld(src) runs it in a child (it may hang: 5 s limit). */
function oldCompiler() {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-old-'));
  mkdirSync(join(dir, 'src'));
  for (const f of execFileSync('git', ['ls-tree', '--name-only', OLD, 'src/'], { encoding: 'utf8' }).trim().split('\n'))
    writeFileSync(join(dir, f), execFileSync('git', ['show', `${OLD}:${f}`]));
  const run = `import { compile } from ${JSON.stringify(join(dir, 'src/index.js'))};
let s = ''; for await (const c of process.stdin) s += c;
try { await compile(s, { voice: null, lint: true, shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' }); console.log(''); }
catch (e) { console.log(\`\${e.constructor.name}: \${e.message}\`); }`;
  writeFileSync(join(dir, 'run.mjs'), run);
  return (src) => {
    const r = spawnSync(process.execPath, [join(dir, 'run.mjs')], { input: src, timeout: 5000, encoding: 'utf8' });
    return r.status === null ? 'hang' : r.stdout.trim();
  };
}

/** The sample as sent by --live, frozen in evals/fix/sample.json (later message changes must not move it); else built. */
export async function sample(size = SIZE) {
  const f = 'evals/fix/sample.json';
  if (!existsSync(f)) return build(size);
  const { scenes, items } = JSON.parse(readFileSync(f, 'utf8'));
  return items.map((c) => ({ ...c, orig: scenes[c.name], src: scenes[c.name].split('\n').map((l, i) => (i === c.line ? c.broken : l)).join('\n') }));
}

/** Every broken scene that fails with a line error whose message changed, then a fixed pick spread over kinds. */
export async function build(size = SIZE) {
  const old = oldCompiler(), all = [];
  for (const name of SCENES) {
    const src = readFileSync(`examples/${name}.reel`, 'utf8'), lines = src.split('\n');
    for (let n = 0; n < lines.length; n++) {
      if (!lines[n].trim() || lines[n].startsWith('#')) continue;
      for (const [what, line] of mutations(lines[n])) {
        const broken = lines.map((l, i) => (i === n ? line : l)).join('\n');
        let msg = null;
        try { await compile(broken, opts); } catch (e) { msg = `${e.constructor.name}: ${e.message}`; }
        if (!msg || !/\bline \d+/.test(msg)) continue;
        all.push({ id: `${name}-${n + 1}-${what.replace(/\W+/g, '-')}`, name, line: n, what, src: broken, orig: src, now: msg, kind: errorKind(msg) });
      }
    }
  }
  // Fixed order (a small LCG shuffle), then round robin over kinds: the most varied sample of `size`.
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const byKind = new Map();
  for (const c of all.map((c) => [rnd(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1])) (byKind.get(c.kind) || byKind.set(c.kind, []).get(c.kind)).push(c);
  const picked = [], queues = [...byKind.values()];
  while (picked.length < size && queues.some((q) => q.length))
    for (const q of queues) {
      while (q.length && picked.length < size) {
        const c = q.shift(); c.then = old(c.src);
        if (c.then && c.then !== 'hang' && c.then !== c.now) { picked.push(c); break; }
      }
    }
  return picked;
}

const ask = (c, msg) => `This .reel scene fails to compile.\n\n\`\`\`reel\n${c.src.trimEnd()}\n\`\`\`\n\n\`tinyreel check\` says:\n\n${msg.replace(/^Error: /, '')}\n\nFix it and reply with the whole scene in one \`\`\`reel block.`;

async function live(maxUsd) {
  const system = readFileSync('ai/SYSTEM_PROMPT.md', 'utf8'), key = process.env.OPENROUTER_API_KEY || 'proxy-injected';
  let spent = 0;
  const picked = await sample();
  if (!existsSync('evals/fix/sample.json')) { mkdirSync('evals/fix', { recursive: true }); writeFileSync('evals/fix/sample.json', JSON.stringify({ scenes: Object.fromEntries(picked.map((c) => [c.name, c.orig])), items: picked.map(({ id, name, line, what, then, now, kind, src }) => ({ id, name, line, what, then, now, kind, broken: src.split('\n')[line] })) }, null, 1) + '\n'); }
  for (const c of picked) for (const [ver, msg] of [['old', c.then], ['new', c.now]]) {
    const dir = join('evals/fix', ver), f = join(dir, `${c.id}.txt`), uf = join(dir, 'usage.json');
    if (existsSync(f)) continue;
    if (spent >= maxUsd) { console.error(`spend limit $${maxUsd} reached`); return; }
    mkdirSync(dir, { recursive: true });
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, temperature: 0, max_tokens: 4000, usage: { include: true },
        messages: [{ role: 'system', content: system }, { role: 'user', content: ask(c, msg) }] }),
    });
    const j = await res.json().catch(() => ({})), ch = j.choices?.[0];
    if (!res.ok || !ch) { console.error(`${ver}/${c.id}: ${res.status} ${JSON.stringify(j.error || j).slice(0, 200)}`); continue; }
    writeFileSync(f, ch.message.content || '');
    const u = j.usage || {}, cost = +(u.cost || 0); spent += cost;
    const usage = existsSync(uf) ? JSON.parse(readFileSync(uf, 'utf8')) : { model: MODEL, answers: {} };
    usage.answers[c.id] = { prompt: u.prompt_tokens, completion: u.completion_tokens, cost: +cost.toFixed(6) };
    writeFileSync(uf, JSON.stringify(usage, null, 1) + '\n');
    console.error(`${ver}/${c.id}: $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
  }
}

/** A line with spacing and the optional `s` after a plain number (`period=1.2s` is `period=1.2`) made uniform. */
export const sameLine = (l) => l.trim().replace(/\s+/g, ' ').replace(/(\d)s\b/g, '$1');

/** Lines other than the broken one unchanged, up to `sameLine` (the model may drop an `s` the system prompt leaves out). */
export function keepsScene(c, answer) {
  const a = answer.trimEnd().split('\n').map(sameLine), b = c.src.trimEnd().split('\n').map(sameLine);
  return a.length === b.length && a.every((l, i) => i === c.line || l === b[i]);
}

async function write() {
  const rows = { old: { n: 0, clean: 0, keeps: 0, both: 0, back: 0, cost: 0 }, new: { n: 0, clean: 0, keeps: 0, both: 0, back: 0, cost: 0 } }, kinds = new Map();
  const picked = await sample();
  for (const c of picked) for (const ver of ['old', 'new']) {
    const f = join('evals/fix', ver, `${c.id}.txt`);
    if (!existsSync(f)) continue;
    const text = readFileSync(f, 'utf8'), src = extractReel(text), s = await scoreAnswer(text), r = rows[ver];
    const keeps = keepsScene(c, src), back = keeps && sameLine(src.split('\n')[c.line] ?? '') === sameLine(c.orig.split('\n')[c.line]);
    r.n++; r.clean += s.clean; r.keeps += keeps; r.both += s.clean && keeps; r.back += back;
    r.cost += JSON.parse(readFileSync(join('evals/fix', ver, 'usage.json'), 'utf8')).answers[c.id]?.cost || 0;
    const k = kinds.get(c.kind) || kinds.set(c.kind, { n: 0, old: 0, new: 0 }).get(c.kind);
    if (ver === 'old') k.n++;
    k[ver] += s.clean && keeps;
  }
  const pct = (a, n) => `${a} (${n ? Math.round((100 * a) / n) : 0} %)`;
  const line = (v, r) => `| ${v} | ${r.n} | ${pct(r.clean, r.n)} | ${pct(r.keeps, r.n)} | ${pct(r.both, r.n)} | ${pct(r.back, r.n)} | $${r.cost.toFixed(3)} |`;
  const md = `# Do error examples help a fix? (phase 73)

Generated by \`node tools/fix-eval.mjs --write\` from the answers in evals/fix/. ${picked.length} broken scenes from tools/fuzz.mjs (${SCENES.join(', ')}; one error kind after another, fixed seed), only those whose message changed in phase 72. Each sent once to ${MODEL} (temperature 0, the system prompt, the scene and its error): with the message as of 0.72.0 (old, src from git ${OLD}) and as built (new, \`e.g. …\`).

- **clean**: the answer compiles with no warnings. **keeps the scene**: every line but the broken one is unchanged (spacing, and the \`s\` after a plain number, ignored: the model often writes \`period=1.2s\` as \`period=1.2\`, as the system prompt does). **original line**: the broken line is back as it was in the example (one of the right answers, not the only one).

| messages | scenes | clean | keeps the scene | clean and keeps | original line | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${line('old (0.72.0)', rows.old)}
${line('new (e.g. …)', rows.new)}

## Reading

- Both versions compile clean every time: a model fixes the broken line either way. The \`e.g.\` messages change *how*: ${rows.new.both - rows.old.both} more answers keep the rest of the scene, ${rows.new.back - rows.old.back} more put the original line back.
- ${picked.length} scenes is a small sample: a difference of ${rows.new.both - rows.old.both} is a lean, not proof. The misses that remain are answers that drop or rewrite other lines (a line deleted with the broken one, a \`move\` rewritten with \`from=\`), not wrong fixes.

## By error kind (clean and keeps the scene)

| kind (new message) | scenes | old | new |
| --- | ---: | ---: | ---: |
${[...kinds].sort((a, b) => b[1].n - a[1].n).map(([k, v]) => `| ${k.replace(/\|/g, '\\|').slice(0, 90)} | ${v.n} | ${v.old} | ${v.new} |`).join('\n')}
`;
  writeFileSync('bench/FIX.md', md);
  console.log(`old: ${rows.old.both}/${rows.old.n} · new: ${rows.new.both}/${rows.new.n} clean and keep the scene`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2), arg = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
  if (a.includes('--list')) for (const c of await sample()) console.log(`${c.id}\n  old: ${c.then}\n  new: ${c.now}`);
  else if (a.includes('--live')) await live(+arg('--max-usd', 0.3));
  else if (a.includes('--write')) await write();
  else console.log('usage: fix-eval.mjs --list | --live [--max-usd 0.3] | --write');
}
