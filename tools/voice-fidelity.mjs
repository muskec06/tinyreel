#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How close is an encoded voice to the original, and does the codec add sound that was not there?
// Speaks the voice lines of four gallery scenes fresh with Piper (with 0.4 s of real silence around each line),
// encodes them as the compiler does (VOICE: 64 coefficients, noise level every frame), decodes, and compares with the original:
//   SNR (waveform), band error (tools/quality.mjs), level in the silences, level in the pauses inside speech,
//   and 4-8 kHz energy against the original (more = hiss added).
// Variants show where a difference comes from: without the noise bands, and with more coefficients.
//   TINYREEL_PIPER_MODEL=…/en_US-ljspeech-medium.onnx node tools/voice-fidelity.mjs [--write] [--wav out/listen]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SR, SR_SMALL, HOP as M, VOICE, mdct, encodeTrack, decodeModel, trackToXml, limitPeaks } from '../src/index.js';
import { VOICE_DB } from '../src/compile.js';
import { writeWav, resample } from '../src/node.js';
import { fresh, SCENES } from './speech-sweep.mjs';
import { bandError } from './quality.mjs';

const FR = 512, dbs = (x) => 10 * Math.log10(x + 1e-20);
const rms = (x, a, b) => { let e = 0; for (let i = a; i < b; i++) e += x[i] * x[i]; return e / Math.max(1, b - a); };

function decode(tr, n, sr = SR) {
  return decodeModel({ sr, hop: M, samples: n, tracks: [{ ...tr, at: 0, vol: 1 }] }).slice(0, n);
}

/** Energy between lo and hi Hz over the whole signal (MDCT bins) of x sampled at sr. */
function bandEnergy(x, lo, hi, sr = SR) {
  let e = 0; const C = mdct(x), k0 = Math.round(lo / (sr / 2 / M)), k1 = Math.min(M, Math.round(hi / (sr / 2 / M)));
  for (const r of C) for (let k = k0; k < k1; k++) e += r[k] * r[k];
  return e;
}

export function compare(orig, dec) {
  const n = Math.min(orig.length, dec.length);
  let s = 0, d = 0;
  for (let i = 0; i < n; i++) { s += orig[i] ** 2; d += (orig[i] - dec[i]) ** 2; }
  // 32 ms frames: "silence" = original below -60 dBFS, "pause" = between -60 and -40 dBFS (gaps, breaths, tails)
  const sil = { o: [], d: [] }, pau = { o: [], d: [] };
  for (let a = 0; a + FR <= n; a += FR) {
    const lo = dbs(rms(orig, a, a + FR)), ld = dbs(rms(dec, a, a + FR));
    if (lo < -60) { sil.o.push(lo); sil.d.push(ld); } else if (lo < -40) { pau.o.push(lo); pau.d.push(ld); }
  }
  const mean = (v) => (v.length ? v.reduce((p, q) => p + q, 0) / v.length : NaN);
  return {
    snr: dbs(s) - dbs(d), err: bandError(orig.slice(0, n), dec.slice(0, n)),
    silence: [mean(sil.o), mean(sil.d), sil.o.length], pause: [mean(pau.o), mean(pau.d), pau.o.length],
    hiss: dbs(bandEnergy(dec.slice(0, n), 4000, 8000)) - dbs(bandEnergy(orig.slice(0, n), 4000, 8000)),
  };
}

/** The original Piper rate. */
export const FULL = 22050;

/**
 * One voice (at FULL Hz) built at sr: resampled to sr, encoded as built (VOICE), decoded, brought back to FULL
 * and compared there, so energy a 16 kHz build cannot carry counts as lost. bytes = track XML at sr.
 */
export function atRate(x, sr) {
  const v = sr === FULL ? x : resample(x, FULL, sr), tr = encodeTrack(v, VOICE), y0 = decode(tr, v.length, sr);
  const y = sr === FULL ? y0 : resample(y0, sr, FULL), n = Math.min(x.length, y.length), a = x.slice(0, n), b = y.slice(0, n);
  const lvl = (lo, hi) => dbs(bandEnergy(b, lo, hi, FULL)) - dbs(bandEnergy(a, lo, hi, FULL));
  let s = 0, d = 0;
  for (let i = 0; i < n; i++) { s += a[i] ** 2; d += (a[i] - b[i]) ** 2; }
  return { snr: dbs(s) - dbs(d), err: bandError(a, b), mid: lvl(4000, 8000), high: lvl(8000, 11025), bytes: trackToXml(tr, {}, sr).length };
}

export const VARIANTS = [
  ['before phase 53 (noise level every 4 frames)', (x) => encodeTrack(x, { preset: 'speech' })],
  ['speech preset, noise bands off', (x) => ({ ...encodeTrack(x, { preset: 'speech' }), bands: [] })],
  ['speech preset, noise level every frame', (x) => encodeTrack(x, { preset: 'speech', knot: 1 })],
  ['before phase 68: 64 coefficients, -45 dB, noise every frame, no peak limiter', (x) => encodeTrack(x, VOICE)],
  ['music preset (48 coefficients)', (x) => encodeTrack(x, { preset: 'music' })],
  ['96 coefficients, -50 dB, noise every frame', (x) => encodeTrack(x, { kMax: 96, relDb: -50, knot: 1 })],
  ['as built: the same, peaks limited for VOICE_DB first (D-078)', (x) => encodeTrack(limitPeaks(x, SR, VOICE_DB), VOICE)],
];

