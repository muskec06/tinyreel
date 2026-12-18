#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The CLI under bad input: every `tinyreel` command run with bad arguments in a temp folder (no arguments, unknown
// commands and flags, flags without values, missing, empty, binary, 5 MB and folder paths, the wrong kind of file,
// -o into a missing folder or onto the input, odd --lang/--sr/--voice). Counted: exit code 0 on an error, a stack
// trace in stderr (a crash), runs over 20 s, and files changed outside the temp folder (examples/, docs/gallery/).
//   node tools/cli-fuzz.mjs [--write]      (--write: bench/CLI-FUZZ.md; exit 1 on a crash, a wrong exit code, a hang or a stray write)
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..'), CLI = join(ROOT, 'bin/tinyreel.js');

/** [label, args, ok]: ok true when the run should succeed (exit 0), false when it must fail with a message. */
export function runs() {
  const r = [];
  const bad = (label, args) => r.push([label, args, false]);
  r.push(['no command (prints the help)', [], true]);
  bad('unknown command', ['bulid', 'a.reel']);
  for (const c of ['build', 'check', 'stats', 'audio', 'wav', 'vtt', 'tokens', 'share']) {
    bad(`${c}: no arguments`, [c]);
    bad(`${c}: missing file`, [c, 'missing.reel']);
    bad(`${c}: a folder`, [c, 'folder']);
    // tokens and share take any text file; a binary one is counted or linked as it is
    if (c === 'tokens' || c === 'share') r.push([`${c}: binary file`, [c, 'binary.bin'], true]); else bad(`${c}: binary file`, [c, 'binary.bin']);
  }
  for (const c of ['build', 'check']) {
    bad(`${c}: empty file`, [c, 'empty.reel']);
    bad(`${c}: 5 MB file`, [c, 'huge.reel']);
    bad(`${c}: an SVG as a scene`, [c, 'hello.svg']);
  }
  bad('build: -o without a value', ['build', 'hello.reel', '-o']);
  bad('build: --lang without a value', ['build', 'hello.reel', '--lang']);
  bad('build: --sr abc', ['build', 'hello.reel', '--sr', 'abc', '-o', 'x.svg']);
  bad('build: --sr 0', ['build', 'hello.reel', '--sr', '0', '-o', 'x.svg']);
  bad('build: --voice nope', ['build', 'hello.reel', '--voice', 'nope', '-o', 'x.svg']);
  bad('build: --lang zz on a scene without langs', ['build', 'hello.reel', '--lang', 'zz', '-o', 'x.svg']);
  bad('build: --reuse a missing file', ['build', 'hello.reel', '--reuse', 'missing.svg', '-o', 'x.svg']);
  bad('build: -o onto the input', ['build', 'hello.reel', '-o', 'hello.reel']);
  r.push(['build: -o into a missing folder', ['build', 'hello.reel', '-o', 'new/dir/x.svg'], true]);
  r.push(['build: an unknown flag', ['build', 'hello.reel', '--wat', '-o', 'y.svg'], false]);
  bad('stats: a .reel', ['stats', 'hello.reel']);
  bad('wav: a .reel', ['wav', 'hello.reel']);
  bad('vtt: a .reel', ['vtt', 'hello.reel']);
  bad('audio: a .reel as WAV', ['audio', 'hello.reel']);
  bad('audio: an SVG as WAV', ['audio', 'hello.svg']);
  bad('check --fix: a missing file', ['check', '--fix', 'missing.reel']);
  return r;
}

