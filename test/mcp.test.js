// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVER = fileURLToPath(new URL('../bin/tinyreel-mcp.js', import.meta.url));

/** Start the server, send messages one per line, collect the answers that have an id. */
function session(messages, env) {
  return new Promise((done, fail) => {
    const p = spawn(process.execPath, [SERVER], { env: { ...process.env, ...env }, stdio: ['pipe', 'pipe', 'inherit'] });
    const want = messages.filter((m) => m.id !== undefined).length, got = [];
    let buf = '';
    p.stdout.on('data', (d) => {
      buf += d;
      for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) got.push(JSON.parse(buf.slice(0, i)));
      if (got.length === want) { p.kill(); done(got); }
    });
    p.on('error', fail);
    for (const m of messages) p.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
  });
}

test('mcp: initialize, list tools, check, build a file', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-'));
  try {
    const reel = 'reel 200x100 2s\nrect a 10,10 20x20 fill=#3cff9a\nfade a 0s..1s\nsay 0.2s "Hi."';
    const [init, list, check, bad, build] = await session([
      { id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '0' } } },
      { method: 'notifications/initialized' },
      { id: 2, method: 'tools/list' },
      { id: 3, method: 'tools/call', params: { name: 'tinyreel_check', arguments: { reel } } },
      { id: 4, method: 'tools/call', params: { name: 'tinyreel_check', arguments: { reel: 'reel 200x100 2s\nwobble a 1s' } } },
      { id: 5, method: 'tools/call', params: { name: 'tinyreel_build', arguments: { reel, name: 'demo', voice: 'none' } } },
    ], { TINYREEL_OUT: dir });
    assert.equal(init.result.serverInfo.name, 'tinyreel');
    assert.deepEqual(list.result.tools.map((t) => t.name), ['tinyreel_build', 'tinyreel_still', 'tinyreel_render', 'tinyreel_check', 'tinyreel_guide']);
    assert.match(check.result.content[0].text, /^ok \(1 objects, 1 motions, 1 sounds\)/);
    assert.equal(bad.result.isError, true);
    assert.match(bad.result.content[0].text, /line 2/);
    assert.match(build.result.content[0].text, /wrote .*demo\.svg/);
    assert.match(build.result.content[0].text, /\ntitle \(what a screen reader says first\): "[^"]+"; set it with reel title="…"\n/);
    assert.match(readFileSync(join(dir, 'demo.svg'), 'utf8'), /^<svg/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('mcp: guide prompt, unknown method, path escape refused', async () => {
  const { handle, callTool } = await import('../bin/tinyreel-mcp.js');
  const g = await handle({ id: 1, method: 'prompts/get', params: { name: 'tinyreel' } });
  assert.match(g.result.messages[0].content.text, /tinyreel/);
  assert.equal((await handle({ id: 2, method: 'nope' })).error.code, -32601);
  assert.equal(await handle({ method: 'notifications/initialized' }), null);
  const r = await callTool('tinyreel_build', { reel: 'reel 100x100 1s\nimage p 0,0 10x10 "../../etc/passwd"', voice: 'none' }, { TINYREEL_OUT: tmpdir() });
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /must be inside/);
});

