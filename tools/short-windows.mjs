#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Short windows for attacks, prototyped outside src/ (spec/proposals/short-windows.md).
// The codec's frame (hop M = 512) spreads the quantisation error of the frame that holds an attack over its whole
// window, so clicks and snares get pre-echo. Block switching, as in the published MDCT codecs: a frame that holds an
// attack is coded as S short MDCTs (hop m = M / S) placed in the middle of its span; the long frames next to it use
// start and stop windows that are flat where the short blocks need room, so time-domain aliasing still cancels.
// Written from that description. The quantiser is a model of today's (q9 ladder, peak in whole dB, kMax strongest
// within relDb, no noise fill), the same for long and short frames, so the two can be compared fairly.
//   node tools/short-windows.mjs [--write]
import { writeFileSync } from 'node:fs';
import { SR, HOP, HITS, VOICE, encodeTrack, decodeModel } from '../src/index.js';
import { sounds, padded, measure } from './sfx-fidelity.mjs';

const tableCache = new Map();
/** Cosine table and sine window for an MDCT of N coefficients (2N samples). */
function tables(N) {
  if (!tableCache.has(N)) {
    const cos = new Float64Array(N * 2 * N), win = new Float64Array(2 * N);
    for (let k = 0; k < N; k++) for (let n = 0; n < 2 * N; n++) cos[k * 2 * N + n] = Math.cos((Math.PI / N) * (n + 0.5 + N / 2) * (k + 0.5));
    for (let n = 0; n < 2 * N; n++) win[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * N));
    tableCache.set(N, { cos, win });
  }
  return tableCache.get(N);
}

/** MDCT of 2N windowed samples (x from offset o, window w) → N coefficients. */
function fwd(x, o, w, N) {
  const { cos } = tables(N), out = new Float64Array(N), seg = new Float64Array(2 * N);
  for (let n = 0; n < 2 * N; n++) seg[n] = (x[o + n] ?? 0) * w[n];
  for (let k = 0; k < N; k++) { let s = 0; const r = k * 2 * N; for (let n = 0; n < 2 * N; n++) s += seg[n] * cos[r + n]; out[k] = s; }
  return out;
}

/** Inverse MDCT of N coefficients, windowed by w and added into y from offset o. */
function inv(c, y, o, w, N) {
  const { cos } = tables(N);
  for (let n = 0; n < 2 * N; n++) {
    let s = 0;
    for (let k = 0; k < N; k++) if (c[k]) s += c[k] * cos[k * 2 * N + n];
    if (o + n >= 0 && o + n < y.length) y[o + n] += (2 / N) * s * w[n];
  }
}

/**
 * The long window of a frame, from the kinds of its neighbours: its left half is a stop shape when the frame before
 * is short, its right half a start shape when the frame after is short (flat 1, a short sine slope, then 0).
 */
function longWindow(M, S, prevShort, nextShort) {
  const m = M / S, a = (M - m) / 2, w = new Float64Array(2 * M), { win } = tables(M), ws = tables(m).win;
  for (let n = 0; n < M; n++) w[n] = !prevShort ? win[n] : n < a ? 0 : n < a + m ? ws[n - a] : 1;
  for (let n = 0; n < M; n++) w[M + n] = !nextShort ? win[M + n] : n < a ? 1 : n < a + m ? ws[m + n - a] : 0;
  return w;
}

/** Frames that hold an attack: a short block in the frame's middle much louder than the blocks before it. */
export function attacks(x, M = HOP, S = 8, ratio = 10, floor = 1e-6) {
  const m = M / S, a = (M - m) / 2, F = Math.ceil(x.length / M) + 1, out = new Uint8Array(F);
  const e = (o) => { let s = 0; for (let i = o; i < o + m; i++) s += (x[i - M] ?? 0) ** 2; return s / m; }; // x is unpadded: frame f starts at (f - 1) M
  for (let f = 0; f < F; f++) {
    const o = f * M + a;
    let before = e(o - 2 * m) + e(o - m);
    for (let j = 0; j < S + 1; j++) { const v = e(o + j * m); if (v > floor && v > ratio * (before / 2 + floor)) { out[f] = 1; break; } before = e(o + j * m - m) + v; }
  }
  return out;
}

/**
 * Rebuild a signal of n samples from coefficients: frames[f] is one Float64Array of M (long) or S arrays of M / S
 * (short; isShort[f] set). Frame f starts at sample (f - 1) M, as in src/codeaudio.js.
 */
