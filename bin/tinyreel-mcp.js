#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// tinyreel as an MCP server (stdio, newline-delimited JSON-RPC 2.0, no SDK).
//   tools:   tinyreel_build (scene text or a .reel file -> SVG file), tinyreel_still (a frame as PNG), tinyreel_render (MP4), tinyreel_check (fix: true applies did-you-mean), tinyreel_guide
//   prompts: tinyreel (the language guide as a system prompt)
// Files are written under TINYREEL_OUT (default: ./tinyreel-out). Voice: Piper or espeak-ng when present.
import { readFileSync, writeFileSync, existsSync, mkdirSync, realpathSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFile, spawnSync } from 'node:child_process';
import { join, resolve, dirname, sep, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { compile, voiceCache, loadStats, parse, voiceTimes, fixScene } from '../src/index.js';
import { distance } from '../src/near.js';
import { selectVoice, readWav } from '../src/node.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
const GUIDE = () => readFileSync(join(ROOT, 'ai/SYSTEM_PROMPT.md'), 'utf8');
// what the last build of each file held in this session, so a rebuild that drops most of the scene is named (D-055)
const lastBuild = new Map();
// the scene of each name's last successful build in this session, so a rebuild can send edits instead of the scene
const lastScene = new Map();
/** Apply edits ({old, new}, in order, each old exactly once) to a scene: { src } or { error } naming the edit. */
export function applyEdits(src, edits) {
  if (!Array.isArray(edits) || !edits.length) return { error: '"edits" must be a list of {old, new}, e.g. [{"old": "fill=#f00", "new": "fill=#0af"}]' };
  for (const [i, e] of edits.entries()) {
    const old = String(e?.old ?? ''), n = old ? src.split(old).length - 1 : 0;
    if (n === 1) { src = src.replace(old, () => String(e?.new ?? '')); continue; }
    if (!old) return { error: `edit ${i + 1}: "old" is empty; give the exact text to replace` };
    if (n > 1) return { error: `edit ${i + 1}: its old text occurs ${n} times; add a nearby part of its line so it occurs once. Nothing was changed or built.` };
    const want = old.split('\n').find((l) => l.trim()) || old, lines = src.split('\n');
    const best = lines.reduce((b, l, k) => { const d = distance(want.trim(), l.trim()); return d < b.d ? { d, k } : b; }, { d: Infinity, k: -1 });
    return { error: `edit ${i + 1}: its old text is not in the scene${best.k >= 0 ? `; the closest line is line ${best.k + 1}: ${lines[best.k]}` : ''}. Nothing was changed or built.` };
  }
  return { src };
}
/** A line for the build result when a rebuild keeps under two thirds of the shapes or loses every voice, else ''. */
export function dropped(prev, now, name) {
  if (!prev) return '';
  const shapes = now.shapes < prev.shapes * (2 / 3), voices = prev.voices > 0 && now.voices === 0;
  if (!shapes && !voices) return '';
  return `since the last build of "${name}": ${prev.shapes} shapes → ${now.shapes}, ${prev.voices} voice line${prev.voices === 1 ? '' : 's'} → ${now.voices}. If that was a test, build the whole scene again before you finish.`;
}
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', webp: 'image/webp', gif: 'image/gif' };

const TOOLS = [
  {
    name: 'tinyreel_build',
    description: 'Compile a tinyreel scene (.reel text) into one self-contained SVG video with animation, subtitles and voice. To change a scene you built, send edits ([{old, new}]) with the same name instead of the whole scene. Change only what is asked: keep the reel line, parts and ids. Returns the file path, size and warnings; fix warnings and build again. Call tinyreel_guide first if you do not know the language.',
    inputSchema: {
      type: 'object',
      properties: {
        reel: { type: 'string', description: 'The scene, starting with a "reel WxH duration" line. Or give file.' },
        file: { type: 'string', description: 'In place of reel: a path to a .reel file (absolute, or from the server\'s working directory). Keep the scene in a file, edit it with your file tools and rebuild by path, so a one-line change does not send the whole scene again.' },
        edits: { type: 'array', items: { type: 'object', properties: { old: { type: 'string' }, new: { type: 'string' } }, required: ['old', 'new'] }, description: 'To change a scene already built: a list of {old, new} replacements (each old exactly once in the scene, applied in order), sent instead of the whole scene. Applied to the last build of this name, or to file (which is then written). One call changes and rebuilds.' },
        name: { type: 'string', description: 'File name without extension (default: the .reel file\'s name, else "scene"). Rebuilding the same name reuses voice lines that did not change.' },
        lang: { type: 'string', description: 'Build one translation from langs= (e.g. "tr").' },
        voice: { type: 'string', enum: ['auto', 'piper', 'espeak', 'none'], description: 'Voice engine (default auto).' },
      },
    },
  },
  {
    name: 'tinyreel_still',
    description: 'Look at one frame of a scene built with tinyreel_build: returns a PNG (also saved next to the SVG). Use it to find overlaps, text off the frame or things that never appear, then fix the scene and build again.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The name given to tinyreel_build (default "scene"; a scene built from a file: the file\'s name).' },
        t: { type: 'number', description: 'Time in seconds.' },
        lang: { type: 'string', description: 'The translation, if it was built with lang.' },
      },
      required: ['t'],
    },
  },
  {
    name: 'tinyreel_render',
    description: 'Render a scene built with tinyreel_build to an MP4 next to the SVG (frame-exact, with sound), plus its subtitles as .vtt. For an upload site that shows the .vtt as captions, pass subs: false so they are not also drawn in the picture. Needs Chrome, ffmpeg and the playwright-core package on this machine; says what is missing otherwise. Takes about as long as the video.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The name given to tinyreel_build (default "scene"; a scene built from a file: the file\'s name).' },
        lang: { type: 'string', description: 'The translation, if it was built with lang.' },
        fps: { type: 'number', description: 'Frames per second (default 30).' },
        subs: { type: 'boolean', description: 'false: leave the drawn subtitles out of the MP4 (the .vtt is still written). Default true.' },
      },
    },
  },
  {
    name: 'tinyreel_check',
    description: 'Parse and validate a tinyreel scene without writing an SVG. Returns "ok" with counts, or the first error with its line number, plus warnings. With fix: true it first applies every "did you mean" (typos) and returns the changes and the mended scene; with file, it writes the mended scene back to that file.',
    inputSchema: { type: 'object', properties: { reel: { type: 'string', description: 'The scene text. Or give file.' }, file: { type: 'string', description: 'In place of reel: a path to a .reel file.' }, fix: { type: 'boolean', description: 'apply each "did you mean" first; the reply starts with the changes and the mended scene' } } },
  },
  {
    name: 'tinyreel_guide',
    description: 'The tinyreel language guide (about 1,300 tokens): shapes, motions, sound, style and an example.',
    inputSchema: { type: 'object', properties: {} },
  },
];

