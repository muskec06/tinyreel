#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The MCP server under bad input: one server over stdio (TINYREEL_OUT and its working folder in temp folders) gets a
// fixed set of bad requests: missing, null and wrongly typed arguments, 1 MB strings, control characters, path
// tricks in name/lang/file/image, malformed edits, odd numbers, unknown tools and methods, lines that are not JSON.
// Counted: requests with an id that got exactly one answer, tool errors (isError) vs JSON-RPC errors, calls over
// 5 s, server exits, and files created or changed outside TINYREEL_OUT and the .reel files the requests named.
//   node tools/mcp-fuzz.mjs [--write]      (--write: bench/MCP-FUZZ.md; exit 1 on a crash, a missing answer, a hang or a stray write)
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const SERVER = join(ROOT, 'bin/tinyreel-mcp.js');
const GOOD = 'reel 200x100 2s\nrect a 10,10 20x20 fill=#f00\nfade a 0s..1s\n';

/** The bad requests: [label, message] where message is an object (sent as JSON) or a raw string line. */
export function cases() {
  const big = 'x'.repeat(1 << 20), ctl = 'reel 200x100 2s\u0000\u0007\nrect a\u001b 1,1 2x2', odd = [null, 0, -1, 1e308, NaN, true, [], {}, [1, 2], 'NaN', '-5', big];
  const out = [];
  const call = (name, args, label) => out.push([`${name} ${label}`, { method: 'tools/call', params: { name, arguments: args } }]);
  for (const name of ['tinyreel_build', 'tinyreel_check', 'tinyreel_still', 'tinyreel_render', 'tinyreel_guide']) {
    call(name, undefined, 'no arguments');
    call(name, null, 'null arguments');
    call(name, 'reel 1x1 1s', 'string arguments');
    call(name, [GOOD], 'array arguments');
  }
  for (const [k, vs] of Object.entries({ reel: odd, name: odd, lang: odd, voice: odd, fix: odd, file: odd, edits: odd })) for (const [i, v] of vs.entries()) {
    call('tinyreel_build', { reel: GOOD, voice: 'none', [k]: v }, `${k}=${i}`);
    if (['reel', 'file', 'fix'].includes(k)) call('tinyreel_check', { reel: GOOD, [k]: v }, `${k}=${i}`);
  }
  for (const v of ['../x', '../../etc/passwd', '/etc/passwd', '..', '.', 'a/b', 'a\\b', '\u0000', 'con', '😀'.repeat(50)]) {
    call('tinyreel_build', { reel: GOOD, name: v, voice: 'none' }, `name ${JSON.stringify(v).slice(0, 20)}`);
    call('tinyreel_build', { reel: GOOD, lang: v, voice: 'none' }, `lang ${JSON.stringify(v).slice(0, 20)}`);
    call('tinyreel_still', { name: v, t: 1 }, `name ${JSON.stringify(v).slice(0, 20)}`);
    call('tinyreel_render', { name: v }, `name ${JSON.stringify(v).slice(0, 20)}`);
  }
  for (const f of ['../outside/victim.reel', '/etc/passwd', '.', 'missing.reel', 'card.txt', 'dir.reel', '', ' ', 'card.reel\u0000.txt', 'card.reel']) {
    call('tinyreel_build', { file: f, voice: 'none' }, `file ${JSON.stringify(f)}`);
    call('tinyreel_check', { file: f, fix: true }, `file ${JSON.stringify(f)} fix`);
    call('tinyreel_build', { file: f, edits: [{ old: '#f00', new: '#0af' }], voice: 'none' }, `file ${JSON.stringify(f)} edits`);
  }
  call('tinyreel_build', { name: 'e', reel: GOOD, voice: 'none' }, 'a scene to edit');
  for (const [i, e] of [null, 'x', 5, {}, [], [null], [5], ['a'], [{}], [{ old: null, new: null }], [{ old: 5, new: 6 }], [{ old: big, new: '' }], [{ old: '#f00' }], [{ new: 'x' }], [{ old: '#f00', new: big }], Array(1000).fill({ old: 'zz', new: 'y' })].entries()) call('tinyreel_build', { name: 'e', edits: e, voice: 'none' }, `edits ${i}`);
  for (const t of odd) call('tinyreel_still', { name: 'e', t }, `t=${JSON.stringify(t)?.slice(0, 12)}`);
  for (const fps of odd) call('tinyreel_render', { name: 'nope', fps }, `fps=${JSON.stringify(fps)?.slice(0, 12)}`);
  call('tinyreel_build', { reel: ctl, voice: 'none' }, 'control characters');
  call('tinyreel_build', { reel: 'reel 200x100 2s\nimage p 0,0 10x10 "../../../etc/passwd"', voice: 'none' }, 'image path escape');
  call('tinyreel_build', { reel: 'reel 200x100 2s\nclip c 0s "/etc/passwd"', voice: 'none' }, 'clip path escape');
  call('tinyreel_build', { reel: 'reel 200x100 2s\nshot s 0,0 10x10 "../x.svg"', voice: 'none' }, 'shot path escape');
  call('nope', {}, 'unknown tool');
  call(null, {}, 'null tool name');
  out.push(['unknown method', { method: 'nope/nope' }]);
  out.push(['no params', { method: 'tools/call' }]);
  out.push(['null params', { method: 'tools/call', params: null }]);
  out.push(['prompts/get unknown', { method: 'prompts/get', params: { name: 'x' } }]);
  out.push(['prompts/get null params', { method: 'prompts/get', params: null }]);
  out.push(['not JSON', 'this is not json']);
  out.push(['JSON null', 'null']);
  out.push(['JSON number', '5']);
  out.push(['JSON array', '[1,2]']);
  out.push(['id but no method', { }]);
  return out;
}

