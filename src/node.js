// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Node-only helpers: WAV I/O and the voice backends (espeak-ng, Piper).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';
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

/** Trim silence at both ends and peak-normalise to 0.8. */
export function tidyVoice(x) {
  let a = 0, b = x.length - 1, peak = 0;
  while (a < b && Math.abs(x[a]) < 1e-3) a++;
  while (b > a && Math.abs(x[b]) < 1e-3) b--;
  x = x.slice(a, b + 1);
  for (const v of x) peak = Math.max(peak, Math.abs(v));
  if (peak > 0) for (let i = 0; i < x.length; i++) x[i] *= 0.8 / peak;
  return x;
}

function withTmp(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-'));
  try { return fn(join(dir, 'v.wav')); } finally { rmSync(dir, { recursive: true, force: true }); }
}

/** espeak-ng voice backend: trimmed, peak-normalised speech at 16 kHz, or null if unavailable. */
export async function espeakVoice(text, { voice = 'en-us', rate = 150 } = {}) {
  if (!hasEspeak()) return null;
  return withTmp((f) => {
    execFileSync('espeak-ng', ['-v', voice, '-s', String(rate), '-w', f, '--', text]);
    return tidyVoice(readWav(f));
  });
}

/**
 * Piper (neural, offline) voice backend. `voice="piper:<name>"` picks <name>.onnx next to the
 * default model (or a path); any other voice name uses the default model.
 * env: TINYREEL_PIPER_MODEL (default .onnx), TINYREEL_PIPER (binary, default "piper").
 * run(bin, args, input) is injectable for tests; it must write the WAV named after "-f".
 */
export function piperVoice({ env = process.env, run = (bin, args, input) => execFileSync(bin, args, { input, stdio: ['pipe', 'ignore', 'pipe'] }) } = {}) {
  const bin = env.TINYREEL_PIPER || 'piper', model = env.TINYREEL_PIPER_MODEL;
  const resolveModel = (voice) => {
    const name = voice && voice.startsWith('piper:') ? voice.slice(6) : null;
    if (!name) return model;
    if (/[\\/]|\.onnx$/.test(name)) return name;
    return model ? join(dirname(model), `${name}.onnx`) : `${name}.onnx`;
  };
  return async (text, { voice, rate = 150 } = {}) => {
    const m = resolveModel(voice);
    if (!m) return null;
    return withTmp((f) => {
      run(bin, ['-m', m, '-f', f, '--length-scale', (150 / rate).toFixed(3)], text);
      return tidyVoice(readWav(f));
    });
  };
}

/** Voice name stored in tracks for a Piper model path: "piper:en_US-ljspeech-medium". */
export const piperName = (model) => `piper:${basename(model).replace(/\.onnx$/, '')}`;

let piperOk;
function hasPiper(env) {
  if (piperOk === undefined) { try { execFileSync(env.TINYREEL_PIPER || 'piper', ['--help'], { stdio: 'ignore' }); piperOk = true; } catch { piperOk = false; } }
  return piperOk;
}

/**
 * Pick a voice backend: "piper" | "espeak" | "none" | undefined (auto: Piper if
 * TINYREEL_PIPER_MODEL is set and the binary runs, else espeak-ng if installed, else none).
 * Returns { name, voice, defaultVoice } for compile(src, { voice, defaultVoice }).
 */
export function selectVoice(want, { env = process.env, has = { piper: () => hasPiper(env), espeak: hasEspeak }, run } = {}) {
  const piperReady = () => !!env.TINYREEL_PIPER_MODEL && has.piper();
  const name = want || (piperReady() ? 'piper' : has.espeak() ? 'espeak' : 'none');
  if (name === 'piper') {
    if (!env.TINYREEL_PIPER_MODEL) throw new Error('--voice piper needs TINYREEL_PIPER_MODEL=/path/to/voice.onnx');
    // piper:<model> voices go to Piper, plain espeak names (voice=tr, voice=en-gb) to espeak-ng
    const piper = piperVoice({ env, run }), dir = dirname(env.TINYREEL_PIPER_MODEL);
    const models = (() => { try { return readdirSync(dir).filter((f) => f.endsWith('.onnx')).sort(); } catch { return []; } })();
    const voiceFor = (lang) => { const m = models.find((f) => f.startsWith(`${lang}_`)); return m ? piperName(m) : lang; };
    return { name, voice: (t, o = {}) => (String(o.voice ?? '').startsWith('piper:') ? piper(t, o) : espeakVoice(t, o)), defaultVoice: piperName(env.TINYREEL_PIPER_MODEL), voiceFor };
  }
  if (name === 'espeak') return { name, voice: espeakVoice, defaultVoice: 'en-us', voiceFor: (l) => l };
  if (name === 'none') return { name, voice: null, defaultVoice: 'en-us', voiceFor: (l) => l };
  throw new Error(`unknown voice backend "${name}" (espeak, piper or none)`);
}