const CHROMES = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];

/** Screenshot an SVG file with headless Chrome's own --screenshot (no extra packages). */
function chromeStill(svgFile, pngFile, w, h, env) {
  const chrome = [env.CHROME_PATH, ...CHROMES].find((p) => p && existsSync(p));
  if (!chrome) return Promise.reject(new Error('no Chrome found: set CHROME_PATH to a Chrome or Chromium binary'));
  const args = ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${w},${h}`, '--virtual-time-budget=1500', `--screenshot=${pngFile}`, `file://${svgFile}`];
  return new Promise((ok, no) => execFile(chrome, args, { timeout: 30000 }, (e) => (e || !existsSync(pngFile) ? no(e || new Error('Chrome wrote no PNG')) : ok())));
}

/** MP4 through tools/render.mjs (playwright-core drives Chrome; one CLI screenshot per frame would take minutes). */
function renderMp4(svgFile, mp4File, fps, env, subs = true) {
  if (spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status !== 0) return Promise.reject(new Error('ffmpeg not found: install it (e.g. apt install ffmpeg, brew install ffmpeg)'));
  return new Promise((ok, no) => execFile(process.execPath, [join(ROOT, 'tools/render.mjs'), svgFile, '-o', mp4File, '--fps', String(fps), ...(subs ? [] : ['--no-subs'])], { env, timeout: 15 * 60000, maxBuffer: 1 << 20 },
    (e, out, err) => (e ? no(new Error(/playwright-core/.test(`${out}${err}`) ? 'MP4 needs the playwright-core package: npm i -g playwright-core (or add it to this project), and Chrome' : `render failed: ${String(err || e.message).trim().split('\n').slice(-3).join(' ')}`)) : ok(out.trim()))));
}

// an error quotes the scene's words; a line of it past 500 characters (a pasted blob) is cut so the reply stays small
const cut = (t) => t.split('\n').map((l) => (l.length > 500 ? `${l.slice(0, 500)}… (${l.length.toLocaleString('en')} characters)` : l)).join('\n');
const text = (t, isError = false) => ({ content: [{ type: 'text', text: isError ? cut(t) : t }], ...(isError ? { isError: true } : {}) });
const safeName = (s) => (String(s || 'scene').replace(/[^\w.-]+/g, '-').replace(/^[.-]+/, '') || 'scene').slice(0, 80);