test('mcp: a voice warning comes with every voice line\'s real times', async () => {
  const { callTool } = await import('../bin/tinyreel-mcp.js');
  const dir = mkdtempSync(join(tmpdir(), 'tr-vt-'));
  try {
    const reel = 'reel 320x180 8s\nrect a 0,0 10x10\nsay 0.5s "This first sentence is long enough to run on."\nsay 1.2s "Second line."';
    const r = (await callTool('tinyreel_build', { reel, name: 'vt', voice: 'none' }, { TINYREEL_OUT: dir })).content[0].text;
    assert.match(r, /line 4: voice starts at/);
    assert.match(r, /voice times: line 3 0\.50–\d\.\d\d s · line 4 \d\.\d\d–\d\.\d\d s/);
    const ok = (await callTool('tinyreel_build', { reel: 'reel 320x180 4s\nrect a 0,0 10x10\nsay 0.5s "Hi."', name: 'vt', voice: 'none' }, { TINYREEL_OUT: dir })).content[0].text;
    assert.doesNotMatch(ok, /voice times/);
    assert.match((await callTool('tinyreel_check', { reel })).content[0].text, /voice times: line 3/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('mcp: still opens a copy at t without controls and returns a PNG', async () => {
  const { callTool } = await import('../bin/tinyreel-mcp.js');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-'));
  try {
    const env = { TINYREEL_OUT: dir };
    let seen = null;
    const io = { still: async (svg, png, w, h) => { seen = { svg: readFileSync(svg, 'utf8'), w, h }; writeFileSync(png, Buffer.from('fakepng')); } };
    const miss = await callTool('tinyreel_still', { name: 'demo', t: 1 }, env, io);
    assert.equal(miss.isError, true);
    assert.match(miss.content[0].text, /build it first/);
    await callTool('tinyreel_build', { reel: 'reel 200x100 2s poster=0.5\nrect a 10,10 20x20', name: 'demo', voice: 'none' }, env);
    const r = await callTool('tinyreel_still', { name: 'demo', t: 1.5 }, env, io);
    assert.equal(r.content[0].type, 'image');
    assert.equal(Buffer.from(r.content[0].data, 'base64').toString(), 'fakepng');
    assert.deepEqual([seen.w, seen.h], [200, 100]);
    assert.match(seen.svg, /^<svg data-poster="1\.5" /);
    assert.equal((seen.svg.match(/data-poster=/g) || []).length, 1);
    assert.match(seen.svg, /<style>\[data-ui\]\{display:none\}/);
    assert.ok(existsSync(join(dir, 'demo.1.5s.png')));
    assert.match(readFileSync(join(dir, 'demo.svg'), 'utf8'), /data-poster="0\.5"/); // the scene itself is unchanged
    assert.equal((await callTool('tinyreel_still', { name: 'demo', t: 'x' }, env, io)).isError, true);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('mcp: render writes an MP4 next to the SVG, or says what is missing', async () => {
  const { callTool } = await import('../bin/tinyreel-mcp.js');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-'));
  try {
    const env = { TINYREEL_OUT: dir };
    let got = null;
    const io = { render: async (svg, mp4, fps) => { got = { svg, mp4, fps }; writeFileSync(mp4, Buffer.alloc(2048)); } };
    assert.match((await callTool('tinyreel_render', { name: 'v' }, env, io)).content[0].text, /build it first/);
    await callTool('tinyreel_build', { reel: 'reel 100x100 1s\nrect a 0,0 9x9', name: 'v', voice: 'none' }, env);
    const r = await callTool('tinyreel_render', { name: 'v', fps: 500 }, env, io);
    assert.match(r.content[0].text, /wrote .*v\.mp4 \(0\.00 MB, 60 fps\)$/);
    const withSubs = { render: async (svg, mp4) => { writeFileSync(mp4, Buffer.alloc(9)); writeFileSync(mp4.replace(/mp4$/, 'vtt'), 'WEBVTT\n'); } };
    assert.match((await callTool('tinyreel_render', { name: 'v' }, env, withSubs)).content[0].text, /fps\) and its subtitles .*v\.vtt$/);
    assert.deepEqual([got.svg, got.mp4], [join(dir, 'v.svg'), join(dir, 'v.mp4')]);
    let subs = null;
    const clean = await callTool('tinyreel_render', { name: 'v', subs: false }, env, { render: async (svg, mp4, fps, e, s) => { subs = s; writeFileSync(mp4, Buffer.alloc(9)); } });
    assert.equal(subs, false);
    assert.match(clean.content[0].text, /30 fps, no drawn subtitles\)/);
    const no = await callTool('tinyreel_render', { name: 'v' }, env, { render: async () => { throw new Error('ffmpeg not found: install it'); } });
    assert.equal(no.isError, true);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('mcp: null arguments are treated as none', async () => {
  const { handle } = await import('../bin/tinyreel-mcp.js');
  const r = await handle({ id: 9, method: 'tools/call', params: { name: 'tinyreel_check', arguments: null } });
  assert.equal(r.result.isError, true);
  assert.match(r.result.content[0].text, /missing "reel"/);
});

test('mcp: a rebuild that drops most shapes or every voice says so', async () => {
  const { callTool, dropped } = await import('../bin/tinyreel-mcp.js');
  const dir = mkdtempSync(join(tmpdir(), 'tr-drop-'));
  try {
    const full = 'reel 320x180 3s\nrect a 0,0 10x10\nrect b 20,0 10x10\nrect c 40,0 10x10\nsay 0.5s "Hi."';
    const build = async (reel) => (await callTool('tinyreel_build', { reel, name: 'd', voice: 'none' }, { TINYREEL_OUT: dir })).content[0].text;
    assert.doesNotMatch(await build(full), /since the last build/);
    assert.doesNotMatch(await build(full.replace('rect c 40,0 10x10\n', '')), /since the last build/, '3 → 2 shapes keeps two thirds');
    assert.match(await build('reel 320x180 3s\nrect a 0,0 10x10'), /since the last build of "d": 2 shapes → 1, 1 voice line → 0\. If that was a test, build the whole scene again/);
    assert.equal(dropped(null, { shapes: 1, voices: 0 }, 'x'), '');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('note replay: fires on a drop, tells a run that grew back from one that ended small', async () => {
  const { replay } = await import('../tools/note-replay.mjs');
  const h = (shapes, voices = 1) => ({ shapes, voices, chars: 0 });
  assert.deepEqual(replay([h(11), h(11), h(1, 0), h(2, 0)]), { fires: [2], endedSmall: true, grewBack: false });
  assert.deepEqual(replay([h(4), h(2, 0), h(3), h(23)]), { fires: [1], endedSmall: false, grewBack: true });
  assert.deepEqual(replay([h(2), h(4), h(7)]).fires, []);
});

test('mcp: tinyreel_check with fix mends typos and returns the scene and the changes', async () => {
  const { callTool } = await import('../bin/tinyreel-mcp.js');
  const r = (await callTool('tinyreel_check', { reel: 'reel 320x180 4s\nrcet box 20,20 40x40 fil=#38bdf8\nfade bxo 0s..1s ease=otu\n', fix: true })).content[0].text;
  assert.match(r, /^fixed 4 lines:\nline 2: rcet box 20,20 40x40 fil=#38bdf8  →  rect box/);
  assert.match(r, /```reel\nreel 320x180 4s\nrect box 20,20 40x40 fill=#38bdf8\nfade box 0s\.\.1s ease=out\n```/);
  assert.match(r, /\nok \(1 objects, 1 motions, 0 sounds\)/);
  assert.match((await callTool('tinyreel_check', { reel: 'reel 320x180 4s\nrect a 0,0 9x9\n', fix: true })).content[0].text, /^nothing to fix\nok/);
  const bad = await callTool('tinyreel_check', { reel: 'reel 320x180 4s\nrect a 0,0\n', fix: true });
  assert.ok(bad.isError);
  assert.match(bad.content[0].text, /^nothing to fix\nline 2:/);
  const { fixScene } = await import('../src/near.js');
  const f = await fixScene('rcet a', () => ['line 1: unknown command "rcet"; did you mean "rect"?']);
  assert.deepEqual(f, { src: 'rect a', changes: [{ line: 1, from: 'rcet a', to: 'rect a' }] });
});

test('mcp: build and check a scene by its .reel file, and fix: true writes the mended scene back', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-file-'));
  try {
    const reel = join(dir, 'card.reel'), out = join(dir, 'out');
    writeFileSync(reel, 'reel 200x100 2s\nrect a 10,10 20x20\nfade a 0s..1s\n');
    const [build, check, still] = await session([
      { id: 1, method: 'tools/call', params: { name: 'tinyreel_build', arguments: { file: reel, voice: 'none' } } },
      { id: 2, method: 'tools/call', params: { name: 'tinyreel_check', arguments: { file: reel } } },
      { id: 3, method: 'tools/list' },
    ], { TINYREEL_OUT: out });
    assert.match(build.result.content[0].text, /^wrote .*card\.svg/, 'the SVG takes the file\'s name');
    assert.ok(existsSync(join(out, 'card.svg')));
    assert.match(check.result.content[0].text, /^ok \(1 objects, 1 motions, 0 sounds\)/);
    assert.ok(still.result.tools.find((t) => t.name === 'tinyreel_build').inputSchema.properties.file);
    const { callTool } = await import('../bin/tinyreel-mcp.js');
    const env = { TINYREEL_OUT: out };
    // a typo fixed in the file itself: the reply lists the change and names the file, not the whole scene
    writeFileSync(reel, 'reel 200x100 2s\nrcet a 10,10 20x20\nfade a 0s..1s\n');
    const fix = (await callTool('tinyreel_check', { file: reel, fix: true }, env)).content[0].text;
    assert.match(fix, /^fixed 1 line:\nline 2: rcet a 10,10 20x20  →  rect a 10,10 20x20\nwrote the mended scene to .*card\.reel\nok/);
    assert.ok(!fix.includes('```'));
    assert.equal(readFileSync(reel, 'utf8'), 'reel 200x100 2s\nrect a 10,10 20x20\nfade a 0s..1s\n');
    // a name given wins over the file's name
    assert.match((await callTool('tinyreel_build', { file: reel, name: 'other', voice: 'none' }, env)).content[0].text, /^wrote .*other\.svg/);
    // both, neither, a missing file, not a .reel, an empty file
    const err = async (a) => { const r = await callTool('tinyreel_build', a, env); assert.equal(r.isError, true); return r.content[0].text; };
    assert.match(await err({ file: reel, reel: 'reel 1x1 1s' }), /not both/);
    assert.match(await err({}), /missing "reel" \(the scene text\) or "file"/);
    assert.match(await err({ file: join(dir, 'nope.reel') }), /cannot read ".*nope\.reel" .*no such file/);
    assert.match(await err({ file: join(dir, 'x.txt') }), /must be a \.reel file/);
    writeFileSync(join(dir, 'empty.reel'), '\n');
    assert.match(await err({ file: join(dir, 'empty.reel') }), /empty\.reel is empty/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('mcp-file: the lines an edit takes out and puts in', async () => {
  const { changed } = await import('../tools/mcp-file.mjs');
  assert.deepEqual(changed('a\nb\nc', 'a\nB\nc\nd'), { out: ['b'], in: ['B', 'd'] });
  assert.deepEqual(changed('a\nb', 'a\nb'), { out: [], in: [] });
});

test('mcp: tinyreel_build applies edits to the last build of a name or to a file, in one call', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-edits-'));
  try {
    const reel = 'reel 200x100 2s\nrect a 10,10 20x20 fill=#f00\nfade a 0s..1s\n', out = join(dir, 'out');
    const call = (args) => ({ id: Math.random(), method: 'tools/call', params: { name: 'tinyreel_build', arguments: { voice: 'none', ...args } } });
    const [none, first, ok, twice, miss, both] = await session([
      { ...call({ name: 'x', edits: [{ old: 'a', new: 'b' }] }), id: 1 },
      { ...call({ name: 'card', reel }), id: 2 },
      { ...call({ name: 'card', edits: [{ old: 'fill=#f00', new: 'fill=#0af' }, { old: '0s..1s', new: '0s..1.5s' }] }), id: 3 },
      { ...call({ name: 'card', edits: [{ old: '10', new: '12' }] }), id: 4 },
      { ...call({ name: 'card', edits: [{ old: 'rect a 10,10 20x20 fill=#00f', new: 'x' }] }), id: 5 },
      { ...call({ name: 'card', reel, edits: [{ old: 'a', new: 'b' }] }), id: 6 },
    ], { TINYREEL_OUT: out });
    assert.equal(none.result.isError, true);
    assert.match(none.result.content[0].text, /no build of "x" in this session/);
    assert.match(first.result.content[0].text, /^wrote /);
    assert.match(ok.result.content[0].text, /^applied 2 edits\nwrote .*card\.svg/);
    assert.match(readFileSync(join(out, 'card.svg'), 'utf8'), /#0af/);
    assert.match(twice.result.content[0].text, /^edit 1: its old text occurs 3 times; add a nearby part/);
    assert.match(miss.result.content[0].text, /^edit 1: its old text is not in the scene; the closest line is line 2: rect a 10,10 20x20 fill=#0af\./, 'edits build on the last good build');
    assert.match(both.result.content[0].text, /not both/);
    // with a file: the file is changed, then built
    const f = join(dir, 'card.reel');
    writeFileSync(f, reel);
    const { callTool, applyEdits } = await import('../bin/tinyreel-mcp.js');
    const r = (await callTool('tinyreel_build', { file: f, edits: [{ old: '2s', new: '3s' }], voice: 'none' }, { TINYREEL_OUT: out })).content[0].text;
    assert.match(r, /^applied 1 edit to .*card\.reel\nwrote /);
    assert.match(readFileSync(f, 'utf8'), /^reel 200x100 3s\n/);
    assert.deepEqual(applyEdits('a b', []), { error: '"edits" must be a list of {old, new}, e.g. [{"old": "fill=#f00", "new": "fill=#0af"}]' });
    assert.deepEqual(applyEdits('a b', [{ old: 'a', new: '$&x' }]), { src: '$&x b' }, 'new text is taken as it is');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('mcp-demo: the page follows reel and edits to the scene before and after the change', async () => {
  const { scenes, page } = await import('../tools/mcp-demo.mjs');
  const run = { model: 'm', date: '2026-12-18', brief: 'make', edit: 'change', file: 'x.json', turns: [
    { phase: 'make', out: 10, cost: 0.001, calls: [{ name: 'tinyreel_build', args: { name: 'a', reel: 'reel 100x100 1s\nrect r 0,0 9x9 fill=#f00' }, reply: 'wrote a.svg' }] },
    { phase: 'change', out: 5, cost: 0.0005, calls: [{ name: 'tinyreel_build', args: { name: 'a', edits: [{ old: '#f00', new: '#0af' }] }, reply: 'applied 1 edit\nwrote a.svg' }] },
  ] };
  assert.deepEqual(scenes(run).map((s) => s.scene.split('\n')[1]), ['rect r 0,0 9x9 fill=#f00', 'rect r 0,0 9x9 fill=#0af']);
  const md = page(run);
  assert.match(md, /reel: 2 lines \(\[open\]\(https:\/\/muskec06\.github\.io\/tinyreel\/playground\/#z=/);
  assert.match(md, /edits: `"#f00"` → `"#0af"`/);
  assert.match(md, /\| change \| 1 \| 5 \| \$0\.0005 \|/);
  assert.match(md, /went out as `edits`/);
});

test('mcp fuzz finds: a JSON line that is not an object, a 1 MB word, a long error line', async () => {
  // `null` on a line once crashed the server (phase 95); now it is an invalid request and the next call is answered
  const answers = await new Promise((done, fail) => {
    const p = spawn(process.execPath, [SERVER], { stdio: ['pipe', 'pipe', 'inherit'] });
    let buf = '';
    const got = [];
    p.stdout.on('data', (d) => { buf += d; for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) got.push(JSON.parse(buf.slice(0, i))); if (got.length === 3) { p.kill(); done(got); } });
    p.on('error', fail);
    p.stdin.write('null\n[1,2]\n{"jsonrpc":"2.0","id":7,"method":"ping"}\n');
  });
  assert.deepEqual(answers.map((a) => a.error?.code ?? a.id), [-32600, -32600, 7]);
  const { callTool } = await import('../bin/tinyreel-mcp.js');
  const t = Date.now(), r = await callTool('tinyreel_check', { reel: 'x'.repeat(1 << 20) });
  assert.ok(Date.now() - t < 2000, 'did-you-mean skips names whose length is far off');
  assert.match(r.content[0].text, /^line 1: unknown command "x{100,}… \(1,048,\d{3} characters\)$/);
  assert.ok(r.content[0].text.length < 700);
});

test('mcp: a build longer than 30 s says what loads before the first sound (phase 113)', async () => {
  const { callTool } = await import('../bin/tinyreel-mcp.js');
  const { longScene } = await import('../tools/long-check.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-mcp-load-'));
  try {
    const long = await callTool('tinyreel_build', { reel: longScene(1), name: 'long', voice: 'none' }, { TINYREEL_OUT: dir });
    assert.match(long.content[0].text, /\nloading: first sound after [\d.]+ KB; [1-9]\d* repeated tracks written once, saving [\d.]+ KB\n/);
    const short = await callTool('tinyreel_build', { reel: 'reel 100x100 2s\nrect a 0,0 10x10', name: 'short', voice: 'none' }, { TINYREEL_OUT: dir });
    assert.doesNotMatch(short.content[0].text, /loading:/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
