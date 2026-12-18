#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Agent loop eval: models drive the tinyreel MCP server (OpenRouter tool calling), with and without tinyreel_still.
// Records turns, cost, builds, frames looked at and warnings left in the last build; writes bench/AGENT.md.
//   NODE_USE_ENV_PROXY=1 node tools/agent-eval.mjs [--max-usd 1] [--models a/b,c/d] [--briefs bars,timeline] [--dir evals/agent] [--plain]
// --plain: build-only runs (no tinyreel_still). Each run records the voice overlaps (`overlaps`) and covered texts
// (`covers`) of every build, and every built scene with what it holds (`reels`, `holds`).
// Runs keep the last scene that built (`reel`), so tools/agent-judge.mjs can score it.
// --files (phase 88): the agent also gets write_file and edit_file on a fresh folder (the server's working directory)
// and is asked to keep the scene in a .reel and build it by path; runs record output tokens, rebuilds by path and by
// `reel`, and `sent`, the tokens of scene text the model wrote in tool arguments (scene, edits).
// --edits (phase 89): build only; the agent is told to change a built scene with tinyreel_build {edits, name}.
//   node tools/agent-eval.mjs --write        (table from saved runs in evals/agent/)
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { loadBriefs } from './eval.mjs';
import { parse } from '../src/index.js';
import { applyEdits } from '../bin/tinyreel-mcp.js';

/** What a built scene holds: shapes, voices and characters of on-screen text. */
export function holds(reel) {
  try {
    const a = parse(reel);
    return { shapes: a.objects.length, voices: a.sounds.filter((s) => s.kind === 'say').length, chars: a.objects.filter((o) => o.kind === 'text' || o.kind === 'code').reduce((n, o) => n + String(o.args[1] ?? '').length, 0) };
  } catch { return null; }
}

const a = process.argv.slice(2), opt = (f, d) => (a.includes(f) ? a[a.indexOf(f) + 1] : d);
const MODELS = opt('--models', 'anthropic/claude-haiku-5.5,openai/gpt-6.2-sol,google/gemini-3.8-flash').split(',');
const FILES = a.includes('--files'), EDITS = a.includes('--edits');
const BRIEFS = opt('--briefs', 'bars,timeline,request').split(','), MAX = +opt('--max-usd', 1), DIR = opt('--dir', 'evals/agent');

const FILE_TOOLS = [
  { type: 'function', function: { name: 'write_file', description: 'Write a text file (created or replaced) in your working folder.', parameters: { type: 'object', properties: { path: { type: 'string' }, text: { type: 'string' } }, required: ['path', 'text'] } } },
  { type: 'function', function: { name: 'edit_file', description: 'Replace one exact piece of text in a file of your working folder; old must occur exactly once (add a nearby line to make it unique).', parameters: { type: 'object', properties: { path: { type: 'string' }, old: { type: 'string' }, new: { type: 'string' } }, required: ['path', 'old', 'new'] } } },
];
const inside = (work, f) => { const p = resolve(work, String(f ?? '')); if (!p.startsWith(work + sep)) throw new Error(`"${f}" is outside the working folder`); return p; };
const readSafe = (work, f) => { try { return readFileSync(inside(work, f), 'utf8'); } catch { return ''; } };
/** write_file and edit_file on the run's working folder; returns the tool's reply text. */
export function fileTool(work, name, args) {
  try {
    const p = inside(work, args.path);
    if (name === 'write_file') { writeFileSync(p, String(args.text ?? '')); return `wrote ${args.path}`; }
    const s = readFileSync(p, 'utf8'), old = String(args.old ?? ''), n = old ? s.split(old).length - 1 : 0;
    if (n !== 1) return `error: old occurs ${n} times in ${args.path}; it must occur exactly once`;
    writeFileSync(p, s.replace(old, () => String(args.new ?? '')));
    return `edited ${args.path}`;
  } catch (e) { return `error: ${e.code === 'ENOENT' ? `no file ${args.path}` : e.message}`; }
}
async function tokens() {
  try { const { getEncoding } = await import('js-tiktoken'), e = getEncoding('o200k_base'); return (s) => e.encode(s).length; } catch { return (s) => Math.ceil(s.length / 4); }
}

