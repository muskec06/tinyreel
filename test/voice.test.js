// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../src/index.js';
import { selectVoice, piperVoice, piperName, writeWav } from '../src/node.js';

const yes = () => true, no = () => false;
const PIPER = { TINYREEL_PIPER_MODEL: '/m/en_US-ljspeech-medium.onnx' };

/** Fake piper: records the call and writes a 22.05 kHz tone to the "-f" path. */
function fakeRun(calls) {
  return (bin, args, input) => {
    calls.push({ bin, args, input });
    const x = new Float32Array(22050 / 2).map((_, i) => 0.5 * Math.sin(i / 5));
    writeWav(args[args.indexOf('-f') + 1], x, 22050);
  };
}

test('backend selection: auto prefers piper, then espeak, then none', () => {
  assert.equal(selectVoice(undefined, { env: PIPER, has: { piper: yes, espeak: yes } }).name, 'piper');
  assert.equal(selectVoice(undefined, { env: PIPER, has: { piper: no, espeak: yes } }).name, 'espeak');
  assert.equal(selectVoice(undefined, { env: {}, has: { piper: yes, espeak: yes } }).name, 'espeak');
  const none = selectVoice(undefined, { env: {}, has: { piper: no, espeak: no } });
  assert.equal(none.name, 'none');
  assert.equal(none.voice, null);
  assert.equal(selectVoice('espeak', { env: PIPER, has: { piper: yes, espeak: no } }).name, 'espeak');
  assert.throws(() => selectVoice('piper', { env: {} }), /TINYREEL_PIPER_MODEL/);
  assert.throws(() => selectVoice('festival', { env: {} }), /unknown voice backend/);
  assert.equal(selectVoice('piper', { env: PIPER }).defaultVoice, 'piper:en_US-ljspeech-medium');
  assert.equal(piperName('a/b/x.onnx'), 'piper:x');
});

test('piper backend: model, rate and resampling to the build rate', async () => {
  const calls = [], voice = piperVoice({ env: { ...PIPER, TINYREEL_PIPER: '/bin/piper' }, run: fakeRun(calls) });
  const pcm = await voice('Hello.', { voice: 'en-us', rate: 300, sr: 16000 });
  assert.equal(calls[0].bin, '/bin/piper');
  assert.equal(calls[0].input, 'Hello.');
  assert.deepEqual(calls[0].args.filter((a) => !a.endsWith('.wav')), ['-m', PIPER.TINYREEL_PIPER_MODEL, '-f', '--length-scale', '0.500']);
  assert.ok(Math.abs(pcm.length - 8000) < 40, `0.5 s at 16 kHz, got ${pcm.length}`);
  assert.ok(Math.abs(Math.max(...pcm.map(Math.abs)) - 0.8) < 1e-6, 'peak-normalised');
  await voice('Hi.', { voice: 'piper:en_GB-alan-low' });
  assert.equal(calls[1].args[1], '/m/en_GB-alan-low.onnx');
  await voice('Hi.', { voice: 'piper:./v/x.onnx' });
  assert.equal(calls[2].args[1], './v/x.onnx');
  assert.equal(await piperVoice({ env: {}, run: fakeRun([]) })('Hi.', { voice: 'en-us' }), null);
});

test('compile stores the backend voice name and reuses by it', async () => {
  const calls = [], v = selectVoice('piper', { env: PIPER, run: fakeRun(calls) });
  const r = await compile('reel 100x100 2s\nsay 0s "Hi there."', { voice: v.voice, defaultVoice: v.defaultVoice });
  assert.match(r.svg, /kind="voice"[^>]*voice="piper:en_US-ljspeech-medium"/);
  assert.equal(calls.length, 1);
  const est = await compile('reel 100x100 2s\nsay 0s "Hi there."', { voice: null, defaultVoice: v.defaultVoice });
  assert.match(est.svg, /lang="en-US"/);
});

test('a rebuild that reuses voice tracks is byte-identical', async () => {
  const { voiceCache } = await import('../src/index.js');
  const v = selectVoice('piper', { env: PIPER, run: fakeRun([]) }), src = 'reel 100x100 3s\nsay 0.2s "One line."\nsay 1.5s "Two."';
  const a = await compile(src, { voice: v.voice, defaultVoice: v.defaultVoice });
  const b = await compile(src, { voice: null, defaultVoice: v.defaultVoice, reuse: voiceCache(a.svg) });
  assert.equal(b.svg, a.svg);
});

