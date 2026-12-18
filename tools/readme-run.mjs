#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The README runs as written: every command in the fenced bash/sh blocks of README.md, AGENTS.md and docs/*.md runs
// in a fresh copy of this repository's tracked files (node_modules linked from here, so no network), and every relative
// link in README.md, AGENTS.md and docs/*.md points to a file, and its #anchor to a heading.
// Commands that need a network, root, a key or another program are listed as skipped, with the reason.
//   node tools/readme-run.mjs [--write]   (--write: bench/README-RUN.md)
import { execSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const ROOT = resolve('.'), DOCS = ['README.md', 'AGENTS.md', ...readdirSync('docs').filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`)];
const SKIP = [
  [/^git clone|npm install$/, 'the tool makes its own copy of the repository (no network)'],
  [/^sudo |^pipx |^pip /, 'installs system software'],
  [/^base=|^curl |^mkdir -p ~|huggingface/, 'downloads a voice (network)'],
  [/^claude mcp add/, 'registers the server with Claude Code (another program)'],
];
const has = (cmd) => spawnSync('sh', ['-c', `command -v ${cmd}`]).status === 0;

// commands: one per line of a bash/sh block, comments cut, continuation lines joined
const commands = [];
for (const doc of DOCS) {
  let on = false, buf = '';
  for (const line of readFileSync(doc, 'utf8').split('\n')) {
    if (/^```(bash|sh)\s*$/.test(line)) { on = true; continue; }
    if (on && /^```/.test(line)) { on = false; continue; }
    if (!on) continue;
    const l = line.replace(/\s+#\s.*$/, '').replace(/^#.*$/, '').trimEnd();
    if (!l.trim()) continue;
    buf += l.replace(/\\$/, ' ');
    if (!/\\$/.test(l)) { commands.push({ doc, cmd: buf.trim() }); buf = ''; }
  }
}

// the copy: tracked files only, this checkout's node_modules, the files a command expects the reader to have
const tmp = mkdtempSync(join(tmpdir(), 'tinyreel-readme-')), repo = join(tmp, 'tinyreel');
// the tracked files as they are now (uncommitted edits included), so check.sh catches a broken command before the commit
for (const f of execSync('git ls-files -z', { encoding: 'utf8' }).split('\0').filter((f) => f && existsSync(f))) { mkdirSync(dirname(join(repo, f)), { recursive: true }); copyFileSync(f, join(repo, f)); }
symlinkSync(join(ROOT, 'node_modules'), join(repo, 'node_modules'));
copyFileSync(join(repo, 'examples/hello.reel'), join(repo, 'my-scene.reel'));
copyFileSync(join(repo, 'examples/hello.reel'), join(repo, 'scene.reel'));
const env = { ...process.env, TINYREEL_VOICE: process.env.TINYREEL_VOICE || 'none' };
spawnSync(process.execPath, ['bin/tinyreel.js', 'build', 'scene.reel', '-o', 'scene.svg'], { cwd: repo, env }); // docs/EMBED.md starts from a built scene.svg
const rows = [];
for (const { doc, cmd } of commands) {
  const skip = SKIP.find(([re]) => re.test(cmd));
  if (skip) { rows.push({ doc, cmd, res: 'skipped', why: skip[1] }); continue; }
  if (/tools\/render\.mjs/.test(cmd) && !has('ffmpeg')) { rows.push({ doc, cmd, res: 'skipped', why: 'needs ffmpeg' }); continue; }
  if (/ voice\.wav/.test(cmd) && !existsSync(join(repo, 'voice.wav'))) spawnSync(process.execPath, ['bin/tinyreel.js', 'wav', 'out/hello.svg', '-o', 'voice.wav'], { cwd: repo, env });
  const t0 = Date.now(), r = spawnSync('bash', ['-c', cmd], { cwd: repo, env, encoding: 'utf8', timeout: 180000 });
  const outs = [...cmd.matchAll(/(?:-o|>)\s+(\S+)/g)].map((m) => m[1]), missing = outs.filter((f) => !existsSync(join(repo, f)) || !statSync(join(repo, f)).size);
  const ok = r.status === 0 && !missing.length;
  rows.push({ doc, cmd, res: ok ? 'pass' : 'fail', why: ok ? `${((Date.now() - t0) / 1000).toFixed(1)} s${outs.length ? `, made ${outs.join(', ')}` : ''}` : r.status !== 0 ? `exit ${r.status}: ${(r.stderr || r.stdout || '').trim().split('\n').pop().slice(0, 90)}` : `no ${missing.join(', ')}` });
}
rmSync(tmp, { recursive: true, force: true });

// links: relative targets exist, anchors match a heading (GitHub's slugs)
const slug = (h) => h.trim().toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const anchors = (f) => { const seen = {}; return new Set(readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '').split('\n').filter((l) => /^#{1,6}\s/.test(l)).map((l) => { const s = slug(l.replace(/^#+\s*/, '')); const n = seen[s] = (seen[s] ?? -1) + 1; return n ? `${s}-${n}` : s; })); };
const files = DOCS;
const links = [];
for (const f of files) {
  const text = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const m of text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    const [path, hash] = href.split('#'), target = path ? resolve(dirname(f), decodeURIComponent(path)) : resolve(f);
    if (!target.startsWith(ROOT)) continue;
    let why = '';
    if (!existsSync(target)) why = 'no such file';
    else if (hash && /\.md$/.test(target) && !anchors(target).has(hash.toLowerCase())) why = `no heading #${hash}`;
    links.push({ f, href, why });
  }
}
const badLinks = links.filter((l) => l.why), badRuns = rows.filter((r) => r.res === 'fail');
for (const r of badRuns) console.error(`  ${r.doc}: ${r.cmd}: ${r.why}`);
for (const l of badLinks) console.error(`  ${l.f}: (${l.href}) ${l.why}`);
const ran = rows.filter((r) => r.res !== 'skipped').length;
console.log(`readme run: ${ran} commands run, ${badRuns.length} fail, ${rows.length - ran} skipped; ${links.length} relative links, ${badLinks.length} broken`);
if (process.argv.includes('--write')) {
  const esc = (s) => String(s).replace(/\|/g, '\\|');
  writeFileSync('bench/README-RUN.md', `# The README runs as written\n\nMade by \`node tools/readme-run.mjs --write\`. Every command in the \`bash\`/\`sh\` blocks of README.md, AGENTS.md and docs/*.md, run in a fresh copy of the tracked files (uncommitted edits included; \`my-scene.reel\` and \`scene.reel\` are copies of examples/hello.reel (scene.reel is built once to \`scene.svg\`), \`voice.wav\` is made from out/hello.svg; voice: none). Pass: exit 0 and every file named after \`-o\` or \`>\` exists and is not empty.\n\n| Doc | Command | Result | Detail |\n|---|---|---|---|\n${rows.map((r) => `| ${r.doc} | \`${esc(r.cmd)}\` | ${r.res === 'fail' ? '**fail**' : r.res} | ${esc(r.why)} |`).join('\n')}\n\n${ran} commands run, ${badRuns.length} fail, ${rows.length - ran} skipped.\n\nLinks: ${links.length} relative links in ${files.length} files (README.md, AGENTS.md, docs/*.md), ${badLinks.length} broken${badLinks.length ? ':\n\n' + badLinks.map((l) => `- ${l.f}: \`${l.href}\` (${l.why})`).join('\n') : '.'}\n`);
}
process.exit(badRuns.length || badLinks.length ? 1 : 0);