/** One agent run: returns { turns, cost, builds, stills, warnings, built, error }. */
async function run(model, brief, withStill) {
  const out = join(tmpdir(), `tinyreel-agent-${process.pid}-${Date.now()}`), work = mkdtempSync(join(tmpdir(), 'tinyreel-agent-work-'));
  const server = spawn(process.execPath, [resolve('bin/tinyreel-mcp.js')], { cwd: work, env: { ...process.env, TINYREEL_OUT: out }, stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '', nid = 1;
  const waiters = {};
  server.stdout.on('data', (d) => { buf += d; for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) { const m = JSON.parse(buf.slice(0, i)); waiters[m.id]?.(m); } });
  const rpc = (method, params) => new Promise((r) => { const id = nid++; waiters[id] = r; server.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
  await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'agent-eval', version: '0' } });
  const { result: { tools } } = await rpc('tools/list', {});
  const allowed = tools.filter((t) => t.name !== 'tinyreel_render' && (withStill || t.name !== 'tinyreel_still'));
  const otools = allowed.map((t) => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.inputSchema } }));
  if (FILES) otools.push(...FILE_TOOLS);
  const ask = `${brief.brief} Use the tinyreel tools; name it "${brief.id}". Fix any warnings${withStill ? ', then look at two frames with tinyreel_still and fix what looks wrong' : ''}.${FILES ? ` Keep the scene in ${brief.id}.reel: write it with write_file, change it with edit_file, and build it with tinyreel_build {file: "${brief.id}.reel"}.` : ''}${EDITS ? ' To change the scene after the first build, call tinyreel_build with the same name and edits ([{old, new}]) instead of the whole scene.' : ''}`;
  const messages = [{ role: 'user', content: ask }], r = { turns: 0, cost: 0, out: 0, builds: 0, stills: 0, warnings: null, built: false, error: null, overlaps: [], covers: [], reels: [], holds: [], byPath: 0, byReel: 0, byEdits: 0, edits: [], sent: 0 };
  const tok = await tokens();
  try {
    for (let turn = 0; turn < 12; turn++) {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'proxy-injected'}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages, tools: otools, max_tokens: 8000, temperature: 0, usage: { include: true } }) });
      const j = await res.json();
      if (!j.choices) throw new Error(JSON.stringify(j.error || j).slice(0, 200));
      const msg = j.choices[0].message;
      r.turns++; r.cost += j.usage?.cost || 0; r.out += j.usage?.completion_tokens || 0;
      messages.push(msg);
      if (!msg.tool_calls?.length) break;
      for (const c of msg.tool_calls) {
        let args = {};
        try { args = JSON.parse(c.function.arguments || '{}') || {}; } catch { /* the tool reports the missing field */ }
        if (c.function.name === 'tinyreel_build' || c.function.name === 'tinyreel_check') r.sent += tok(String(args.reel ?? ''));
        if (c.function.name === 'tinyreel_build' && Array.isArray(args.edits)) { const size = args.edits.reduce((t, e) => t + tok(String(e?.old ?? '')) + tok(String(e?.new ?? '')), 0); r.sent += size; r.edits.push(size); }
        if (c.function.name === 'write_file' || c.function.name === 'edit_file') {
          const t = fileTool(work, c.function.name, args), size = tok(String(args.text ?? '')) + tok(String(args.old ?? '')) + tok(String(args.new ?? ''));
          r.sent += size; if (c.function.name === 'edit_file' && !t.startsWith('error')) r.edits.push(size);
          messages.push({ role: 'tool', tool_call_id: c.id, content: t });
          continue;
        }
        const reply = await rpc('tools/call', { name: c.function.name, arguments: args }), res2 = reply.result ?? { isError: true, content: [{ type: 'text', text: reply.error?.message ?? 'error' }] };
        const img = res2.content.find((x) => x.type === 'image'), txt = res2.content.filter((x) => x.type === 'text').map((x) => x.text).join('\n');
        if (c.function.name === 'tinyreel_build') {
          r.builds++;
          if (args.file != null) r.byPath++; else if (args.edits != null) r.byEdits++; else r.byReel++;
          if (!res2.isError) { r.built = true; r.reel = args.file != null ? readSafe(work, args.file) : args.edits != null ? applyEdits(r.reel ?? '', args.edits).src ?? r.reel : String(args.reel ?? ''); r.reels.push(r.reel); r.holds.push(holds(r.reel)); const w = /\nwarnings:\n([\s\S]*?)(\nnotes|\nvoice times|$)/.exec(txt); r.warnings = w ? w[1].split('\n').filter((l) => /^line \d+/.test(l) && !/no voice engine/.test(l)).length : 0; r.overlaps.push((txt.match(/^line \d+: voice starts at/gm) || []).length); r.covers.push((txt.match(/^line \d+: \w+ "[^"]+" covers (text|code) "/gm) || []).length); }
        }
        if (c.function.name === 'tinyreel_still' && img) r.stills++;
        messages.push({ role: 'tool', tool_call_id: c.id, content: txt + (img ? '\n(the frame follows as an image)' : '') });
        if (img) messages.push({ role: 'user', content: [{ type: 'image_url', image_url: { url: `data:${img.mimeType};base64,${img.data}` } }] });
      }
    }
  } catch (e) { r.error = String(e.message); }
  server.kill();
  rmSync(out, { recursive: true, force: true });
  rmSync(work, { recursive: true, force: true });
  r.cost = +r.cost.toFixed(5);
  return r;
}

