#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// tinyreel as an MCP server (stdio, newline-delimited JSON-RPC 2.0, no SDK).
//   tools:   tinyreel_build (scene text -> SVG file), tinyreel_check, tinyreel_guide (the language guide)
//   prompts: tinyreel (the language guide as a system prompt)
// Files are written under TINYREEL_OUT (default: ./tinyreel-out). Voice: Piper or espeak-ng when present.
import { readFileSync, writeFileSync, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { join, resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { compile, voiceCache, parse } from '../src/index.js';
import { selectVoice, readWav } from '../src/node.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
const GUIDE = () => readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8');
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', webp: 'image/webp', gif: 'image/gif' };

const TOOLS = [
  {
    name: 'tinyreel_build',
    description: 'Compile a tinyreel scene (.reel text) into one self-contained SVG video with animation, subtitles and voice. Returns the file path, size and warnings; fix warnings and build again. Call tinyreel_guide first if you do not know the language.',
    inputSchema: {
      type: 'object',
      properties: {
        reel: { type: 'string', description: 'The scene, starting with a "reel WxH duration" line.' },
        name: { type: 'string', description: 'File name without extension (default "scene"). Rebuilding the same name reuses voice lines that did not change.' },
        lang: { type: 'string', description: 'Build one translation from langs= (e.g. "tr").' },
        voice: { type: 'string', enum: ['auto', 'piper', 'espeak', 'none'], description: 'Voice engine (default auto).' },
      },
      required: ['reel'],
    },
  },
  {
    name: 'tinyreel_check',
    description: 'Parse and validate a tinyreel scene without writing a file. Returns "ok" with counts, or the first error with its line number, plus warnings.',
    inputSchema: { type: 'object', properties: { reel: { type: 'string' } }, required: ['reel'] },
  },
  {
    name: 'tinyreel_guide',
    description: 'The tinyreel language guide (about 1,300 tokens): shapes, motions, sound, style and an example.',
    inputSchema: { type: 'object', properties: {} },
  },
];

const text = (t, isError = false) => ({ content: [{ type: 'text', text: t }], ...(isError ? { isError: true } : {}) });
const safeName = (s) => (String(s || 'scene').replace(/[^\w.-]+/g, '-').replace(/^[.-]+/, '') || 'scene').slice(0, 80);

export async function callTool(name, args = {}, env = process.env) {
  const outDir = resolve(env.TINYREEL_OUT || 'tinyreel-out');
  const image = async (f) => {
    const p = resolve(outDir, f);
    if (!p.startsWith(outDir + sep)) throw new Error(`image "${f}" must be inside ${outDir}`);
    return `data:${MIME[p.split('.').pop().toLowerCase()] || 'application/octet-stream'};base64,${readFileSync(p).toString('base64')}`;
  };
  const clip = async (f) => {
    const p = resolve(outDir, f);
    if (!p.startsWith(outDir + sep)) throw new Error(`clip "${f}" must be inside ${outDir}`);
    return readWav(readFileSync(p));
  };
  if (name === 'tinyreel_guide') return text(GUIDE());
  if (typeof args.reel !== 'string' || !args.reel.trim()) return text('missing "reel": the scene text', true);
  if (name === 'tinyreel_check') {
    try {
      const a = parse(args.reel);
      const r = await compile(args.reel, { voice: null, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' });
      const w = r.warnings.filter((x) => !/no voice engine/.test(x));
      return text(`ok (${a.objects.length} objects, ${a.motions.length} motions, ${a.sounds.length} sounds)${w.length ? `\nwarnings:\n${w.join('\n')}` : ''}`);
    } catch (e) { return text(String(e.message), true); }
  }
  if (name === 'tinyreel_build') {
    const want = args.voice && args.voice !== 'auto' ? args.voice : undefined;
    const v = selectVoice(want, { env });
    const file = join(outDir, `${safeName(args.name)}${args.lang ? `.${safeName(args.lang)}` : ''}.svg`);
    try {
      const old = existsSync(file) ? readFileSync(file, 'utf8') : null;
      const r = await compile(args.reel, {
        lang: args.lang || undefined, voice: v.voice, defaultVoice: v.defaultVoice, voiceFor: v.voiceFor,
        clip, image, shot: async (f) => { const p = resolve(outDir, f); if (!p.startsWith(outDir + sep)) throw new Error(`shot "${f}" must be inside ${outDir}`); return readFileSync(p, 'utf8'); }, reuse: old ? voiceCache(old) : null,
      });
      mkdirSync(outDir, { recursive: true });
      writeFileSync(file, r.svg);
      const s = r.stats, kb = (n) => `${(n / 1024).toFixed(1)} KB`;
      return text([
        `wrote ${file}`,
        `${kb(s.bytes)}: picture ${kb(s.visualBytes)}, sound ${kb(s.audioBytes)} in ${s.tracks} tracks, player ${kb(s.runtimeBytes)}; ${s.duration} s; voice ${v.name}`,
        'Open it in a browser and click to play.',
        ...(r.warnings.length ? ['warnings:', ...r.warnings] : []),
      ].join('\n'));
    } catch (e) { return text(String(e.message), true); }
  }
  return text(`unknown tool "${name}"`, true);
}

export async function handle(msg, env = process.env) {
  const { id, method, params = {} } = msg;
  const ok = (result) => ({ jsonrpc: '2.0', id, result });
  switch (method) {
    case 'initialize':
      return ok({
        protocolVersion: params.protocolVersion || '2025-06-18',
        capabilities: { tools: {}, prompts: {} },
        serverInfo: { name: 'tinyreel', version: VERSION },
        instructions: 'Write a .reel scene (call tinyreel_guide for the language), then tinyreel_build. Fix warnings and rebuild with the same name.',
      });
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: TOOLS });
    case 'tools/call': return ok(await callTool(params.name, params.arguments, env));
    case 'prompts/list': return ok({ prompts: [{ name: 'tinyreel', description: 'The tinyreel language guide as a system prompt' }] });
    case 'prompts/get':
      if (params.name !== 'tinyreel') return { jsonrpc: '2.0', id, error: { code: -32602, message: `unknown prompt "${params.name}"` } };
      return ok({ description: 'tinyreel language guide', messages: [{ role: 'user', content: { type: 'text', text: GUIDE() } }] });
    default:
      if (id === undefined) return null; // notifications (e.g. notifications/initialized) get no answer
      return { jsonrpc: '2.0', id, error: { code: -32601, message: `method not found: ${method}` } };
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const rl = createInterface({ input: process.stdin });
  let queue = Promise.resolve();
  rl.on('line', (line) => {
    if (!line.trim()) return;
    queue = queue.then(async () => {
      let msg;
      try { msg = JSON.parse(line); } catch { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'parse error' } }) + '\n'); return; }
      const out = await handle(msg).catch((e) => ({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: String(e.message) } }));
      if (out) process.stdout.write(JSON.stringify(out) + '\n');
    });
  });
}