test('overlapping voices are warned about; a voice up to 1.5 s past the end lengthens the reel, a later one is a warning', async () => {
  const voice = async () => new Float32Array(16000 * 2).map((_, i) => 0.3 * Math.sin(i / 5)), sr = 16000; // timings below are 16 kHz frames
  let r = await compile('reel 100x100 2.5s\nsay 0s "One."\nsay 1s "Two."', { voice, sr });
  const vw = r.warnings.filter((w) => /: voice /.test(w));
  assert.equal(vw.length, 1);
  assert.match(vw[0], /^line 3: voice starts at 1.00s while line 2 speaks until 2.05s; move it to 2.2s or later/);
  assert.match(r.notes.at(-1), /^line 3: voice ends at 3.05s, after the reel \(2.5s\), so the reel is now 3.4s/);
  assert.equal(r.stats.duration, 3.4);
  assert.match(r.svg, /data-duration="3.4"/);
  r = await compile('reel 100x100 0.5s\nsay 0s "One."', { voice, sr });
  assert.match(r.warnings.find((w) => /after the reel/.test(w)), /^line 2: voice ends at 2.05s, after the reel \(0.5s\)/);
  assert.equal(r.stats.duration, 0.5);
});

test('a last voice written say +… may lengthen the reel by up to 5 s; an absolute one by 1.5 s', async () => {
  const voice = async () => new Float32Array(16000 * 2).map((_, i) => 0.3 * Math.sin(i / 5)), sr = 16000; // timings below are 16 kHz frames
  // three 2.05 s voices chained: the last ends at 6.74 s, 3.74 s after a 3 s reel
  let r = await compile('reel 100x100 3s\nsay 0s "One."\nsay +0.3s "Two."\nsay +0.3s "Three."', { voice, sr });
  assert.deepEqual(r.warnings.filter((w) => /: voice /.test(w)), []);
  assert.match(r.notes.at(-1), /^line 4: voice ends at 6\.74s, after the reel \(3s\), so the reel is now 7\.1s/);
  assert.equal(r.stats.duration, 7.1);
  // the same end with an absolute time stays a warning
  r = await compile('reel 100x100 3s\nsay 0s "One."\nsay 4.7s "Three."', { voice, sr });
  assert.match(r.warnings.find((w) => /after the reel/.test(w)), /^line 3: voice ends at 6\.75s, after the reel \(3s\)/);
  assert.equal(r.stats.duration, 3);
});

test('a Piper voice in the voices folder is used without TINYREEL_PIPER_MODEL, en_US first', async () => {
  const { voicesDir, findVoice } = await import('../src/node.js');
  const { mkdtempSync, writeFileSync: wf, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-voices-'));
  try {
    for (const f of ['de_DE-y.onnx', 'de_DE-y.onnx.json', 'en_US-x.onnx', 'en_US-x.onnx.json', 'aa_AA-nojson.onnx']) wf(join(dir, f), '');
    const env = { TINYREEL_VOICES: dir }, has = { piper: () => true, espeak: () => true };
    assert.equal(findVoice(env), join(dir, 'en_US-x.onnx'));
    const v = selectVoice(undefined, { env, has });
    assert.equal(v.name, 'piper');
    assert.equal(v.defaultVoice, 'piper:en_US-x');
    assert.equal(v.voiceFor('de'), 'piper:de_DE-y', 'other languages come from the same folder');
    assert.match(v.why, /voices folder/);
    // TINYREEL_PIPER_MODEL still wins; an .onnx without its .json is skipped; without the binary, espeak with the reason
    assert.equal(selectVoice(undefined, { env: { ...env, TINYREEL_PIPER_MODEL: '/m/en_GB-z.onnx' }, has }).defaultVoice, 'piper:en_GB-z');
    rmSync(join(dir, 'en_US-x.onnx.json')); rmSync(join(dir, 'de_DE-y.onnx'));
    assert.equal(findVoice(env), null);
    const e = selectVoice(undefined, { env, has });
    assert.equal(e.name, 'espeak');
    assert.match(e.why, /no Piper voice .* in .*tinyreel-voices-/);
    assert.throws(() => selectVoice('piper', { env }), /put one in .*tinyreel-voices-/);
    // the default folder follows XDG_DATA_HOME, then HOME
    assert.equal(voicesDir({ XDG_DATA_HOME: '/x' }), join('/x', 'tinyreel', 'voices'));
    assert.equal(voicesDir({ HOME: '/h' }), join('/h', '.local', 'share', 'tinyreel', 'voices'));
    assert.equal(voicesDir({}), null);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
