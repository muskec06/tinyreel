// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Node-only helpers: WAV I/O and the voice backends (espeak-ng, Piper).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, basename } from 'node:path';
import { SR } from './codeaudio.js';

/** Read a 16-bit PCM or 32-bit float WAV; returns mono Float32Array resampled to `to` Hz (default SR). */
export function readWav(buf, to = SR) {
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
  return resample(mono, fmt.rate, to);
}

/** Kaiser window weight for |u| <= 1 (I0 by its power series). */
function kaiser(u, beta) {
  const i0 = (x) => { let s = 1, t = 1; for (let k = 1; k < 30; k++) { t *= (x / (2 * k)) ** 2; s += t; } return s; };
  return i0(beta * Math.sqrt(Math.max(0, 1 - u * u))) / i0(beta);
}

/**
 * Band-limited resampler: windowed-sinc low-pass at 94 % of the lower Nyquist, 64 zero crossings a side,
 * Kaiser beta 8 (about 80 dB stopband), so nothing above the new Nyquist folds back (bench/ABOVE-8K.md).
 */
export function resample(x, from, to) {
  if (from === to) return x;
  const fc = (0.47 * Math.min(from, to)) / from, W = Math.ceil(32 / fc), n = Math.floor((x.length * to) / from), out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = (i * from) / to, j0 = Math.ceil(t - W), j1 = Math.floor(t + W);
    let acc = 0, norm = 0;
    for (let j = j0; j <= j1; j++) {
      const d = t - j, a = 2 * Math.PI * fc * d;
      const h = (d === 0 ? 2 * fc : Math.sin(a) / (Math.PI * d)) * kaiser(d / W, 8);
      norm += h;
      if (j >= 0 && j < x.length) acc += x[j] * h;
    }
    out[i] = acc / norm;
  }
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

/** espeak-ng voice backend: trimmed, peak-normalised speech at sr Hz, or null if unavailable. */
export async function espeakVoice(text, { voice = 'en-us', rate = 150, sr = SR } = {}) {
  if (!hasEspeak()) return null;
  return withTmp((f) => {
    execFileSync('espeak-ng', ['-v', voice, '-s', String(rate), '-w', f, '--', text]);
    return tidyVoice(readWav(f, sr));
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
  return async (text, { voice, rate = 150, sr = SR } = {}) => {
    const m = resolveModel(voice);
    if (!m) return null;
    return withTmp((f) => {
      run(bin, ['-m', m, '-f', f, '--length-scale', (150 / rate).toFixed(3)], text);
      return tidyVoice(readWav(f, sr));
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

/** The folder searched for Piper voices when TINYREEL_PIPER_MODEL is unset: TINYREEL_VOICES, else
 * $XDG_DATA_HOME/tinyreel/voices, else ~/.local/share/tinyreel/voices; null without any of them. */
export function voicesDir(env = process.env) {
  if (env.TINYREEL_VOICES) return env.TINYREEL_VOICES;
  if (env.XDG_DATA_HOME) return join(env.XDG_DATA_HOME, 'tinyreel', 'voices');
  return env.HOME ? join(env.HOME, '.local', 'share', 'tinyreel', 'voices') : null;
}

/** A Piper model in the voices folder (an .onnx with its .onnx.json next to it), en_US first; null if none. */
export function findVoice(env = process.env) {
  const dir = voicesDir(env);
  if (!dir || !existsSync(dir)) return null;
  const files = readdirSync(dir), ok = files.filter((f) => f.endsWith('.onnx') && files.includes(`${f}.json`)).sort();
  const m = ok.find((f) => f.startsWith('en_US')) || ok[0];
  return m ? join(dir, m) : null;
}

/**
 * Pick a voice backend: "piper" | "espeak" | "none" | undefined (auto: Piper if
 * TINYREEL_PIPER_MODEL is set, or a voice is in the voices folder (voicesDir), and the binary runs, else espeak-ng
 * if installed, else none). Returns { name, voice, defaultVoice, voiceFor, model, why } for compile(src, { voice, defaultVoice }).
 */
export function selectVoice(want, { env = process.env, has = { piper: () => hasPiper(env), espeak: hasEspeak }, run } = {}) {
  const found = env.TINYREEL_PIPER_MODEL ? null : findVoice(env), model = env.TINYREEL_PIPER_MODEL || found;
  if (found) env = { ...env, TINYREEL_PIPER_MODEL: found };
  const piperReady = () => !!model && has.piper();
  const name = want || (piperReady() ? 'piper' : has.espeak() ? 'espeak' : 'none');
  const vdir = voicesDir(env), nowhere = `no Piper voice (an .onnx with its .onnx.json) in ${vdir || 'a voices folder (set TINYREEL_VOICES)'}`;
  if (name === 'piper') {
    if (!env.TINYREEL_PIPER_MODEL) throw new Error(`--voice piper needs a voice: put one in ${vdir || 'TINYREEL_VOICES'} or set TINYREEL_PIPER_MODEL=/path/to/voice.onnx`);
    // piper:<model> voices go to Piper, plain espeak names (voice=tr, voice=en-gb) to espeak-ng
    const piper = piperVoice({ env, run }), dir = dirname(env.TINYREEL_PIPER_MODEL);
    const models = (() => { try { return readdirSync(dir).filter((f) => f.endsWith('.onnx')).sort(); } catch { return []; } })();
    const voiceFor = (lang) => { const m = models.find((f) => f.startsWith(`${lang}_`)); return m ? piperName(m) : lang; };
    return { name, voice: (t, o = {}) => (String(o.voice ?? '').startsWith('piper:') ? piper(t, o) : espeakVoice(t, o)), defaultVoice: piperName(env.TINYREEL_PIPER_MODEL), voiceFor, model: env.TINYREEL_PIPER_MODEL,
      why: found ? `the voices folder (${vdir})` : 'TINYREEL_PIPER_MODEL' };
  }
  const why = want ? `asked for (--voice ${want})` : model ? 'the piper binary does not run (TINYREEL_PIPER names it)' : nowhere;
  if (name === 'espeak') return { name, voice: espeakVoice, defaultVoice: 'en-us', voiceFor: (l) => l, model: null, why };
  if (name === 'none') return { name, voice: null, defaultVoice: 'en-us', voiceFor: (l) => l, model: null, why: want ? why : `${why}, and espeak-ng is not installed` };
  throw new Error(`unknown voice backend "${name}" (espeak, piper or none)`);
}