export function rebuild(frames, isShort, n, M = HOP, S = 8) {
  const m = M / S, a = (M - m) / 2, y = new Float64Array(n + 3 * M);
  frames.forEach((blocks, f) => {
    if (isShort[f]) blocks.forEach((c, j) => inv(c, y, f * M + a + j * m, tables(m).win, m));
    else inv(blocks[0], y, f * M, longWindow(M, S, !!isShort[f - 1], !!isShort[f + 1]), M);
  });
  return y.subarray(M, M + n);
}

/** Quantise a block in place, today's way: peak in whole dB, q = round(9 √(|c|/A)), kMax strongest within relDb. */
function quantise(blocks, kMax, relDb) {
  const peaks = blocks.map((b) => { const p = b.reduce((m, v) => Math.max(m, Math.abs(v)), 0); return p > 0 ? 10 ** (Math.round(20 * Math.log10(p)) / 20) : 0; });
  const cand = [];
  blocks.forEach((b, j) => b.forEach((v, k) => { if (peaks[j] && Math.abs(v) >= peaks[j] * 10 ** (relDb / 20)) cand.push([Math.abs(v), j, k]); }));
  cand.sort((p, q) => q[0] - p[0]);
  const keep = new Set(cand.slice(0, kMax).map(([, j, k]) => j * 1e4 + k));
  return blocks.map((b, j) => Array.from(b).map((v, k) => {
    if (!keep.has(j * 1e4 + k)) return 0;
    const q = Math.min(9, Math.round(9 * Math.sqrt(Math.abs(v) / peaks[j])));
    return { q: Math.sign(v) * q, c: Math.sign(v) * peaks[j] * (q / 9) ** 2 };
  }));
}

/** Text of a frame in the candidate form (bins as today; a short frame names S and one offset per block). */
function frameText(qblocks, short) {
  const flat = qblocks.flatMap((b) => Array.from(b, (v) => (v ? v.q : 0)));
  const runs = []; let i = 0;
  while (i < flat.length) {
    if (!flat[i]) { i++; continue; }
    let j = i; const v = [];
    while (j < flat.length && (flat[j] || flat.slice(j, j + 3).some((u) => u))) { v.push(flat[j]); j++; }
    while (v.length && !v.at(-1)) v.pop();
    runs.push(`${i}:${v.join(',')}`); i = j;
  }
  const offs = short ? `${qblocks.map(() => -12).join(',')}" short="${qblocks.length}` : '-3';
  return `<cosine at="0.000s" gainOffsetDb="${offs}" bins="${runs.join(' ')}"/>`;
}

/**
 * Encode and decode x with the prototype. useShort false = long frames only (the same quantiser), so the
 * difference is the windows. Returns { y, bytes, shortFrames }.
 */
export function codec(x, { kMax = 128, relDb = -50, useShort = true, quant = true, M = HOP, S = 8 } = {}) {
  const m = M / S, a = (M - m) / 2, F = Math.ceil(x.length / M) + 1;
  const isShort = useShort ? attacks(x, M, S) : new Uint8Array(F);
  const y = new Float64Array(x.length + 3 * M), pad = new Float64Array(x.length + 3 * M);
  pad.set(x, M);
  let bytes = 0;
  for (let f = 0; f < F; f++) {
    const o = f * M;
    let blocks, shape;
    if (isShort[f]) {
      const ws = tables(m).win;
      blocks = Array.from({ length: S }, (_, j) => fwd(pad, o + a + j * m, ws, m));
      shape = (cs) => cs.forEach((c, j) => inv(c, y, o + a + j * m, ws, m));
    } else {
      const w = longWindow(M, S, !!isShort[f - 1], !!isShort[f + 1]);
      blocks = [fwd(pad, o, w, M)];
      shape = (cs) => inv(cs[0], y, o, w, M);
    }
    if (!quant) { shape(blocks); continue; }
    const qb = quantise(blocks, kMax, relDb);
    bytes += frameText(qb, !!isShort[f]).length + 1;
    shape(qb.map((b) => Float64Array.from(b, (v) => (v ? v.c : 0))));
  }
  return { y: Float32Array.from(y.subarray(M, M + x.length)), bytes, shortFrames: isShort.reduce((s, v) => s + v, 0) };
}

