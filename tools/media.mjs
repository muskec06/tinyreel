#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Showcase media for every docs/gallery/<name>.svg (D-011: built in CI, served from Pages, never committed):
//   media/<name>.mp4   frame-exact video with sound, about 1280 px wide
//   media/<name>.webp  silent looping preview, 640 px, 12 fps (quality, then fps and width, lowered until under 1.5 MB)
//   media/<name>.gif   fallback for places without WebP, 480 px, 10 fps
//   media/<name>.jpg   poster frame (the scene's poster=, else 1/3 of the way in)
//   media/index.json   sizes and durations
// A scene with voices fails when its MP4 peaks below -30 dB (ffmpeg volumedetect): narration nobody can hear.
// Usage: node tools/media.mjs [name...] [--fps 30] [--out media]
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const a = process.argv.slice(2);
const opt = (f, d) => { const i = a.indexOf(f); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
const fps = opt('--fps', '30'), out = opt('--out', 'media'), WEBP_BUDGET = 1.5 * 1024 * 1024;
const names = a.length ? a : readdirSync('docs/gallery').filter((f) => /^[\w.-]+\.svg$/.test(f) && !f.includes('.preview')).map((f) => f.slice(0, -4)).sort();

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { stdio: ['ignore', 'pipe', 'inherit'] });
  if (r.status !== 0) throw new Error(`${cmd} ${args.slice(0, 3).join(' ')}… exited ${r.status}`);
};
const size = (f) => (existsSync(f) ? statSync(f).size : 0);
/** Peak level of a file's sound in dB (ffmpeg volumedetect); -Infinity when it has none. */
const peakDb = (f) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vn', '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
  const m = /max_volume:\s*(-?[\d.]+|-inf) dB/.exec(r.stderr || '');
  return m && m[1] !== '-inf' ? +m[1] : -Infinity;
};
const QUIET_DB = -30;

mkdirSync(out, { recursive: true });
const index = [], over = [], quiet = [];
for (const name of names) {
  const svg = `docs/gallery/${name}.svg`, head = readFileSync(svg, 'utf8').slice(0, 600);
  const w = +/viewBox="0 0 ([\d.]+)/.exec(head)[1], dur = +/data-duration="([\d.]+)"/.exec(head)[1];
  const poster = +(/data-poster="([\d.]+)"/.exec(head) || [, dur / 3])[1], scale = (1280 / w).toFixed(3);
  const f = (ext) => join(out, `${name}.${ext}`);
  run('node', ['tools/render.mjs', svg, '-o', f('mp4'), '--fps', fps, '--scale', scale]);
  run('node', ['tools/render.mjs', svg, '-o', f('png'), '--still', String(poster), '--scale', scale]);
  run('ffmpeg', ['-loglevel', 'error', '-y', '-i', f('png'), '-q:v', '3', f('jpg')]);
  // busy scenes (waveforms, long scenes with many moving parts) cost more: step the quality, then fps and width, down until the WebP fits the budget
  for (const [q, r, w] of [[60, 12, 640], [45, 12, 640], [35, 10, 640], [25, 10, 640], [30, 8, 480], [20, 6, 480]]) {
    run('ffmpeg', ['-loglevel', 'error', '-y', '-i', f('mp4'), '-an', '-vf', `fps=${r},scale=${w}:-2:flags=lanczos`, '-loop', '0', '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', f('webp')]);
    if (size(f('webp')) <= WEBP_BUDGET) break;
  }
  run('ffmpeg', ['-loglevel', 'error', '-y', '-i', f('mp4'), '-an', '-filter_complex', 'fps=10,scale=480:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer', '-loop', '0', f('gif')]);
  spawnSync('rm', ['-f', f('png')]);
  const e = { name, duration: dur, mp4: size(f('mp4')), webp: size(f('webp')), gif: size(f('gif')), jpg: size(f('jpg')), peakDb: peakDb(f('mp4')) };
  if (e.webp > WEBP_BUDGET) over.push(`${name}.webp ${(e.webp / 1048576).toFixed(2)} MB`);
  if (/<track [^>]*kind="voice"/.test(readFileSync(svg, 'utf8')) && !(e.peakDb >= QUIET_DB)) quiet.push(`${name} (${e.peakDb} dB)`);
  if (!Number.isFinite(e.peakDb)) e.peakDb = null;
  index.push(e);
  console.log(`${name}: mp4 ${(e.mp4 / 1024).toFixed(0)} KB · webp ${(e.webp / 1024).toFixed(0)} KB · gif ${(e.gif / 1024).toFixed(0)} KB · ${dur}s · peak ${e.peakDb ?? 'silent'}${e.peakDb === null ? '' : ' dB'}`);
}
writeFileSync(join(out, 'index.json'), JSON.stringify(index, null, 1) + '\n');
if (over.length) { console.error(`over the WebP budget (1.5 MB): ${over.join(', ')}`); process.exitCode = 1; }
if (quiet.length) { console.error(`narrated but below ${QUIET_DB} dB: ${quiet.join(', ')}`); process.exitCode = 1; }