if (import.meta.url === `file://${process.argv[1]}`) {
  const spoken = await fresh();
  if (!spoken) { console.error('set TINYREEL_PIPER_MODEL (Piper) to compare against original voices'); process.exit(1); }
  // real silence around the speech, as between lines in a scene
  const pad = Math.round(0.4 * SR), voices = spoken.map((v) => { const x = new Float32Array(v.length + 2 * pad); x.set(v, pad); return x; });
  const a = process.argv, wi = a.indexOf('--wav'), wavDir = wi > 0 ? a[wi + 1] : null;
  if (wavDir) mkdirSync(wavDir, { recursive: true });
  const rows = [];
  for (const [name, enc] of VARIANTS) {
    const r = voices.map((x, i) => {
      const y = decode(enc(x), x.length);
      if (wavDir && i === 0) writeWav(join(wavDir, `${SCENES[0]}-${['before', 'no-noise', 'knot1', 'as-built', 'music', 'k96', 'limited'][VARIANTS.findIndex(([n]) => n === name)]}.wav`), y);
      return compare(x, y);
    });
    const m = (f) => r.reduce((p, q) => p + f(q), 0) / r.length;
    rows.push(`| ${name} | ${m((q) => q.snr).toFixed(1)} dB | ${m((q) => q.err).toFixed(2)} dB | ${m((q) => q.silence[0]).toFixed(0)} → ${m((q) => q.silence[1]).toFixed(0)} dBFS | ${m((q) => q.pause[0]).toFixed(0)} → ${m((q) => q.pause[1]).toFixed(0)} dBFS | ${m((q) => q.hiss) >= 0 ? '+' : ''}${m((q) => q.hiss).toFixed(1)} dB |`);
  }
  if (wavDir) writeWav(join(wavDir, `${SCENES[0]}-original.wav`), voices[0]);
  // the sample rate: the same lines spoken at Piper's own 22,050 Hz, built at 16 kHz and at 22,050 Hz
  const full = (await fresh(FULL)).map((v) => { const p = Math.round(0.4 * FULL), x = new Float32Array(v.length + 2 * p); x.set(v, p); return x; });
  const secs = full.reduce((p, x) => p + x.length / FULL, 0), rates = [];
  for (const sr of [SR_SMALL, FULL]) {
    const r = full.map((x) => atRate(x, sr)), m = (f) => r.reduce((p, q) => p + f(q), 0) / r.length;
    if (wavDir) writeWav(join(wavDir, `${SCENES[0]}-at-${sr}.wav`), resample(decode(encodeTrack(resample(full[0], FULL, sr), VOICE), Math.floor(full[0].length * sr / FULL), sr), sr, FULL), FULL);
    rates.push(`| ${sr.toLocaleString('en')} Hz | ${m((q) => q.snr).toFixed(1)} dB | ${m((q) => q.err).toFixed(2)} dB | ${m((q) => q.mid).toFixed(1)} dB | ${m((q) => q.high) < -60 ? 'lost' : `${m((q) => q.high).toFixed(1)} dB`} | ${(r.reduce((p, q) => p + q.bytes, 0) / secs / 1024).toFixed(1)} KB/s |`);
  }
  if (wavDir) writeWav(join(wavDir, `${SCENES[0]}-original-${FULL}.wav`), full[0], FULL);
  const md = `# Voice fidelity against the original\n\nGenerated by \`node tools/voice-fidelity.mjs --write\` (needs Piper). The voice lines of ${SCENES.join(', ')} are spoken fresh by Piper (en_US-ljspeech-medium) with 0.4 s of silence around each scene's lines, encoded, decoded and compared with that original. Means over the four. Piper varies a little between runs, so numbers move by about 0.3 dB from one run to the next.\n\n` +
    `- SNR: waveform signal-to-error (higher = closer; noise filling lowers it by design, it is not phase-true).\n- Band error: tools/quality.mjs (lower = closer spectrum; since 0.61 frames more than 40 dB below the loudest are skipped).\n- Silence: level where the original is below −60 dBFS, original → decoded; a rise is sound the codec added.\n- Pauses: frames between −60 and −40 dBFS (gaps between words, breaths, tails), original → decoded.\n- 4–8 kHz: decoded energy above 4 kHz against the original (+ = hiss added, − = dull).\n\n` +
    `| encoding | SNR | band error | silence | pauses | 4–8 kHz |\n|---|---:|---:|---:|---:|---:|\n${rows.join('\n')}\n\n` +
    `## Sample rate\n\nThe same lines spoken at Piper's own ${FULL.toLocaleString('en')} Hz, built as above at each rate (\`tinyreel build --sr\`) and compared at ${FULL.toLocaleString('en')} Hz, so what a rate cannot carry counts as lost. 8–11 kHz is the decoded level there against the original.\n\n` +
    `| build rate | SNR | band error | 4–8 kHz | 8–11 kHz | voice size |\n|---|---:|---:|---:|---:|---:|\n${rates.join('\n')}\n`;
  if (a.includes('--write')) writeFileSync('bench/VOICE-FIDELITY.md', md);
  console.log(md);
}