function snapshot(dir, m = new Map()) {
  for (const n of readdirSync(dir)) { const p = join(dir, n), s = statSync(p); if (s.isDirectory()) snapshot(p, m); else m.set(p, createHash('sha1').update(readFileSync(p)).digest('hex')); }
  return m;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const tmp = mkdtempSync(join(tmpdir(), 'tinyreel-cli-fuzz-'));
  mkdirSync(join(tmp, 'folder'));
  writeFileSync(join(tmp, 'empty.reel'), '');
  writeFileSync(join(tmp, 'binary.bin'), Buffer.from(Array.from({ length: 4096 }, (_, i) => (i * 37) % 256)));
  writeFileSync(join(tmp, 'huge.reel'), `reel 200x100 2s\n${'rect a 1,1 2x2\n'.repeat(350000)}`);
  copyFileSync(join(ROOT, 'examples/hello.reel'), join(tmp, 'hello.reel'));
  copyFileSync(join(ROOT, 'docs/gallery/hello.svg'), join(tmp, 'hello.svg'));
  const watch = () => new Map([...snapshot(join(ROOT, 'examples')), ...snapshot(join(ROOT, 'docs/gallery'))]), before = watch();
  const rows = [];
  for (const [label, args, ok] of runs()) {
    // each run starts from the same files, so one run's damage does not show up as the next one's error
    copyFileSync(join(ROOT, 'examples/hello.reel'), join(tmp, 'hello.reel'));
    copyFileSync(join(ROOT, 'docs/gallery/hello.svg'), join(tmp, 'hello.svg'));
    const t0 = Date.now(), p = spawnSync(process.execPath, [CLI, ...args], { cwd: tmp, encoding: 'utf8', timeout: 20000, env: { ...process.env, TINYREEL_VOICE: 'none', TINYREEL_VOICES: join(tmp, 'novoices') } });
    const ms = Date.now() - t0, err = `${p.stderr || ''}`, trace = /\n\s+at |node:internal/.test(err);
    const problem = p.error?.code === 'ETIMEDOUT' || p.signal ? 'over 20 s' : trace ? 'stack trace' : ok && p.status !== 0 ? `exit ${p.status}` : !ok && p.status === 0 ? 'exit 0 on an error' : '';
    // a run that should fail must leave its input as it was
    const hurt = !ok && (readFileSync(join(tmp, 'hello.reel'), 'utf8') !== readFileSync(join(ROOT, 'examples/hello.reel'), 'utf8') || readFileSync(join(tmp, 'hello.svg'), 'utf8') !== readFileSync(join(ROOT, 'docs/gallery/hello.svg'), 'utf8'));
    rows.push({ label, status: p.status, ms, problem: problem || (hurt ? 'input overwritten' : ''), said: (err.trim().split('\n')[0] || (p.stdout || '').trim().split('\n')[0] || '').slice(0, 120) });
  }
  const stray = [...watch()].filter(([f, h]) => before.get(f) !== h).map(([f]) => f.replace(ROOT + '/', ''));
  rmSync(tmp, { recursive: true, force: true });
  const bad = rows.filter((r) => r.problem);
  for (const r of bad) console.log(`${r.problem}: ${r.label} — ${r.said}`);
  for (const s of stray) console.log(`stray write: ${s}`);
  const line = `${rows.length} runs: ${rows.length - bad.length} as expected, ${bad.filter((r) => r.problem === 'stack trace').length} stack traces, ${bad.filter((r) => /^exit/.test(r.problem)).length} wrong exit codes, ${bad.filter((r) => r.problem === 'over 20 s').length} over 20 s, ${bad.filter((r) => r.problem === 'input overwritten').length} inputs overwritten; ${stray.length} files changed outside the temp folder`;
  console.log(line);
  if (process.argv.includes('--write')) writeFileSync(join(ROOT, 'bench/CLI-FUZZ.md'), `# The CLI under bad input

Generated by \`node tools/cli-fuzz.mjs --write\`: each \`tinyreel\` command run with bad arguments in a temp folder (TINYREEL_VOICE=none), 20 s each. A run that should fail must exit non-zero with a message, not a stack trace; nothing may change in examples/ or docs/gallery/.

${line}.

| run | exit | ms | first line said | problem |
|---|---:|---:|---|---|
${rows.map((r) => `| ${r.label} | ${r.status ?? '–'} | ${r.ms} | ${r.said.replace(/\|/g, '\\|').replace(/\/tmp\/tinyreel-cli-fuzz-\w+/g, '<tmp>')} | ${r.problem || 'none'} |`).join('\n')}
`);
  process.exit(bad.length || stray.length ? 1 : 0);
}
