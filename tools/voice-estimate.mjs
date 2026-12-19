// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How close is the voice estimate (estimateSpeech, used when there is no voice engine) to the Piper voice? Every
// voice track of the gallery (docs/gallery/*.svg, built with Piper en_US-ljspeech-medium) carries its text and its
// length in frames; this compares them with the estimate and with the old rule (0.3 s + 0.36 s a word, before D-137).
//   node tools/voice-estimate.mjs [--check]   (--check fails if the mean error grows past 0.26 s)
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { estimateSpeech } from '../src/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), DIR = join(ROOT, 'docs/gallery');
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const rows = [];
for (const f of readdirSync(DIR).filter((f) => f.endsWith('.svg') && !f.includes('.preview.')).sort()) {
  for (const [t] of readFileSync(join(DIR, f), 'utf8').matchAll(/<track [^>]*kind="voice"[^>]*/g)) {
    const get = (k) => (t.match(new RegExp(` ${k}="([^"]*)"`)) || [])[1];
    if (!/ljspeech/.test(get('voice') || '') || !+get('frames')) continue;
    rows.push({ scene: f.slice(0, -4), text: unesc(get('text')), piper: (+get('frames') * 512) / 22050 });
  }
}
const old = (t) => 0.3 + t.split(/\s+/).length * 0.36;
const stats = (fn) => {
  const e = rows.map((r) => fn(r.text) - r.piper), abs = e.map(Math.abs);
  return { mean: abs.reduce((a, b) => a + b, 0) / e.length, bias: e.reduce((a, b) => a + b, 0) / e.length, short: Math.min(...e), long: Math.max(...e), under: e.filter((x) => x < -0.5).length };
};
const show = (name, s) => `| ${name} | ${s.mean.toFixed(3)} s | ${s.bias >= 0 ? '+' : ''}${s.bias.toFixed(3)} s | ${s.short.toFixed(2)} s | +${s.long.toFixed(2)} s | ${s.under} |`;
const now = stats(estimateSpeech);
console.log(`${rows.length} voice lines from ${new Set(rows.map((r) => r.scene)).size} gallery scenes against Piper\n`);
console.log('| rule | mean error | bias | most short | most long | lines > 0.5 s short |\n| --- | ---: | ---: | ---: | ---: | ---: |');
console.log(show('estimateSpeech (D-137)', now));
console.log(show('old: 0.3 s + 0.36 s a word', stats(old)));
if (process.argv.includes('--check') && !(now.mean <= 0.26)) { console.error(`mean error ${now.mean.toFixed(3)} s is past 0.26 s`); process.exit(1); }
