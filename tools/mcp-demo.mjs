#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// A model drives the tinyreel MCP server: tool calling through OpenRouter, the server over stdio.
//   NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs <out-dir> [openrouter-model] ["brief"]   (key: OPENROUTER_API_KEY)
// Phase 92: a demo of making and then changing a scene, recorded and written up.
//   … [--edit "change request"] [--save evals/demo/<name>.json] [--max-usd 0.1]
//       after the brief is done, the same conversation gets the change request; --save keeps the whole run
//   node tools/mcp-demo.mjs --from evals/demo/<name>.json --write docs/AGENT-DEMO.md     (the page, no model call)
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { shareLink } from './share.mjs';
import { applyEdits } from '../bin/tinyreel-mcp.js';

const argv = process.argv.slice(2), opt = (f) => { const i = argv.indexOf(f); return i < 0 ? null : argv.splice(i, 2)[1]; };
const edit = opt('--edit'), save = opt('--save'), from = opt('--from'), write = opt('--write'), maxUsd = +(opt('--max-usd') ?? 0.1);

/** The scene after each build of the run, following `reel` and `edits` as the server does. */
export function scenes(run) {
  let scene = null;
  const out = [];
  for (const t of run.turns) for (const c of t.calls) {
    if (c.name !== 'tinyreel_build' || c.error) continue;
    if (c.args.reel != null) scene = c.args.reel;
    else if (c.args.edits != null && scene != null) scene = applyEdits(scene, c.args.edits).src ?? scene;
    out.push({ phase: t.phase, scene });
  }
  return out;
}

/** A call's arguments for the page: a scene as its line count and a playground link, edits in full. */
export function shortArgs(args) {
  return Object.entries(args).map(([k, v]) => {
    if (k === 'reel') return `reel: ${String(v).trimEnd().split('\n').length} lines ([open](${shareLink(String(v))}))`;
    if (k === 'edits') return `edits: ${(Array.isArray(v) ? v : []).map((e) => `\`${JSON.stringify(e.old)}\` → \`${JSON.stringify(e.new)}\``).join(', ')}`;
    return `${k}: ${JSON.stringify(v)}`;
  }).join('; ') || '–';
}

/** docs/AGENT-DEMO.md from a saved run. */
export function page(run) {
  const builds = scenes(run), before = builds.filter((b) => b.phase === 'make').at(-1)?.scene, after = builds.filter((b) => b.phase === 'change').at(-1)?.scene;
  const sum = (ph, k) => run.turns.filter((t) => t.phase === ph).reduce((s, t) => s + (t[k] || 0), 0);
  const row = (t, i) => (t.calls.length ? t.calls : [{ name: 'answer', args: {}, reply: (t.text || '').replace(/\s+/g, ' ').slice(0, 120) }]).map((c) => `| ${i + 1} | ${t.phase} | \`${c.name}\` | ${c.name === 'answer' ? '' : shortArgs(c.args).replace(/\|/g, '\\|')} | ${String(c.reply || '').split('\n')[0].replace(/\|/g, '\\|').slice(0, 110)} |`).join('\n');
  return `# An agent makes a video, then changes it

<!-- written by: node tools/mcp-demo.mjs --from ${run.file} --write docs/AGENT-DEMO.md -->

A recorded run, not picked from several: ${run.model} drives the tinyreel MCP server (\`bin/tinyreel-mcp.js\`) through OpenRouter tool calling, temperature 0, on ${run.date}. It gets one request, and when it is done, a change in the same conversation. Every tool call is below; a whole scene is shown as its line count with a link that opens it in the playground.

1. **Make:** ${run.brief}
2. **Change:** ${run.edit}

| turn | step | tool | arguments | reply (first line) |
| ---: | --- | --- | --- | --- |
${run.turns.map(row).join('\n')}

| | turns | output tokens | cost |
| --- | ---: | ---: | ---: |
| make | ${run.turns.filter((t) => t.phase === 'make').length} | ${sum('make', 'out').toLocaleString('en')} | $${sum('make', 'cost').toFixed(4)} |
| change | ${run.turns.filter((t) => t.phase === 'change').length} | ${sum('change', 'out').toLocaleString('en')} | $${sum('change', 'cost').toFixed(4)} |

${before ? `The scene before the change: [open in the playground](${shareLink(before)}) (${before.trimEnd().split('\n').length} lines).` : ''}${after ? ` After: [open in the playground](${shareLink(after)}).` : ''}
${run.turns.some((t) => t.phase === 'change' && t.calls.some((c) => c.name === 'tinyreel_build' && c.args.edits)) ? 'The change went out as `edits` ({old, new} pairs) in one build call, not as the whole scene again.' : 'In this run the change was sent as the whole scene again, not as `edits`.'}

Run it yourself: \`NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs out ${run.model} "<brief>" --edit "<change>" --save evals/demo/run.json\`, then \`--from evals/demo/run.json --write docs/AGENT-DEMO.md\`.
`;
}