/** Every file under a folder with its content hash (missing folder: none). */
function snapshot(dir, base = dir, m = new Map()) {
  let names = [];
  try { names = readdirSync(dir); } catch { return m; }
  for (const n of names) {
    const p = join(dir, n), s = statSync(p);
    if (s.isDirectory()) snapshot(p, base, m); else m.set(p, createHash('sha1').update(readFileSync(p)).digest('hex'));
  }
  return m;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-fuzz-')), work = join(root, 'work'), out = join(root, 'out'), outside = join(root, 'outside');
  for (const d of [work, out, outside, join(work, 'dir.reel')]) mkdirSync(d, { recursive: true });
  writeFileSync(join(work, 'card.reel'), GOOD); writeFileSync(join(work, 'card.txt'), GOOD); writeFileSync(join(outside, 'victim.reel'), GOOD); writeFileSync(join(outside, 'keep.txt'), 'keep');
  const named = new Set([join(work, 'card.reel'), join(outside, 'victim.reel')]);
  const before = new Map([...snapshot(root), ...snapshot(join(ROOT, 'examples'))]);
  const list = cases(), stats = { sent: 0, answered: 0, results: 0, toolErrors: 0, rpcErrors: 0, slow: [], exits: 0, missing: [], doubled: 0 };
  let server, buf = '', got = new Map(), waiting = null;
  const start = () => {
    server = spawn(process.execPath, [SERVER], { cwd: work, env: { ...process.env, TINYREEL_OUT: out, TINYREEL_VOICES: join(root, 'novoices') }, stdio: ['pipe', 'pipe', 'ignore'] });
    buf = '';
    server.stdout.on('data', (d) => {
      buf += d;
      for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) {
        let m; try { m = JSON.parse(buf.slice(0, i)); } catch { continue; }
        if (m.id == null) continue;
        got.set(m.id, (got.get(m.id) || 0) + 1);
        if (got.get(m.id) > 1) stats.doubled++;
        if (m.error) stats.rpcErrors++; else { stats.results++; if (m.result?.isError) stats.toolErrors++; }
        if (waiting && waiting.id === m.id) waiting.done();
      }
    });
    server.on('exit', () => { stats.exits++; server = null; if (waiting) waiting.done(); });
  };
  start();
  let id = 0;
  for (const [label, msg] of list) {
    if (!server) start();
    const raw = typeof msg === 'string', myId = raw ? null : ++id;
    const line = raw ? msg : JSON.stringify({ jsonrpc: '2.0', id: myId, ...msg });
    stats.sent++;
    const t0 = Date.now();
    await new Promise((done) => {
      const timer = setTimeout(() => { waiting = null; done(); }, raw ? 300 : 5000);
      waiting = raw ? null : { id: myId, done: () => { clearTimeout(timer); waiting = null; done(); } };
      server.stdin.write(line + '\n');
    });
    if (raw) continue;
    const ms = Date.now() - t0;
    if (!got.has(myId)) stats.missing.push(label);
    else stats.answered++;
    if (ms > 5000) stats.slow.push(`${label} (${ms} ms)`);
  }
  // after everything, the server still answers
  const alive = await new Promise((done) => { if (!server) return done(false); const myId = ++id; const timer = setTimeout(() => done(false), 5000); waiting = { id: myId, done: () => { clearTimeout(timer); done(got.has(myId)); } }; server.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: myId, method: 'ping' }) + '\n'); });
  server?.kill();
  const after = new Map([...snapshot(root), ...snapshot(join(ROOT, 'examples'))]);
  const stray = [...after].filter(([p, h]) => before.get(p) !== h && !p.startsWith(out + '/') && !named.has(p)).map(([p]) => p.replace(root, '<tmp>'));
  const withId = list.filter(([, m]) => typeof m !== 'string').length;
  const lines = [
    `requests: ${list.length} (${withId} with an id); answered: ${stats.answered} of ${withId}; doubled answers: ${stats.doubled}`,
    `results: ${stats.results} (tool errors: ${stats.toolErrors}); JSON-RPC errors: ${stats.rpcErrors}`,
    `over 5 s: ${stats.slow.length}; server exits: ${stats.exits}; still answers a ping at the end: ${alive ? 'yes' : 'no'}`,
    `files changed outside TINYREEL_OUT and the named .reel files: ${stray.length}`,
  ];
  console.log(lines.join('\n'));
  for (const m of stats.missing) console.log(`no answer: ${m}`);
  for (const s of stats.slow) console.log(`slow: ${s}`);
  for (const s of stray) console.log(`stray write: ${s}`);
  const bad = stats.missing.length + stats.slow.length + stats.exits + stray.length + stats.doubled + (alive ? 0 : 1);
  if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'bench/MCP-FUZZ.md'), `# The MCP server under bad input

Generated by \`node tools/mcp-fuzz.mjs --write\`: one server over stdio, TINYREEL_OUT and its working folder in temp folders, a fixed list of bad requests (missing, null and wrongly typed arguments, 1 MB strings, control characters, path tricks in name, lang, file and image paths, malformed edits, odd numbers, unknown tools and methods, lines that are not JSON). A request with an id must get exactly one answer within 5 s; the server must not exit; no file may change outside TINYREEL_OUT and the .reel files the requests named.

${lines.map((l) => `- ${l}`).join('\n')}
${bad ? `\nProblems:\n${[...stats.missing.map((m) => `- no answer: ${m}`), ...stats.slow.map((s) => `- slow: ${s}`), ...stray.map((s) => `- stray write: ${s}`)].join('\n')}\n` : ''}`);
  rmSync(root, { recursive: true, force: true });
  process.exit(bad ? 1 : 0);
}
