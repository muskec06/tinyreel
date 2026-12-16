#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// A model drives the tinyreel MCP server: tool calling through OpenRouter, the server over stdio.
//   NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs <out-dir> [openrouter-model] ["brief"]   (key: OPENROUTER_API_KEY)
import { spawn } from 'node:child_process';
const server = spawn(process.execPath, [new URL('../bin/tinyreel-mcp.js', import.meta.url).pathname], { env: { ...process.env, TINYREEL_OUT: process.argv[2] }, stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '', waiters = {}, nid = 1;
server.stdout.on('data', (d) => { buf += d; for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) { const m = JSON.parse(buf.slice(0, i)); waiters[m.id]?.(m); } });
const rpc = (method, params) => new Promise((r) => { const id = nid++; waiters[id] = r; server.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'e2e', version: '0' } });
server.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
const { result: { tools } } = await rpc('tools/list', {});
const otools = tools.map((t) => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.inputSchema } }));
const messages = [{ role: 'user', content: process.argv[4] || 'Make a 6-second narrated video that explains what a CPU cache is. Use the tinyreel tools; name it "cache". Fix any warnings, then look at two frames with tinyreel_still and fix what looks wrong.' }];
for (let turn = 0; turn < 12; turn++) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'proxy-injected'}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: process.argv[3] || 'anthropic/claude-haiku-5.5', messages, tools: otools, max_tokens: 6000, usage: { include: true } }) });
  const j = await res.json(), msg = j.choices[0].message;
  messages.push(msg);
  console.log(`turn ${turn}: ${msg.tool_calls?.map((c) => c.function.name).join(', ') || 'text'}  $${(j.usage?.cost || 0).toFixed(4)}`);
  if (!msg.tool_calls?.length) { console.log(msg.content); break; }
  for (const c of msg.tool_calls) {
    const r = await rpc('tools/call', { name: c.function.name, arguments: JSON.parse(c.function.arguments || '{}') });
    const img = r.result.content.find((x) => x.type === 'image'), out = r.result.content.filter((x) => x.type === 'text').map((x) => x.text).join('\n');
    if (c.function.name !== 'tinyreel_guide') console.log('  ->', out.split('\n').slice(0, 4).join(' | '));
    messages.push({ role: 'tool', tool_call_id: c.id, content: out + (img ? '\n(the frame follows as an image)' : '') });
    // chat-completions tool results are text only, so a frame goes in as a user image
    if (img) messages.push({ role: 'user', content: [{ type: 'image_url', image_url: { url: `data:${img.mimeType};base64,${img.data}` } }] });
  }
}
server.kill();