if (from) {
  const run = { ...JSON.parse(readFileSync(from, 'utf8')), file: from };
  if (write) { writeFileSync(write, page(run)); console.log(`wrote ${write}`); } else console.log(page(run));
} else if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const server = spawn(process.execPath, [new URL('../bin/tinyreel-mcp.js', import.meta.url).pathname], { env: { ...process.env, TINYREEL_OUT: argv[0] }, stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '', nid = 1;
  const waiters = {};
  server.stdout.on('data', (d) => { buf += d; for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) { const m = JSON.parse(buf.slice(0, i)); waiters[m.id]?.(m); } });
  const rpc = (method, params) => new Promise((r) => { const id = nid++; waiters[id] = r; server.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
  await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'e2e', version: '0' } });
  server.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
  const { result: { tools } } = await rpc('tools/list', {});
  const otools = tools.map((t) => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.inputSchema } }));
  const model = argv[1] || 'anthropic/claude-haiku-5.5';
  const brief = argv[2] || 'Make a 6-second narrated video that explains what a CPU cache is. Use the tinyreel tools; name it "cache". Fix any warnings, then look at two frames with tinyreel_still and fix what looks wrong.';
  const run = { model, date: new Date().toISOString().slice(0, 10), brief, edit, turns: [] };
  const messages = [{ role: 'user', content: brief }];
  let spent = 0;
  for (const phase of edit ? ['make', 'change'] : ['make']) {
    if (phase === 'change') messages.push({ role: 'user', content: edit });
    for (let turn = 0; turn < 12 && spent < maxUsd; turn++) {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'proxy-injected'}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages, tools: otools, max_tokens: 6000, temperature: 0, usage: { include: true } }) });
      const j = await res.json(), msg = j.choices[0].message, cost = j.usage?.cost || 0;
      spent += cost;
      messages.push(msg);
      const t = { phase, out: j.usage?.completion_tokens || 0, cost, text: msg.content || '', calls: [] };
      run.turns.push(t);
      console.log(`${phase} turn ${turn}: ${msg.tool_calls?.map((c) => c.function.name).join(', ') || 'text'}  $${cost.toFixed(4)}`);
      if (!msg.tool_calls?.length) { console.log(msg.content); break; }
      for (const c of msg.tool_calls) {
        const args = JSON.parse(c.function.arguments || '{}') || {};
        const r = await rpc('tools/call', { name: c.function.name, arguments: args });
        const img = r.result.content.find((x) => x.type === 'image'), out = r.result.content.filter((x) => x.type === 'text').map((x) => x.text).join('\n');
        t.calls.push({ name: c.function.name, args, reply: c.function.name === 'tinyreel_guide' ? '(the language guide)' : out, error: !!r.result.isError });
        if (c.function.name !== 'tinyreel_guide') console.log('  ->', out.split('\n').slice(0, 4).join(' | '));
        messages.push({ role: 'tool', tool_call_id: c.id, content: out + (img ? '\n(the frame follows as an image)' : '') });
        // chat-completions tool results are text only, so a frame goes in as a user image
        if (img) messages.push({ role: 'user', content: [{ type: 'image_url', image_url: { url: `data:${img.mimeType};base64,${img.data}` } }] });
      }
    }
  }
  server.kill();
  console.log(`spent $${spent.toFixed(4)}`);
  // the run as saved names the output folder as the server's default, not this machine's path
  if (save) { mkdirSync(dirname(save), { recursive: true }); writeFileSync(save, JSON.stringify(run, null, 1).split(resolve(argv[0])).join('tinyreel-out') + '\n'); console.log(`saved ${save}`); }
}