const slug = (m) => m.replace(/\//g, '--');
if (!a.includes('--write')) {
  const briefs = loadBriefs().filter((b) => BRIEFS.includes(b.id));
  mkdirSync(DIR, { recursive: true });
  let spent = 0;
  for (const model of MODELS) for (const b of briefs) for (const still of a.includes('--plain') ? [false] : [false, true]) {
    const f = join(DIR, `${slug(model)}.${b.id}.${still ? 'still' : 'plain'}.json`);
    if (existsSync(f)) continue;
    if (spent >= MAX) { console.error(`spend limit $${MAX} reached`); break; }
    const r = await run(model, b, still);
    spent += r.cost;
    writeFileSync(f, JSON.stringify({ model, brief: b.id, still, ...r }, null, 1) + '\n');
    console.error(`${model} ${b.id} ${still ? 'still' : 'plain'}: ${r.turns} turns, ${r.builds} builds, ${r.stills} stills, warnings ${r.warnings}, $${r.cost.toFixed(4)}${r.error ? ` ERROR ${r.error}` : ''} (total $${spent.toFixed(3)})`);
  }
}

// tables from saved runs: phase 7 (evals/agent) and phase 9 (evals/agent-v2, with the final scene and a judge score)
function table(dir) {
  const runs = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
  const judged = runs.some((r) => r.judge), mean = (g, f) => (g.length ? g.reduce((s, r) => s + (f(r) ?? 0), 0) / g.length : 0);
  const rows = [`| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) |${judged ? ' judge score (1–5, mean) |' : ''}`, `| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |${judged ? ' ---: |' : ''}`];
  for (const model of [...new Set(runs.map((r) => r.model))].sort()) for (const still of [false, true]) {
    const g = runs.filter((r) => r.model === model && r.still === still), j = g.filter((r) => r.judge);
    if (g.length) rows.push(`| ${model} | ${still ? 'with still' : 'build only'} | ${g.length} | ${g.filter((r) => r.built).length} | ${mean(g, (r) => r.warnings).toFixed(2)} | ${mean(g, (r) => r.turns).toFixed(1)} | ${g.reduce((s, r) => s + r.stills, 0)} | $${mean(g, (r) => r.cost).toFixed(4)} |${judged ? ` ${j.length ? mean(j, (r) => r.judge.score).toFixed(2) : '–'} |` : ''}`);
  }
  return runs.length ? rows.join('\n') : '';
}
const md = table('evals/agent'), md2 = table('evals/agent-v2'), md3 = table('evals/agent-v3'), md4 = table('evals/agent-v4'), md5 = table('evals/agent-v5');
// per run of evals/agent-v5: covered texts in each build
const v5 = existsSync('evals/agent-v5') ? readdirSync('evals/agent-v5').filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join('evals/agent-v5', f), 'utf8'))) : [];
const v6 = existsSync('evals/agent-v6') ? readdirSync('evals/agent-v6').filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join('evals/agent-v6', f), 'utf8'))) : [];
const md6 = table('evals/agent-v6');
const md6runs = v6.length ? ['| model | brief | builds | shapes / voices / text characters per build | judge |', '| --- | --- | ---: | --- | ---: |', ...v6.map((r) => `| ${r.model} | ${r.brief} | ${r.builds} | ${(r.holds || []).map((h) => (h ? `${h.shapes}/${h.voices}/${h.chars}` : '?')).join(' → ') || '–'} | ${r.judge ? r.judge.score : '–'} |`)].join('\n') : '';
// phase 88: evals/agent-v7 (file tools, build by path) against evals/agent-v6 (whole scene at every build), same briefs and models
const load = (d) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(readFileSync(join(d, f), 'utf8'))) : []);
const v7 = load('evals/agent-v7'), tok7 = v7.length ? await tokens() : null;
const md7 = v7.length ? (() => {
  const avg = (g, f) => (g.length ? g.reduce((t, r) => t + f(r), 0) / g.length : 0);
  const rows = ['| model | runs | built clean (no warnings left) | turns (mean) | builds (mean) | scene tokens written per run (mean) | rebuilds by path / by text | model output tokens per run (mean) | cost (mean) |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'];
  for (const model of [...new Set(v7.map((r) => r.model))].sort()) {
    const g6 = v6.filter((r) => r.model === model && v7.some((x) => x.brief === r.brief)), g7 = v7.filter((r) => r.model === model);
    const clean = (g) => g.filter((r) => r.built && r.warnings === 0).length;
    rows.push(`| ${model}, whole scene (v6) | ${g6.length} | ${clean(g6)} | ${avg(g6, (r) => r.turns).toFixed(1)} | ${avg(g6, (r) => r.builds).toFixed(1)} | ${Math.round(avg(g6, (r) => (r.reels || []).reduce((t, x) => t + tok7(x), 0)))} | 0 / ${g6.reduce((t, r) => t + Math.max(0, r.builds - 1), 0)} | – | $${avg(g6, (r) => r.cost).toFixed(4)} |`);
    rows.push(`| ${model}, by path (v7) | ${g7.length} | ${clean(g7)} | ${avg(g7, (r) => r.turns).toFixed(1)} | ${avg(g7, (r) => r.builds).toFixed(1)} | ${Math.round(avg(g7, (r) => r.sent))} | ${g7.reduce((t, r) => t + Math.max(0, r.byPath - (r.byPath ? 1 : 0)), 0)} / ${g7.reduce((t, r) => t + Math.max(0, r.byReel - (!r.byPath && r.byReel ? 1 : 0)), 0)} | ${Math.round(avg(g7, (r) => r.out))} | $${avg(g7, (r) => r.cost).toFixed(4)} |`);
  }
  return rows.join('\n');
})() : '';
// phase 89: evals/agent-v8 (edits in the build) against v6 (whole scene) and v7 (file tools)
const v8 = load('evals/agent-v8'), tok8 = v8.length ? (tok7 || (await tokens())) : null;
const md8 = v8.length ? (() => {
  const avg = (g, f) => (g.length ? g.reduce((t, r) => t + f(r), 0) / g.length : 0), clean = (g) => g.filter((r) => r.built && r.warnings === 0).length;
  const rows = ['| model | runs | built clean (no warnings left) | turns (mean) | builds (mean) | rebuilds by edits / by text | scene tokens written per run (mean) | model output tokens per run (mean) | cost (mean) |', '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'];
  for (const model of [...new Set(v8.map((r) => r.model))].sort()) {
    const briefs = new Set(v8.filter((r) => r.model === model).map((r) => r.brief));
    for (const [label, g] of [['whole scene (v6)', v6], ['file tools (v7)', v7], ['edits (v8)', v8]].map(([l, rs]) => [l, rs.filter((r) => r.model === model && briefs.has(r.brief))])) {
      if (!g.length) continue;
      const sent = label.startsWith('whole') ? avg(g, (r) => (r.reels || []).reduce((t, x) => t + tok8(x), 0)) : avg(g, (r) => r.sent);
      const re = label.startsWith('edits') ? `${g.reduce((t, r) => t + r.byEdits, 0)} / ${g.reduce((t, r) => t + Math.max(0, r.byReel - 1), 0)}` : '–';
      rows.push(`| ${model}, ${label} | ${g.length} | ${clean(g)} | ${avg(g, (r) => r.turns).toFixed(1)} | ${avg(g, (r) => r.builds).toFixed(1)} | ${re} | ${Math.round(sent)} | ${g[0].out != null ? Math.round(avg(g, (r) => r.out)) : '–'} | $${avg(g, (r) => r.cost).toFixed(4)} |`);
    }
  }
  return rows.join('\n');
})() : '';
const md5runs = v5.length ? ['| model | brief | builds | covered texts per build | warnings left |', '| --- | --- | ---: | --- | ---: |', ...v5.map((r) => `| ${r.model} | ${r.brief} | ${r.builds} | ${(r.covers || []).join(' → ') || '–'} | ${r.warnings ?? '–'} |`)].join('\n') : '';
console.log(DIR === 'evals/agent' ? md : table(DIR));
const notes = (f) => (existsSync(f) ? `\n${readFileSync(f, 'utf8')}` : '');
if (a.includes('--write') || !a.includes('--no-write')) writeFileSync('bench/AGENT.md', `# Agent loop eval\n\nModels drive the tinyreel MCP server through OpenRouter tool calling (temperature 0, up to 12 turns), once with build/check/guide only and once also with \`tinyreel_still\`, which returns a frame as an image. Briefs: bars, timeline, request from evals/prompts.jsonl. "Warnings left" counts warnings in the last successful build. Regenerate: \`node tools/agent-eval.mjs --write\`.\n\n## Phase 7 runs (evals/agent/)\n\n${md}\n${notes('evals/AGENT-NOTES.md')}${md2 ? `\n## Phase 9 runs with a judge (evals/agent-v2/)\n\nSame setup; each run keeps its last built scene, and tools/agent-judge.mjs scores two frames of it.\n\n${md2}\n${notes('evals/AGENT-JUDGE-NOTES.md')}` : ''}${md3 ? `\n## Phase 11 runs after the frame checks (evals/agent-v3/)\n\nSame setup and judge, with the compiler of phase 11 (cut-off titles anchored, empty posters warned, late voices lengthen the reel).\n\n${md3}\n${notes('evals/AGENT-V3-NOTES.md')}` : ''}${md4 ? `\n## Phase 14 runs on voice-heavy briefs (evals/agent-v4/)\n\nBuild only, briefs request, steps and timeline; each run records the voice overlaps of every build (warnings now list every voice's real times and suggest \`say +0.2s\`).\n\n${md4}\n${notes('evals/AGENT-V4-NOTES.md')}` : ''}${md5 ? `\n## Phase 20 runs on briefs with covered words (evals/agent-v5/)\n\nBuild only, briefs compare, login and steps; each run records the covered-text warnings of every build (D-053).\n\n${md5}\n\n${md5runs}\n${notes('evals/AGENT-V5-NOTES.md')}` : ''}${md6 ? `\n## Phase 21 runs that keep every build (evals/agent-v6/)\n\nBuild only, six briefs; each run keeps the scene of every successful build and what it holds.\n\n${md6}\n\n${md6runs}\n${notes('evals/AGENT-V6-NOTES.md')}` : ''}${md7 ? `\n## Phase 88 runs with file tools, building by path (evals/agent-v7/)\n\nThe phase-21 briefs and models, build only, plus \`write_file\` and \`edit_file\` on a fresh folder; the brief adds: keep the scene in a .reel, change it with edit_file, build with \`tinyreel_build {file}\`. "Scene tokens written" counts (o200k_base) the scene text the model put in tool arguments: whole scenes in \`reel\`, or the file it wrote and the old and new text of its edits; for v6 only the builds that succeeded were kept, so its count is a floor. Rebuilds are the builds after a run's first.\n\n${md7}\n${notes('evals/AGENT-V7-NOTES.md')}` : ''}${md8 ? `\n## Phase 89 runs that change the scene with edits in the build (evals/agent-v8/)\n\nThe phase-21 briefs and models, build only; the brief adds: to change the scene after the first build, call \`tinyreel_build\` with the same name and \`edits\` ({old, new}). Same counting as phase 88; \"rebuilds by text\" are builds after the first that sent the whole scene again.\n\n${md8}\n${notes('evals/AGENT-V8-NOTES.md')}` : ''}`);
