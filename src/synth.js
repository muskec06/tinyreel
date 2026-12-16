// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Procedural sounds: named effects and musical notes, rendered at 16 kHz.

import { SR } from './codeaudio.js';

const NOTE = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };

/** "A4" -> 440, "C#5" -> 554.4, "Eb3" -> 155.6; plain numbers are Hz. */
export function noteHz(n) {
  if (/^\d+(\.\d+)?$/.test(n)) return +n;
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(n);
  if (!m) throw new Error(`bad note "${n}" (use C4, F#3, Bb5 or Hz)`);
  const semi = NOTE[m[1].toUpperCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (m[3] - 4) * 12;
  return 440 * 2 ** (semi / 12);
}

const WAVES = {
  sine: (p) => Math.sin(2 * Math.PI * p),
  tri: (p) => 1 - 4 * Math.abs(((p + 0.25) % 1) - 0.5),
  square: (p) => (p % 1 < 0.5 ? 0.6 : -0.6),
  saw: (p) => ((p % 1) * 2 - 1) * 0.6,
  bell: (p) => Math.sin(2 * Math.PI * p) * 0.6 + Math.sin(2 * Math.PI * p * 2.76) * 0.25 + Math.sin(2 * Math.PI * p * 5.4) * 0.15,
};

/** One note with a short attack and exponential release. */
export function tone(hz, dur, wave = 'sine', vol = 0.5) {
  const f = WAVES[wave];
  if (!f) throw new Error(`unknown wave "${wave}" (${Object.keys(WAVES).join(', ')})`);
  const n = Math.round((dur + 0.25) * SR), out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR, env = Math.min(1, t / 0.01) * (t < dur ? 1 : Math.exp(-(t - dur) * 18)) * Math.exp(-t * 1.5);
    out[i] = f(hz * t) * env * vol;
  }
  return out;
}

/** A sequence of notes, one every `step` seconds. "-" is a rest. */
export function notes(list, step, wave = 'tri', vol = 0.4) {
  const parts = list.map((n) => (n === '-' ? null : tone(noteHz(n), step * 0.9, wave, vol)));
  const n = Math.round((list.length * step + 0.3) * SR), out = new Float32Array(n);
  parts.forEach((p, k) => { if (!p) return; const o = Math.round(k * step * SR); for (let i = 0; i < p.length && o + i < n; i++) out[o + i] += p[i]; });
  return out;
}

function noise(seed) { let s = seed; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2147483648 - 1; }; }

const SFX = {
  chime: () => mixAt([[tone(880, 0.05, 'bell', 0.5), 0], [tone(1318.5, 0.05, 'bell', 0.35), 0.09]]),
  beep: () => tone(1000, 0.12, 'square', 0.35),
  pop: () => { const n = Math.round(0.12 * SR), o = new Float32Array(n); for (let i = 0; i < n; i++) { const t = i / SR; o[i] = Math.sin(2 * Math.PI * (300 + 900 * Math.exp(-t * 40)) * t) * Math.exp(-t * 35) * 0.7; } return o; },
  click: () => { const r = noise(7), n = Math.round(0.05 * SR), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = r() * Math.exp(-i / SR * 160) * 0.6 + Math.sin(2 * Math.PI * 2200 * i / SR) * Math.exp(-i / SR * 90) * 0.3; return o; },
  whoosh: () => { const r = noise(3), n = Math.round(0.6 * SR), o = new Float32Array(n); let lp = 0; for (let i = 0; i < n; i++) { const t = i / SR, a = 0.02 + 0.25 * Math.sin(Math.PI * t / 0.6); lp += a * (r() - lp); o[i] = lp * Math.sin(Math.PI * t / 0.6) * 1.6; } return o; },
  success: () => notes(['C5', 'E5', 'G5', 'C6'], 0.09, 'bell', 0.4),
  error: () => notes(['E4', 'C4'], 0.16, 'square', 0.3),
};
export const SFX_NAMES = Object.keys(SFX);

function mixAt(parts) {
  const n = Math.max(...parts.map(([p, t]) => p.length + Math.round(t * SR))), out = new Float32Array(n);
  for (const [p, t] of parts) { const o = Math.round(t * SR); for (let i = 0; i < p.length; i++) out[o + i] += p[i]; }
  return out;
}

export function sfx(name) {
  const f = SFX[name];
  if (!f) throw new Error(`unknown sfx "${name}" (${SFX_NAMES.join(', ')})`);
  return f();
}
