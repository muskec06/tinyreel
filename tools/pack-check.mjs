#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Package check before release: the package as npm would ship it, installed in an empty project, works there.
// npm pack → npm install <tarball> (offline: the package has no dependencies) in a fresh folder, then from it:
// the CLI builds and fixes, the MCP server answers (tools/list, build with reel, rebuild with edits, build with file,
// check with fix), and every relative import in the packed .js/.mjs files resolves to a packed file.
//   node tools/pack-check.mjs [--write]      (--write: bench/PACK.md; exit 1 when a check fails)
import { execFileSync, spawn } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const npm = (args, cwd) => execFileSync('npm', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 120000 });

/** Relative imports in a JS source (static and dynamic) that do not resolve to a file in the same tree. */
export function unresolved(file, src) {
  const specs = [...src.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*)['"](\.{1,2}\/[^'"]+)['"]/g)].map((m) => m[1]);
  return specs.filter((s) => !existsSync(resolve(dirname(file), s)));
}

/** Start the installed MCP server, send messages one per line, collect the answers that have an id. */
function mcp(bin, messages, env, cwd) {
  return new Promise((done, fail) => {
    const p = spawn(process.execPath, [bin], { cwd, env: { ...process.env, ...env }, stdio: ['pipe', 'pipe', 'inherit'] });
    const want = messages.filter((m) => m.id !== undefined).length, got = [];
    let buf = '';
    const timer = setTimeout(() => { p.kill(); fail(new Error('the MCP server did not answer in 60 s')); }, 60000);
    p.stdout.on('data', (d) => {
      buf += d;
      for (let i; (i = buf.indexOf('\n')) >= 0; buf = buf.slice(i + 1)) got.push(JSON.parse(buf.slice(0, i)));
      if (got.length === want) { clearTimeout(timer); p.kill(); done(got); }
    });
    p.on('error', fail);
    for (const m of messages) p.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const t0 = Date.now(), tmp = mkdtempSync(join(tmpdir(), 'tinyreel-pack-')), checks = [];
  const check = async (name, f) => { try { const note = await f(); checks.push({ name, ok: true, note: note || '' }); } catch (e) { checks.push({ name, ok: false, note: String(e.message).split('\n')[0].slice(0, 160) }); } };
  let info;
  try {
    info = JSON.parse(npm(['pack', '--pack-destination', tmp, '--json'], ROOT))[0];
    const app = join(tmp, 'app'), pkg = join(app, 'node_modules', 'tinyreel');
    execFileSync('mkdir', ['-p', app]);
    npm(['init', '-y'], app);
    await check('installs offline in an empty project', () => { npm(['install', '--offline', '--no-audit', '--no-fund', join(tmp, info.filename)], app); return `${readdirSync(join(app, 'node_modules')).filter((n) => !n.startsWith('.')).length} package in node_modules, no dependencies`; });
    const bin = (n) => join(app, 'node_modules', '.bin', n);
    copyFileSync(join(ROOT, 'examples/hello.reel'), join(app, 'hello.reel'));
    await check('`tinyreel build` (no voice)', () => {
      execFileSync(bin('tinyreel'), ['build', 'hello.reel', '-o', 'hello.svg', '--no-voice'], { cwd: app, stdio: 'pipe', timeout: 60000 });
      const svg = readFileSync(join(app, 'hello.svg'), 'utf8');
      if (!/<script>/.test(svg) || !/<audio-code/.test(svg)) throw new Error('the SVG has no player or no <audio-code>');
      return `hello.svg, ${(svg.length / 1024).toFixed(1)} KB`;
    });
    await check('`tinyreel check --fix`', () => {
      writeFileSync(join(app, 'typo.reel'), 'reel 200x100 2s\nrcet a 10,10 20x20\n');
      execFileSync(bin('tinyreel'), ['check', '--fix', 'typo.reel'], { cwd: app, stdio: 'pipe', timeout: 60000 });
      if (!/^rect a /m.test(readFileSync(join(app, 'typo.reel'), 'utf8'))) throw new Error('the typo was not fixed');
      return 'rcet → rect';
    });
    const out = join(app, 'out'), reel = 'reel 200x100 2s\nrect a 10,10 20x20 fill=#f00\nfade a 0s..1s\n';
    writeFileSync(join(app, 'card.reel'), reel);
    let answers = [];
    await check('MCP server answers over stdio', async () => {
      const call = (id, name, args) => ({ id, method: 'tools/call', params: { name, arguments: args } });
      answers = await mcp(bin('tinyreel-mcp'), [
        { id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'pack-check', version: '0' } } },
        { id: 2, method: 'tools/list' },
        call(3, 'tinyreel_build', { name: 'a', reel, voice: 'none' }),
        call(4, 'tinyreel_build', { name: 'a', edits: [{ old: '#f00', new: '#0af' }], voice: 'none' }),
        call(5, 'tinyreel_build', { file: 'card.reel', voice: 'none' }),
        call(6, 'tinyreel_check', { reel: 'reel 200x100 2s\nrcet a 10,10 20x20\n', fix: true }),
      ], { TINYREEL_OUT: out }, app);
      return `${answers.length} answers`;
    });
    const text = (id) => answers.find((a) => a.id === id)?.result?.content?.[0]?.text ?? '';
    await check('MCP: five tools listed', () => { const n = answers.find((a) => a.id === 2)?.result?.tools?.map((t) => t.name) ?? []; if (n.length !== 5) throw new Error(`tools: ${n.join(', ')}`); return n.join(', '); });
    await check('MCP: build with `reel`', () => { if (!/^wrote /.test(text(3))) throw new Error(text(3)); return 'a.svg'; });
    await check('MCP: rebuild with `edits`', () => { if (!/^applied 1 edit\nwrote /.test(text(4)) || !/#0af/.test(readFileSync(join(out, 'a.svg'), 'utf8'))) throw new Error(text(4)); return 'applied 1 edit'; });
    await check('MCP: build with `file`', () => { if (!/^wrote .*card\.svg/.test(text(5))) throw new Error(text(5)); return 'card.svg'; });
    await check('MCP: check with `fix`', () => { if (!/^fixed 1 line:/.test(text(6))) throw new Error(text(6)); return 'fixed 1 line'; });
    await check('every relative import resolves inside the package', () => {
      const bad = [];
      for (const f of info.files.map((x) => x.path).filter((p) => /\.(m?js)$/.test(p))) { const full = join(pkg, f); for (const s of unresolved(full, readFileSync(full, 'utf8'))) bad.push(`${f} → ${s}`); }
      if (bad.length) throw new Error(bad.join('; '));
      return `${info.files.filter((x) => /\.(m?js)$/.test(x.path)).length} script files`;
    });
  } finally { rmSync(tmp, { recursive: true, force: true }); }
  const secs = ((Date.now() - t0) / 1000).toFixed(1), failed = checks.filter((c) => !c.ok);
  for (const c of checks) console.log(`${c.ok ? 'ok  ' : 'FAIL'} ${c.name}${c.note ? ` (${c.note})` : ''}`);
  console.log(`pack: ${info.files.length} files, ${(info.size / 1024).toFixed(1)} KB packed, ${(info.unpackedSize / 1024).toFixed(1)} KB unpacked; ${checks.length - failed.length} of ${checks.length} checks pass in ${secs} s`);
  if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'bench/PACK.md'), `# Package check

Generated by \`node tools/pack-check.mjs --write\`: \`npm pack\`, then \`npm install --offline <tarball>\` in an empty project (the package has no dependencies), and from there the CLI, the MCP server over stdio and a scan of the packed scripts' relative imports.

**${info.name} ${info.version}:** ${info.files.length} files, ${(info.size / 1024).toFixed(1)} KB packed, ${(info.unpackedSize / 1024).toFixed(1)} KB unpacked.

| check | result |
|---|---|
${checks.map((c) => `| ${c.name} | ${c.ok ? 'pass' : '**fail**'}${c.note ? `: ${c.note.replace(/\|/g, '\\|')}` : ''} |`).join('\n')}

| packed file | bytes |
|---|---:|
${info.files.map((f) => `| ${f.path} | ${f.size.toLocaleString('en')} |`).join('\n')}
`);
  process.exit(failed.length ? 1 : 0);
}
