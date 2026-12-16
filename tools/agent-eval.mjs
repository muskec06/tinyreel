#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Agent loop eval: models drive the tinyreel MCP server (OpenRouter tool calling), with and without tinyreel_still.
// Records turns, cost, builds, frames looked at and warnings left in the last build; writes bench/AGENT.md.
//   NODE_USE_ENV_PROXY=1 node tools/agent-eval.mjs [--max-usd 1] [--models a/b,c/d] [--briefs bars,timeline]
//   node tools/agent-eval.mjs --write        (table from saved runs in evals/agent/)
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { loadBriefs } from './eval.mjs';

const a = process.argv.slice(2), opt = (f, d) => (a.includes(f) ? a[a.indexOf(f) + 1] : d);
const MODELS = opt('--models', 'anthropic/claude-haiku-5.5,openai/gpt-6.2-sol,google/gemini-3.8-flash').split(',');
const BRIEFS = opt('--briefs', 'bars,timeline,request').split(','), MAX = +opt('--max-usd', 1), DIR = 'evals/agent';

/** One agent run: returns { turns, cost, builds, stills, warnings, built, error }. */
async function run(model, brief, withStill) {
  const out = join(tmpdir(), `tinyreel-agent-${process.pid}-${Date.now()}`);
  const server = spawn(process.execPath, ['bin/tinyreel-mcp.js'], { env: { ...process.env, TINYREEL_OUT: out }, stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '', nid = 1;
  const waiters = {};
  server.stdout.on('data', (d) => { buf += d; for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) { const m = JSON.parse(buf.slice(0, i)); waiters[m.id]?.(m); } });
  const rpc = (method, params) => new Promise((r) => { const id = nid++; waiters[id] = r; server.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
  await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'agent-eval', version: '0' } });
  const { result: { tools } } = await rpc('tools/list', {});
  const allowed = tools.filter((t) => t.name !== 'tinyreel_render' && (withStill || t.name !== 'tinyreel_still'));
  const otools = allowed.map((t) => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.inputSchema } }));
  const ask = `${brief.brief} Use the tinyreel tools; name it "${brief.id}". Fix any warnings${withStill ? ', then look at two frames with tinyreel_still and fix what looks wrong' : ''}.`;
  const messages = [{ role: 'user', content: ask }], r = { turns: 0, cost: 0, builds: 0, stills: 0, warnings: null, built: false, error: null };
  try {
    for (let turn = 0; turn < 12; turn++) {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'proxy-injected'}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages, tools: otools, max_tokens: 8000, temperature: 0, usage: { include: true } }) });
      const j = await res.json();
      if (!j.choices) throw new Error(JSON.stringify(j.error || j).slice(0, 200));
      const msg = j.choices[0].message;
      r.turns++; r.cost += j.usage?.cost || 0;
      messages.push(msg);
      if (!msg.tool_calls?.length) break;
      for (const c of msg.tool_calls) {
        let args = {};
        try { args = JSON.parse(c.function.arguments || '{}') || {}; } catch { /* the tool reports the missing field */ }
        const reply = await rpc('tools/call', { name: c.function.name, arguments: args }), res2 = reply.result ?? { isError: true, content: [{ type: 'text', text: reply.error?.message ?? 'error' }] };
        const img = res2.content.find((x) => x.type === 'image'), txt = res2.content.filter((x) => x.type === 'text').map((x) => x.text).join('\n');
        if (c.function.name === 'tinyreel_build') {
          r.builds++;
          if (!res2.isError) { r.built = true; const w = /\nwarnings:\n([\s\S]*?)(\nnotes|$)/.exec(txt); r.warnings = w ? w[1].split('\n').filter((l) => /^line \d+/.test(l) && !/no voice engine/.test(l)).length : 0; }
        }
        if (c.function.name === 'tinyreel_still' && img) r.stills++;
        messages.push({ role: 'tool', tool_call_id: c.id, content: txt + (img ? '\n(the frame follows as an image)' : '') });
        if (img) messages.push({ role: 'user', content: [{ type: 'image_url', image_url: { url: `data:${img.mimeType};base64,${img.data}` } }] });
      }
    }
  } catch (e) { r.error = String(e.message); }
  server.kill();
  rmSync(out, { recursive: true, force: true });
  r.cost = +r.cost.toFixed(5);
  return r;
}

const slug = (m) => m.replace(/\//g, '--');
if (!a.includes('--write')) {
  const briefs = loadBriefs().filter((b) => BRIEFS.includes(b.id));
  mkdirSync(DIR, { recursive: true });
  let spent = 0;
  for (const model of MODELS) for (const b of briefs) for (const still of [false, true]) {
    const f = join(DIR, `${slug(model)}.${b.id}.${still ? 'still' : 'plain'}.json`);
    if (existsSync(f)) continue;
    if (spent >= MAX) { console.error(`spend limit $${MAX} reached`); break; }
    const r = await run(model, b, still);
    spent += r.cost;
    writeFileSync(f, JSON.stringify({ model, brief: b.id, still, ...r }, null, 1) + '\n');
    console.error(`${model} ${b.id} ${still ? 'still' : 'plain'}: ${r.turns} turns, ${r.builds} builds, ${r.stills} stills, warnings ${r.warnings}, $${r.cost.toFixed(4)}${r.error ? ` ERROR ${r.error}` : ''} (total $${spent.toFixed(3)})`);
  }
}

// table from saved runs
const runs = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(join(DIR, f), 'utf8'))) : [];
const rows = ['| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) |', '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |'];
for (const model of [...new Set(runs.map((r) => r.model))].sort()) for (const still of [false, true]) {
  const g = runs.filter((r) => r.model === model && r.still === still), n = g.length, mean = (k) => (n ? g.reduce((s, r) => s + (r[k] ?? 0), 0) / n : 0);
  if (n) rows.push(`| ${model} | ${still ? 'with still' : 'build only'} | ${n} | ${g.filter((r) => r.built).length} | ${mean('warnings').toFixed(2)} | ${mean('turns').toFixed(1)} | ${g.reduce((s, r) => s + r.stills, 0)} | $${mean('cost').toFixed(4)} |`);
}
const md = rows.join('\n');
console.log(md);
if (a.includes('--write') || !a.includes('--no-write')) writeFileSync('bench/AGENT.md', `# Agent loop eval\n\nModels drive the tinyreel MCP server through OpenRouter tool calling (temperature 0, up to 12 turns), once with build/check/guide only and once also with \`tinyreel_still\`, which returns a frame as an image. Briefs: ${BRIEFS.join(', ')} from evals/prompts.jsonl. "Warnings left" counts warnings in the last successful build. Runs in evals/agent/. Regenerate: \`node tools/agent-eval.mjs --write\`.\n\n${md}\n${existsSync('evals/AGENT-NOTES.md') ? `\n${readFileSync('evals/AGENT-NOTES.md', 'utf8')}` : ''}`);
