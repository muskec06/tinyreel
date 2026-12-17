// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How close a decoded sound is to its source: the measures behind bench/SFX-FIDELITY.md, bench/QUALITY.md and the
// listening page (playground/listen.html). No Node imports: the browser loads this file as it is.
import { SR, HOP as M, HITS, VOICE, mdct, encodeTrack, decodeModel, trackToXml, sfx, drums, notes, chord, SFX_NAMES } from '../src/index.js';

/**
 * Mean absolute band-energy difference in dB (see header). Frames whose loudest band is below −50 dB, or more than
 * 40 dB below the loudest band of the whole signal, are skipped (since 0.61: a quiet frame before an onset, which
 * holds only the first samples of the attack under its window tail, no longer counts like a loud one).
 */
export function bandError(a, b) {
  const A = mdct(a), B = mdct(b), rows = [];
  for (let i = 0; i < Math.min(A.length, B.length); i++) {
    const ea = [], eb = [];
    for (let j = 0; j < 32; j++) {
      let x = 0, y = 0;
      for (let k = j * 16; k < j * 16 + 16; k++) { x += A[i][k] ** 2; y += B[i][k] ** 2; }
      ea.push(10 * Math.log10(x + 1e-10)); eb.push(10 * Math.log10(y + 1e-10));
    }
    rows.push([ea, eb, Math.max(...ea)]);
  }
  const loudest = Math.max(-Infinity, ...rows.map((r) => r[2]));
  let sum = 0, n = 0;
  for (const [ea, eb, top] of rows) {
    if (top < -50 || top < loudest - 40) continue;
    for (let j = 0; j < 32; j++) if (ea[j] > top - 40) { sum += Math.abs(ea[j] - eb[j]); n++; }
  }
  return n ? sum / n : 0;
}

const dbs = (x) => 10 * Math.log10(x + 1e-20);
/** Mean square of x[a..b). */
const ms = (x, a, b) => { let e = 0; for (let i = Math.max(0, a); i < b; i++) e += x[i] * x[i]; return e / Math.max(1, b - a); };
/** The loudest 5 ms window (mean square) in x[a..b), in steps of 1 ms. */
function loudest(x, a, b, sr) {
  const w = Math.round(0.005 * sr), s = Math.max(1, Math.round(0.001 * sr));
  let m = 0;
  for (let i = a; i + w <= b; i += s) m = Math.max(m, ms(x, i, i + w));
  return m;
}

/**
 * Compare a source with its decoded copy. `pre` and `post` are the samples of silence put before and after the
 * sound. Returns dB: err (band error), peak (decoded − source peak), echo (loudest 5 ms in the 30 ms before the
 * onset, against the source's loudest 5 ms), tail (mean level of the silence after the sound, same reference).
 */
export function measure(src, dec, pre, post, sr = SR) {
  const n = Math.min(src.length, dec.length), top = loudest(src, 0, n, sr);
  const peak = (x) => x.slice(0, n).reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  return {
    err: bandError(src.slice(0, n), dec.slice(0, n)),
    peak: 20 * Math.log10(peak(dec) / peak(src)),
    echo: dbs(loudest(dec, pre - Math.round(0.03 * sr), pre, sr)) - dbs(top),
    tail: dbs(ms(dec, n - post, n)) - dbs(top),
  };
}

/** A sound with 0.3 s of silence before and 0.4 s after it. */
export function padded(x, sr = SR) {
  const pre = Math.round(0.3 * sr), post = Math.round(0.4 * sr), out = new Float32Array(pre + x.length + post);
  out.set(x, pre);
  return { x: out, pre, post };
}

const WAVES = ['sine', 'tri', 'square', 'saw', 'bell'];
/** Every sound kind as the compiler makes it: [name, pcm, encoder options]. */
export function sounds(hits = HITS, tonal = VOICE, short = true) {
  const rows = [];
  for (const n of SFX_NAMES) rows.push([`sfx ${n}`, sfx(n), { preset: 'speech', knot: 1, short, ...hits }]);
  for (const h of ['k', 's', 'h']) rows.push([`drums ${h}`, drums(h, 0.5), { preset: 'speech', knot: 1, short, ...hits }]);
  rows.push(['drums khsh (bar)', drums('khsh', 0.25, 2), { preset: 'speech', knot: 1, short, ...hits }]);
  for (const w of WAVES) rows.push([`notes ${w}`, notes(['C4', 'E4', 'G4', 'C5'], 0.25, w, 0.4), { preset: 'speech', short, ...tonal }]);
  rows.push(['tone C4+E4+G4 sine', chord('C4+E4+G4', 1, 'sine', 0.45), { preset: 'speech', short, ...tonal }]);
  return rows;
}

/** Encode a sound as the compiler does (with silence around it), decode it, measure: { x, y, bytes, ...measure }. */
export function roundTrip(pcm, opts) {
  const { x, pre, post } = padded(pcm), tr = encodeTrack(x, opts);
  const y = decodeModel({ sr: SR, hop: M, samples: x.length, tracks: [{ ...tr, at: 0, vol: 1 }] }).slice(0, x.length);
  return { x, y, bytes: trackToXml(tr).length, secs: pcm.length / SR, ...measure(x, y, pre, post) };
}
