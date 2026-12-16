#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Build every examples/*.reel into docs/gallery/: a full SVG (sound + player)
// and a looping preview SVG for README images. Existing voice tracks are reused,
// so rebuilding without espeak-ng keeps the voices.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { compile, voiceCache } from '../src/index.js';
import { espeakVoice, readWav } from '../src/node.js';

mkdirSync('docs/gallery', { recursive: true });
const index = [];
for (const f of readdirSync('examples').filter((f) => f.endsWith('.reel')).sort()) {
  const name = f.replace(/\.reel$/, ''), src = readFileSync(`examples/${f}`, 'utf8'), out = `docs/gallery/${name}.svg`;
  const reuse = existsSync(out) ? voiceCache(readFileSync(out, 'utf8')) : null;
  const full = await compile(src, { voice: espeakVoice, reuse, clip: async (p) => readWav(`examples/${p}`) });
  const prev = await compile(src, { preview: true, voice: null });
  writeFileSync(out, full.svg);
  writeFileSync(`docs/gallery/${name}.preview.svg`, prev.svg);
  const title = (src.match(/^#\s*(.+)$/m) || [, name])[1];
  index.push({ name, title, ...full.stats });
  console.log(`${name}: ${(full.stats.bytes / 1024).toFixed(1)} KB${full.warnings.length ? ` (${full.warnings.length} warnings)` : ''}`);
}
writeFileSync('docs/gallery/index.json', JSON.stringify(index, null, 1) + '\n');
