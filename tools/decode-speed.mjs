#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How long the embedded decoder takes per gallery scene, and the plain-sum decoder it replaced (phase 61) as the
// reference its output is checked against (test/eval.test.js). Also the encoder's forward MDCT: plain sum (before
// phase 62, the reference for test/codeaudio.test.js) against the fold + DCT-IV in src/codeaudio.js.
//   node tools/decode-speed.mjs [--write]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { xmlToModel, decodeModel } from '../src/index.js';
import { mdct, encodeTrack, VOICE } from '../src/codeaudio.js';

/** The encoder's MDCT before phase 62: a plain sum over 2M windowed samples per coefficient (reference only). */
export function mdctPlain(x, M = 512) {
  const L = 8 * M, cos = new Float64Array(L), win = new Float64Array(2 * M);
  for (let i = 0; i < L; i++) cos[i] = Math.cos((2 * Math.PI * i) / L);
  for (let n = 0; n < 2 * M; n++) win[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * M));
  const pad = new Float64Array(x.length + 3 * M);
  pad.set(x, M);
  const F = Math.floor((pad.length - 2 * M) / M) + 1, out = [];
  for (let i = 0; i < F; i++) {
    const row = new Float64Array(M);
    for (let k = 0; k < M; k++) { const kk = 2 * k + 1; let s = 0; for (let n = 0; n < 2 * M; n++) s += win[n] * pad[i * M + n] * cos[((2 * n + 1 + M) * kk) % L]; row[k] = s; }
    out.push(row);
  }
  return out;
}

/** The decoder before phase 61: each inverse MDCT as a plain sum over the frame's coefficients (reference only). */
export function decodePlain(model) {
  const { sr, hop: M, samples: N } = model;
  const L = 8 * M, cosT = new Float32Array(L), win = new Float32Array(2 * M);
  for (let i = 0; i < L; i++) cosT[i] = Math.cos((2 * Math.PI * i) / L);
  for (let n = 0; n < 2 * M; n++) win[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * M));
  const mix = new Float32Array(N);
  let seed = 1;
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (const tr of model.tracks) {
    const F = tr.frames;
    if (!F) continue;
    // short[i] = S when frame i is S short blocks of M / S coefficients (bin m j + k = coefficient k of block j)
    const C = new Float32Array(F * M), main = new Uint8Array(F * M), short = new Uint8Array(F + 2), soff = [];
    for (const g of tr.groups) for (const c of g.cos) {
      const A = Math.pow(10, (g.gainDb + c.off) / 20), m = c.short ? M / c.short : M;
      if (c.short && c.frame >= 0 && c.frame < F) { short[c.frame] = c.short; soff[c.frame] = c.offs; }
      for (const [lo, vals] of c.runs) vals.forEach((q, j) => {
        const a = c.short ? Math.pow(10, (g.gainDb + c.offs[Math.floor((lo + j) / m)]) / 20) : A;
        if (q) { C[c.frame * M + lo + j] = Math.sign(q) * a * (Math.abs(q) / 9) ** 2; main[c.frame * M + lo + j] = 1; }
      });
    }
    seed = 1;
    for (const b of tr.bands) {
      const ks = b.knots;
      for (let i = 0; i < F; i++) {
        let d;
        if (i <= ks[0][0]) d = ks[0][1];
        else if (i >= ks[ks.length - 1][0]) d = ks[ks.length - 1][1];
        else { let k = 0; while (ks[k + 1][0] < i) k++; d = ks[k][1] + (ks[k + 1][1] - ks[k][1]) * (i - ks[k][0]) / (ks[k + 1][0] - ks[k][0]); }
        if (d <= -89) continue;
        const rms = Math.pow(10, d / 20) * 0.7, S = short[i];
        // in a short frame a band covers coefficients ceil(lo / S) … floor(hi / S) of every block
        if (S) { const m = M / S, o = soff[i], top = Math.max(...o); for (let j = 0; j < S; j++) { const g = rms * Math.pow(10, (o[j] - top) / 20); for (let k = Math.ceil(b.lo / S); k <= Math.floor(b.hi / S); k++) { const r = (rnd() * 2 - 1) * 1.7320508; if (!main[i * M + j * m + k]) C[i * M + j * m + k] += r * g; } } continue; }
        for (let bin = b.lo; bin <= b.hi; bin++) { const r = (rnd() * 2 - 1) * 1.7320508; if (!main[i * M + bin]) C[i * M + bin] += r * rms; }
      }
    }
    const out = new Float32Array((F + 2) * M), fr = new Float32Array(2 * M);
    // short blocks: sine window of 2m, hop m, block j at a + m j in the frame's span (a = (M - m) / 2);
    // a long frame next to a short one is flat where the short blocks need room (start and stop windows)
    const sw = (S) => { const m = M / S, w = new Float32Array(2 * m), c = new Float32Array(8 * m); for (let n = 0; n < 2 * m; n++) w[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * m)); for (let n = 0; n < 8 * m; n++) c[n] = Math.cos((2 * Math.PI * n) / (8 * m)); return { m, a: (M - m) / 2, w, c }; };
    for (let i = 0; i < F; i++) {
      if (short[i]) {
        const { m, a, w, c: cs } = sw(short[i]), f2 = new Float32Array(2 * m);
        for (let j = 0; j < short[i]; j++) {
          f2.fill(0);
          for (let k = 0; k < m; k++) { const c = C[i * M + j * m + k]; if (!c) continue; const kk = 2 * k + 1; for (let n = 0; n < 2 * m; n++) f2[n] += c * cs[((2 * n + 1 + m) * kk) % (8 * m)]; }
          for (let n = 0; n < 2 * m; n++) out[i * M + a + j * m + n] += w[n] * f2[n] * (2 / m);
        }
        continue;
      }
      fr.fill(0);
      let any = false;
      for (let k = 0; k < M; k++) {
        const c = C[i * M + k];
        if (!c) continue;
        any = true;
        const kk = 2 * k + 1;
        for (let n = 0; n < 2 * M; n++) fr[n] += c * cosT[((2 * n + 1 + M) * kk) % L];
      }
      let wl = win;
      if (any && ((i > 0 && short[i - 1]) || short[i + 1])) {
        wl = Float32Array.from(win);
        if (i > 0 && short[i - 1]) { const { m, a, w } = sw(short[i - 1]); for (let n = 0; n < M; n++) wl[n] = n < a ? 0 : n < a + m ? w[n - a] : 1; }
        if (short[i + 1]) { const { m, a, w } = sw(short[i + 1]); for (let n = 0; n < M; n++) wl[M + n] = n < a ? 1 : n < a + m ? w[m + n - a] : 0; }
      }
      if (any) for (let n = 0; n < 2 * M; n++) out[i * M + n] += wl[n] * fr[n] * (2 / M);
    }
    const off = Math.round(tr.at * sr), vol = tr.vol ?? 1;
    for (let n = 0; n < F * M; n++) { const j = off + n; if (j >= 0 && j < N) mix[j] += out[n + M] * vol; }
  }
  let peak = 0;
  for (const v of mix) peak = Math.max(peak, Math.abs(v));
  if (peak > 0.98) for (let n = 0; n < N; n++) mix[n] *= 0.98 / peak;
  return mix;
}