/** Pre-echo that backward masking does not hide: the loudest 5 ms from 30 to 6 ms before the onset, against the loudest 5 ms. */
export function earlyEcho(src, dec, pre, sr = SR) {
  const w = Math.round(0.005 * sr), loud = (x, a, b) => { let m = 0; for (let i = Math.max(0, a); i + w <= b; i += Math.round(sr / 1000)) { let e = 0; for (let j = i; j < i + w; j++) e += x[j] * x[j]; m = Math.max(m, e); } return m; };
  return 10 * Math.log10(loud(dec, pre - Math.round(0.03 * sr), pre - Math.round(0.006 * sr)) + 1e-20) - 10 * Math.log10(loud(src, 0, src.length) + 1e-20);
}

/** Today's codec as built, for reference. */
function today(x, opts) {
  const tr = encodeTrack(x, opts);
  return decodeModel({ sr: SR, hop: HOP, samples: x.length, tracks: [{ ...tr, at: 0, vol: 1 }] }).slice(0, x.length);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rows = [], f = (v) => (v < -99 ? '< −99' : `${v >= 0 ? '+' : ''}${v.toFixed(1)}`);
  for (const [name, pcm, opts] of sounds().filter(([n]) => /^(sfx|drums)/.test(n))) {
    const { x, pre, post } = padded(pcm), secs = x.length / SR;
    const ty = today(x, opts), t = measure(x, ty, pre, post), L = codec(x, { useShort: false }), S8 = codec(x);
    const l = measure(x, L.y, pre, post), s = measure(x, S8.y, pre, post), ee = (y) => f(earlyEcho(x, y, pre));
    rows.push(`| ${name} | ${f(t.echo)} | ${f(l.echo)} | ${f(s.echo)} dB | ${ee(ty)} | ${ee(L.y)} | ${ee(S8.y)} dB | ${l.err.toFixed(2)} → ${s.err.toFixed(2)} dB | ${Math.round(L.bytes / secs).toLocaleString('en')} → ${Math.round(S8.bytes / secs).toLocaleString('en')} | ${S8.shortFrames} |`);
  }
  let voice = 'Voice: set TINYREEL_PIPER_MODEL to add a Piper voice row.\n';
  if (process.env.TINYREEL_PIPER_MODEL) {
    const { fresh } = await import('./speech-sweep.mjs'), { compare } = await import('./voice-fidelity.mjs');
    const x = (await fresh(SR))[0], o = { kMax: VOICE.kMax, relDb: VOICE.relDb }, L = codec(x, { ...o, useShort: false }), S8 = codec(x, o);
    const l = compare(x, L.y), s = compare(x, S8.y), secs = x.length / SR;
    voice = `| voice (hello, Piper) | SNR ${l.snr.toFixed(1)} → ${s.snr.toFixed(1)} dB | band error ${l.err.toFixed(2)} → ${s.err.toFixed(2)} dB | ${Math.round(L.bytes / secs).toLocaleString('en')} → ${Math.round(S8.bytes / secs).toLocaleString('en')} B/s | ${S8.shortFrames} short frames |\n`;
    voice = `Voice, prototype long only → with short windows (64 coefficients within 45 dB):\n\n| sound | SNR | band error | bytes | short |\n|---|---|---|---|---|\n${voice}`;
  }
  const md = `# Short windows for attacks (prototype)\n\nGenerated by \`node tools/short-windows.mjs --write\` (spec/proposals/short-windows.md). Each sfx and drum sound as in bench/SFX-FIDELITY.md. The prototype quantises like today's codec (q9, peak in whole dB, ${HITS.kMax} strongest within ${HITS.relDb} dB) but without noise fill, once with long frames only and once with frames that hold an attack coded as 8 short MDCTs of 64 coefficients (one peak per short block). Band error as tools/quality.mjs measures it since 0.61 (frames more than 40 dB below the loudest skipped). Pre-echo: the loudest 5 ms in the 30 ms before the onset against the sound's loudest 5 ms; early: the same from 30 to 6 ms before (the last few ms before an attack are masked by it).\n\n` +
    `| sound | pre-echo today | long | short | early today | long | short | band error long → short | B/s long → short | short frames |\n|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n${rows.join('\n')}\n\n${voice}`;
  if (process.argv.includes('--write')) writeFileSync('bench/SHORT-WINDOWS.md', md);
  console.log(md);
}
