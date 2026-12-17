#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Build every examples/*.reel into docs/gallery/: a full SVG (sound + player)
// and a looping preview SVG for README images. Existing voice tracks are reused,
// so rebuilding without espeak-ng keeps the voices. Backend: TINYREEL_VOICE=espeak|piper|none
// (default: Piper if TINYREEL_PIPER_MODEL is set, else espeak-ng). TINYREEL_REVOICE=1 speaks every line again
// instead of reusing saved tracks (after an encoder change; needs the engines that made them).
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { compile, voiceCache, builtVoice } from '../src/index.js';
import { silentVoices } from './svg-check.mjs';
import { selectVoice, readWav } from '../src/node.js';

mkdirSync('docs/gallery', { recursive: true });
const v = selectVoice(process.env.TINYREEL_VOICE || undefined);
console.log(`voice backend: ${v.name} (${v.defaultVoice})`);
const index = [];
// every gallery voice can be reused by any scene with the same line (explain-reconstruction replays hello's)
const revoice = process.env.TINYREEL_REVOICE === '1';
const shared = revoice ? new Map() : new Map(readdirSync('docs/gallery').filter((f) => /^[\w.-]+\.svg$/.test(f) && !f.includes('.preview')).sort().flatMap((f) => [...voiceCache(readFileSync(`docs/gallery/${f}`, 'utf8'))]));
for (const f of readdirSync('examples').filter((f) => f.endsWith('.reel')).sort()) {
  const name = f.replace(/\.reel$/, ''), src = readFileSync(`examples/${f}`, 'utf8');
  // multilingual scenes (reel … langs=tr,de) also get <name>.<lang>.svg
  const langs = [null, ...((/^reel\b.*\blangs=([\w,-]+)/m.exec(src) || [])[1]?.split(',') ?? [])];
  for (const lang of langs) {
    const id = lang ? `${name}.${lang}` : name, out = `docs/gallery/${id}.svg`;
    const reuse = revoice ? new Map() : new Map([...shared, ...(existsSync(out) ? voiceCache(readFileSync(out, 'utf8')) : [])]);
    // A gallery voiced by Piper stays Piper when rebuilt on a machine without it (tracks are reused).
    const old = existsSync(out) && builtVoice(readFileSync(out, 'utf8')), kept = v.name !== 'piper' && old && old.startsWith('piper:') && old;
    const full = await compile(src, { lang: lang ?? undefined, voice: kept ? null : v.voice, defaultVoice: kept || v.defaultVoice, voiceFor: kept ? () => kept : v.voiceFor, reuse, clip: async (p, o = {}) => readWav(`examples/${p}`, o.sr), image: async (p) => `data:image/${p.split('.').pop()};base64,${readFileSync(`examples/${p}`).toString('base64')}`, shot: async (p) => readFileSync(`examples/${p}`, 'utf8') });
    const prev = await compile(src, { lang: lang ?? undefined, preview: true, voice: null, image: async (p) => `data:image/${p.split('.').pop()};base64,${readFileSync(`examples/${p}`).toString('base64')}`, shot: async (p) => readFileSync(`examples/${p}`, 'utf8') });
    // a new voice line that no engine spoke would ship as silence (countdown did, phases 31-46): stop before writing
    const quiet = silentVoices(full.svg);
    if (quiet.length) {
      console.error(`${id}: no voice engine spoke "${quiet[0]}"${quiet.length > 1 ? ` and ${quiet.length - 1} more line(s)` : ''} (backend: ${v.name}). The gallery is voiced by Piper: pip install piper-tts, get en_US-ljspeech-medium.onnx (+ .json) from rhasspy/piper-voices, then TINYREEL_PIPER_MODEL=/path/en_US-ljspeech-medium.onnx npm run build`);
      process.exit(1);
    }
    writeFileSync(out, full.svg);
    writeFileSync(`docs/gallery/${id}.preview.svg`, prev.svg);
    const title = (src.match(/^#\s*(.+)$/m) || [, name])[1];
    index.push({ name: id, title, ...full.stats });
    console.log(`${id}: ${(full.stats.bytes / 1024).toFixed(1)} KB${full.warnings.length ? ` (${full.warnings.length} warnings)` : ''}`);
  }
}
writeFileSync('docs/gallery/index.json', JSON.stringify(index, null, 1) + '\n');