const median = (v) => v.slice().sort((a, b) => a - b)[Math.floor(v.length / 2)];
/** Milliseconds for f(model), median of 3. */
function time(f, m) { const t = []; for (let r = 0; r < 3; r++) { const a = performance.now(); f(m); t.push(performance.now() - a); } return median(t); }

if (import.meta.url === `file://${process.argv[1]}`) {
  const rows = [];
  for (const f of readdirSync('docs/gallery').filter((f) => /^[a-z0-9-]+\.svg$/.test(f)).sort()) {
    const m = xmlToModel(readFileSync(`docs/gallery/${f}`, 'utf8'));
    if (!m || !m.tracks.some((t) => t.frames)) continue;
    const secs = m.samples / m.sr, a = time(decodePlain, m), b = time(decodeModel, m);
    rows.push(`| ${f.replace('.svg', '')} | ${secs.toFixed(1)} s | ${Math.round(a)} ms | ${Math.round(b)} ms | ${(a / b).toFixed(1)}× |`);
  }
  const enc = [];
  for (const f of ['hello', 'jingle', 'passwords']) {
    const x = decodeModel(xmlToModel(readFileSync(`docs/gallery/${f}.svg`, 'utf8')));
    const a = time(mdctPlain, x), b = time(mdct, x), e = time((v) => encodeTrack(v, VOICE), x);
    enc.push(`| ${f} | ${(x.length / 22050).toFixed(1)} s | ${Math.round(a)} ms | ${Math.round(b)} ms | ${(a / b).toFixed(1)}× | ${Math.round(e)} ms |`);
  }
  const md = `# Decode speed\n\nGenerated by \`node tools/decode-speed.mjs --write\` (Node ${process.version}; times vary by machine, a phone is several times slower). The player decodes the whole sound before the first frame plays. Plain sum = the decoder before 0.62; FFT = an inverse MDCT through an N/2-point complex FFT (src/codeaudio.js). Median of 3.\n\n| scene | sound | plain sum | FFT | faster |\n|---|---:|---:|---:|---:|\n${rows.join('\n')}\n\n## Encoding\n\nThe encoder's forward MDCT (each long frame; the whole mixed sound of the scene, as one mono track): plain sum = before 0.63; FFT = fold to M samples, then the same DCT-IV. Encode = \`encodeTrack\` with the voice settings now (MDCT, short frames, choosing coefficients, noise bands).\n\n| scene | sound | MDCT plain sum | MDCT FFT | faster | encode now |\n|---|---:|---:|---:|---:|---:|\n${enc.join('\n')}\n`;
  if (process.argv.includes('--write')) writeFileSync('bench/DECODE-SPEED.md', md);
  console.log(md);
}