export async function callTool(name, args = {}, env = process.env, io = { still: chromeStill, render: renderMp4 }) {
  args = args && typeof args === 'object' ? args : {};
  const outDir = resolve(env.TINYREEL_OUT || 'tinyreel-out');
  const image = async (f) => {
    const p = resolve(outDir, f);
    if (!p.startsWith(outDir + sep)) throw new Error(`image "${f}" must be inside ${outDir}`);
    return `data:${MIME[p.split('.').pop().toLowerCase()] || 'application/octet-stream'};base64,${readFileSync(p).toString('base64')}`;
  };
  const clip = async (f, o = {}) => {
    const p = resolve(outDir, f);
    if (!p.startsWith(outDir + sep)) throw new Error(`clip "${f}" must be inside ${outDir}`);
    return readWav(readFileSync(p), o.sr);
  };
  if (name === 'tinyreel_guide') return text(GUIDE());
  if (name === 'tinyreel_render') {
    const base = `${safeName(args.name)}${args.lang ? `.${safeName(args.lang)}` : ''}`, file = join(outDir, `${base}.svg`), mp4 = join(outDir, `${base}.mp4`);
    const fps = Math.max(1, Math.min(60, Math.round(Number(args.fps) || 30)));
    if (!existsSync(file)) return text(`no ${file}: build it first with tinyreel_build (name "${base}")`, true);
    try {
      const subs = args.subs !== false;
      await io.render(file, mp4, fps, env, subs);
      const vtt = mp4.replace(/\.mp4$/, '.vtt');
      return text(`wrote ${mp4} (${(readFileSync(mp4).length / 1048576).toFixed(2)} MB, ${fps} fps${subs ? '' : ', no drawn subtitles'})${existsSync(vtt) ? ` and its subtitles ${vtt}` : ''}`);
    } catch (e) { return text(String(e.message), true); }
  }
  if (name === 'tinyreel_still') {
    const base = `${safeName(args.name)}${args.lang ? `.${safeName(args.lang)}` : ''}`, file = join(outDir, `${base}.svg`), t = Number(args.t);
    if (!existsSync(file)) return text(`no ${file}: build it first with tinyreel_build (name "${base}")`, true);
    if (!Number.isFinite(t) || t < 0) return text('"t" must be a time in seconds, e.g. 2.5', true);
    // a copy that opens at t with the player's controls hidden; the scene itself is not changed
    const svg = readFileSync(file, 'utf8').replace(/<svg\b([^>]*?) data-poster="[^"]*"/, '<svg$1').replace('<svg ', `<svg data-poster="${t}" `).replace('<style>', '<style>[data-ui]{display:none}');
    const [, w, h] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg) || [0, 640, 360];
    const tmp = mkdtempSync(join(tmpdir(), 'tinyreel-still-')), png = join(outDir, `${base}.${t}s.png`);
    try {
      writeFileSync(join(tmp, 'still.svg'), svg);
      await io.still(join(tmp, 'still.svg'), join(tmp, 'still.png'), Math.round(+w), Math.round(+h), env);
      const data = readFileSync(join(tmp, 'still.png'));
      writeFileSync(png, data);
      return { content: [{ type: 'image', data: data.toString('base64'), mimeType: 'image/png' }, { type: 'text', text: `frame at ${t} s of ${file} (saved as ${png})` }] };
    } catch (e) { return text(String(e.message), true); } finally { rmSync(tmp, { recursive: true, force: true }); }
  }
  // a scene by path: the agent edits the .reel with its own file tools and rebuilds without sending it again
  let path = null;
  if (args.file != null && args.reel != null) return text('give "reel" (the scene text) or "file" (a path to a .reel), not both', true);
  if (args.file != null) {
    path = resolve(String(args.file));
    if (!/\.reel$/i.test(path)) return text(`"file" must be a .reel file: ${path}`, true);
    try { args = { ...args, reel: readFileSync(path, 'utf8'), name: args.name ?? basename(path).replace(/\.reel$/i, '') }; } catch (e) { return text(`cannot read "${args.file}" (${path}): ${e.code === 'ENOENT' ? 'no such file' : e.code || e.message}`, true); }
  }
  // edits: a change sent as {old, new} pairs, applied to the file or to this name's last build, then built
  let edited = '';
  if (args.edits != null && name === 'tinyreel_build') {
    if (args.reel != null && !path) return text('send the scene ("reel") or "edits" to the last build, not both', true);
    const key = join(outDir, `${safeName(args.name)}${args.lang ? `.${safeName(args.lang)}` : ''}.svg`);
    const base = path ? args.reel : lastScene.get(key);
    if (base == null) return text(`no build of "${safeName(args.name)}" in this session to apply edits to: build it with "reel" or "file" first`, true);
    const r = applyEdits(base, args.edits);
    if (r.error) return text(r.error, true);
    if (path) writeFileSync(path, r.src);
    args = { ...args, reel: r.src };
    edited = `applied ${args.edits.length} edit${args.edits.length > 1 ? 's' : ''}${path ? ` to ${path}` : ''}\n`;
  }
  if (typeof args.reel !== 'string' || !args.reel.trim()) return text(path ? `${path} is empty` : 'missing "reel" (the scene text) or "file" (a path to a .reel)', true);
  if (name === 'tinyreel_check') {
    let head = '';
    if (args.fix) {
      const lint = { voice: null, lint: true, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' };
      const f = await fixScene(args.reel, async (t) => { try { return (await compile(t, lint)).warnings; } catch (e) { return [String(e.message)]; } });
      if (f.changes.length) {
        const list = `fixed ${f.changes.length} line${f.changes.length > 1 ? 's' : ''}:\n${f.changes.map((c) => `line ${c.line}: ${c.from}  →  ${c.to}`).join('\n')}\n`;
        if (path) writeFileSync(path, f.src);
        head = path ? `${list}wrote the mended scene to ${path}\n` : `${list}the mended scene:\n\`\`\`reel\n${f.src.trimEnd()}\n\`\`\`\n`;
        args = { ...args, reel: f.src };
      } else head = 'nothing to fix\n';
    }
    try {
      const a = parse(args.reel);
      const r = await compile(args.reel, { voice: null, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' });
      const w = r.warnings.filter((x) => !/no voice engine/.test(x));
      const vt = voiceTimes(r);
      return text(`${head}ok (${a.objects.length} objects, ${a.motions.length} motions, ${a.sounds.length} sounds)${w.length ? `\nwarnings:\n${w.join('\n')}` : ''}${vt ? `\n${vt}` : ''}`);
    } catch (e) { return text(`${head}${String(e.message)}`, true); }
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
      const ast = parse(args.reel), now = { shapes: ast.objects.length, voices: ast.sounds.filter((x) => x.kind === 'say').length };
      const drop = dropped(lastBuild.get(file), now, safeName(args.name));
      lastBuild.set(file, now);
      lastScene.set(file, args.reel);
      const s = r.stats, kb = (n) => `${(n / 1024).toFixed(1)} KB`;
      return text(edited + [
        `wrote ${file}`,
        `${kb(s.bytes)}: picture ${kb(s.visualBytes)}, sound ${kb(s.audioBytes)} in ${s.tracks} tracks, player ${kb(s.runtimeBytes)}; ${s.duration} s; voice ${v.name}`,
        `title (what a screen reader says first): "${((/<title id="[^"]*">([^<]*)<\/title>/.exec(r.svg) || [])[1] || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&quot;/g, '"')}"; set it with reel title="…"`,
        'Open it in a browser and click to play.',
        ...(s.duration > 30 ? [((l) => `loading: first sound after ${kb(l.firstSound)}; ${l.repeats} repeated tracks written once, saving ${kb(l.saved)}`)(loadStats(r.svg))] : []),
        ...(r.warnings.length ? ['warnings:', ...r.warnings] : []),
        ...(voiceTimes(r) ? [voiceTimes(r)] : []),
        ...(r.notes?.length ? ['notes (fixed for you):', ...r.notes] : []),
        ...(drop ? [drop] : []),
      ].join('\n'));
    } catch (e) { return text(edited + String(e.message), true); }
  }
  return text(`unknown tool "${name}"`, true);
}

export async function handle(msg, env = process.env) {
  const { id, method } = msg, params = msg.params && typeof msg.params === 'object' ? msg.params : {};
  const ok = (result) => ({ jsonrpc: '2.0', id, result });
  switch (method) {
    case 'initialize':
      return ok({
        protocolVersion: params.protocolVersion || '2025-06-18',
        capabilities: { tools: {}, prompts: {} },
        serverInfo: { name: 'tinyreel', version: VERSION },
        instructions: 'Write a .reel scene (call tinyreel_guide for the language), then tinyreel_build. Look at a few frames with tinyreel_still, fix warnings and what looks wrong, and rebuild with the same name.',
      });
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: TOOLS });
    case 'tools/call': return ok(await callTool(params.name, params.arguments ?? {}, env)); // some clients send null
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
      // a line that is JSON but not a request object (null, a number, a batch) gets an answer, not a crash
      if (!msg || typeof msg !== 'object' || Array.isArray(msg)) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'invalid request: send one JSON-RPC object per line' } }) + '\n'); return; }
      const out = await handle(msg).catch((e) => ({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: String(e.message) } }));
      if (out) process.stdout.write(JSON.stringify(out) + '\n');
    });
  });
}
