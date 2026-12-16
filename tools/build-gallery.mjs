#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Build every examples/*.reel into docs/gallery/: a full SVG (sound + player)
// and a looping preview SVG for README images. Existing voice tracks are reused,
// so rebuilding without espeak-ng keeps the voices. Backend: TINYREEL_VOICE=espeak|piper|none
// (default: Piper if TINYREEL_PIPER_MODEL is set, else espeak-ng).
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { compile, voiceCache, builtVoice } from '../src/index.js';
import { selectVoice, readWav } from '../src/node.js';

mkdirSync('docs/gallery', { recursive: true });
const v = selectVoice(process.env.TINYREEL_VOICE || undefined);
console.log(`voice backend: ${v.name} (${v.defaultVoice})`);
const index = [];
for (const f of readdirSync('examples').filter((f) => f.endsWith('.reel')).sort()) {
  const name = f.replace(/\.reel$/, ''), src = readFileSync(`examples/${f}`, 'utf8'), out = `docs/gallery/${name}.svg`;
  const reuse = existsSync(out) ? voiceCache(readFileSync(out, 'utf8')) : null;
  // A gallery voiced by Piper stays Piper when rebuilt on a machine without it (tracks are reused).
  const old = existsSync(out) && builtVoice(readFileSync(out, 'utf8')), kept = v.name !== 'piper' && old && old.startsWith('piper:') && old;
  const full = await compile(src, { voice: kept ? null : v.voice, defaultVoice: kept || v.defaultVoice, reuse, clip: async (p) => readWav(`examples/${p}`) });
  const prev = await compile(src, { preview: true, voice: null });
  writeFileSync(out, full.svg);
  writeFileSync(`docs/gallery/${name}.preview.svg`, prev.svg);
  const title = (src.match(/^#\s*(.+)$/m) || [, name])[1];
  index.push({ name, title, ...full.stats });
  console.log(`${name}: ${(full.stats.bytes / 1024).toFixed(1)} KB${full.warnings.length ? ` (${full.warnings.length} warnings)` : ''}`);
}
writeFileSync('docs/gallery/index.json', JSON.stringify(index, null, 1) + '\n');
