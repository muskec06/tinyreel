// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Node-only helpers: WAV I/O and the espeak-ng voice backend.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { SR } from './codeaudio.js';

/** Read a 16-bit PCM or 32-bit float WAV; returns mono Float32Array resampled to 16 kHz. */
export function readWav(buf) {
  if (typeof buf === 'string') buf = readFileSync(buf);
  if (buf.toString('ascii', 0, 4) !== 'RIFF') throw new Error('not a WAV file');
  let p = 12, fmt, data;
  while (p + 8 <= buf.length) {
    const id = buf.toString('ascii', p, p + 4), n = buf.readUInt32LE(p + 4);
    if (id === 'fmt ') fmt = { code: buf.readUInt16LE(p + 8), ch: buf.readUInt16LE(p + 10), rate: buf.readUInt32LE(p + 12), bits: buf.readUInt16LE(p + 22) };
    if (id === 'data') data = buf.subarray(p + 8, p + 8 + Math.min(n, buf.length - p - 8));
    p += 8 + n + (n & 1);
  }
  if (!fmt || !data) throw new Error('WAV without fmt/data');
  const bps = fmt.bits / 8, frames = Math.floor(data.length / (bps * fmt.ch)), mono = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    let s = 0;
    for (let c = 0; c < fmt.ch; c++) {
      const o = (i * fmt.ch + c) * bps;
      s += fmt.bits === 16 ? data.readInt16LE(o) / 32768 : fmt.bits === 32 && fmt.code === 3 ? data.readFloatLE(o) : fmt.bits === 8 ? (data[o] - 128) / 128 : data.readInt32LE(o) / 2147483648;
    }
    mono[i] = s / fmt.ch;
  }
  return resample(mono, fmt.rate, SR);
}

/** Linear-interpolation resampler with a crude box pre-filter when downsampling. */
export function resample(x, from, to) {
  if (from === to) return x;
  let src = x;
  if (from > to) {
    const k = Math.max(1, Math.round(from / to)), y = new Float32Array(x.length);
    let acc = 0;
    for (let i = 0; i < x.length; i++) { acc += x[i] - (i >= k ? x[i - k] : 0); y[i] = acc / k; }
    src = y;
  }
  const n = Math.floor((src.length * to) / from), out = new Float32Array(n);
  for (let i = 0; i < n; i++) { const p = (i * from) / to, j = Math.floor(p), f = p - j; out[i] = (src[j] ?? 0) * (1 - f) + (src[j + 1] ?? 0) * f; }
  return out;
}

export function writeWav(path, pcm, rate = SR) {
  const b = Buffer.alloc(44 + pcm.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + pcm.length * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(pcm.length * 2, 40);
  for (let i = 0; i < pcm.length; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(pcm[i] * 32767))), 44 + i * 2);
  writeFileSync(path, b);
}

let espeak;
export function hasEspeak() {
  if (espeak === undefined) { try { execFileSync('espeak-ng', ['--version'], { stdio: 'ignore' }); espeak = true; } catch { espeak = false; } }
  return espeak;
}

/** espeak-ng voice backend: trimmed, peak-normalised speech at 16 kHz, or null if unavailable. */
export async function espeakVoice(text, { voice = 'en-us', rate = 150 } = {}) {
  if (!hasEspeak()) return null;
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-'));
  try {
    const f = join(dir, 'v.wav');
    execFileSync('espeak-ng', ['-v', voice, '-s', String(rate), '-w', f, '--', text]);
    let x = readWav(f), a = 0, b = x.length - 1, peak = 0;
    while (a < b && Math.abs(x[a]) < 1e-3) a++;
    while (b > a && Math.abs(x[b]) < 1e-3) b--;
    x = x.slice(a, b + 1);
    for (const v of x) peak = Math.max(peak, Math.abs(v));
    if (peak > 0) for (let i = 0; i < x.length; i++) x[i] *= 0.8 / peak;
    return x;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
