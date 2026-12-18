// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SR, encodeTrack, trackToXml, xmlToModel, decodeModel, mdct } from '../src/index.js';

const sine = (hz, sec, amp = 0.5) => Float32Array.from({ length: Math.round(sec * SR) }, (_, i) => amp * Math.sin((2 * Math.PI * hz * i) / SR));
const wrap = (xml, n) => `<audio-code sr="${SR}" hop="512" samples="${n}">\n${xml}\n</audio-code>`;

test('MDCT bin of a 437.5 Hz tone is where f / (sr / 2 / hop) puts it', () => {
  const C = mdct(sine(437.5, 0.3));
  const row = C[4], k = row.reduce((b, v, i) => (Math.abs(v) > Math.abs(row[b]) ? i : b), 0);
  const want = 437.5 / (SR / 2 / 512) - 0.5;
  assert.ok(Math.abs(k - want) <= 1, `peak at bin ${k}, want about ${want.toFixed(1)}`);
});

test('encode -> XML -> model -> decode keeps a tone', () => {
  const x = sine(440, 0.8), tr = encodeTrack(x);
  const m = xmlToModel(wrap(trackToXml(tr, { id: 't', kind: 'clip', at: '0.000s' }), x.length));
  for (const g of m.tracks[0].groups) for (const c of g.cos) for (const [, v] of c.runs) for (const q of v) assert.ok(Math.abs(q) <= 9);
  const y = decodeModel(m);
  let dot = 0, ex = 0, ey = 0;
  for (let i = 2000; i < 10000; i++) { dot += x[i] * y[i]; ex += x[i] ** 2; ey += y[i] ** 2; }
  assert.ok(dot / Math.sqrt(ex * ey) > 0.95, `correlation ${dot / Math.sqrt(ex * ey)}`);
});

test('decoding is deterministic and honours track offsets', () => {
  const x = sine(660, 0.3), xml = trackToXml(encodeTrack(x), { id: 'a', kind: 'clip', at: '0.500s' });
  const m = xmlToModel(wrap(xml, SR));
  const a = decodeModel(m), b = decodeModel(m);
  assert.deepEqual(a, b);
  const early = a.slice(0, Math.round(0.45 * SR)).reduce((s, v) => s + Math.abs(v), 0);
  assert.equal(early, 0);
});

test('silence encodes to an empty track', () => {
  const tr = encodeTrack(new Float32Array(SR));
  assert.equal(tr.groups.length, 0);
  assert.equal(tr.bands.length, 0);
});

test('encoder presets: same format, more coefficients cost more bytes', async () => {
  const { PRESETS, encodeTrack, trackToXml } = await import('../src/index.js');
  const x = new Float32Array(16000).map((_, i) => Math.sin(i / 3) * 0.3 + Math.sin(i / 1.7) * 0.2 + Math.sin(i / 0.9) * 0.1 + (Math.sin(i * 12.9898) * 43758.5453 % 1) * 0.05);
  const size = (p) => trackToXml(encodeTrack(x, { preset: p }), { id: 'a', kind: 'clip', at: '0.000s' }).length;
  assert.deepEqual(Object.keys(PRESETS), ['small', 'speech', 'music']);
  assert.ok(size('small') < size('speech') && size('speech') < size('music'));
  assert.equal(trackToXml(encodeTrack(x, { preset: 'speech' }), {}), trackToXml(encodeTrack(x), {}), 'speech is the default');
});

test('knot spacing is the encoder choice: one per frame keeps a drum attack', async () => {
  const { drums } = await import('../src/index.js');
  const pcm = drums('k.s.', 0.25, 2), a = encodeTrack(pcm, { preset: 'music' }), b = encodeTrack(pcm, { preset: 'music', knot: 1 });
  const knots = (t) => t.bands.reduce((n, x) => n + x.knots.length, 0);
  assert.ok(knots(b) > knots(a));
  assert.ok(b.bands.every((x) => x.knots.every(([f], i, k) => i === 0 || f > k[i - 1][0])), 'knot times increase');
});

test('an attack is coded as a short frame, and pre-echo falls against long frames only', async () => {
  const { sfx, HITS, HOP: M } = await import('../src/index.js');
  const { padded, measure } = await import('../tools/sfx-fidelity.mjs');
  const { x, pre, post } = padded(sfx('click'));
  const run = (short) => {
    const tr = encodeTrack(x, { knot: 1, ...HITS, short });
    const y = decodeModel({ sr: SR, hop: M, samples: x.length, tracks: [{ ...tr, at: 0, vol: 1 }] });
    return { n: tr.groups.reduce((s, g) => s + g.cos.filter((c) => c.short === 8).length, 0), xml: trackToXml(tr), ...measure(x, y, pre, post) };
  };
  const long = run(false), short = run(true);
  assert.equal(long.n, 0);
  assert.equal(short.n, 1);
  assert.match(short.xml, /short="8" gainOffsetDb="(-?\d+,){7}-?\d+"/);
  assert.ok(short.echo < long.echo - 8, `pre-echo ${long.echo.toFixed(1)} → ${short.echo.toFixed(1)} dB`);
});

test('the fast MDCT (fold + DCT-IV through an FFT) matches the plain sum, long and short', async () => {
  const { mdctPlain } = await import('../tools/decode-speed.mjs');
  const x = Float64Array.from({ length: 6000 }, (_, i) => Math.sin(i * 0.07) * 0.5 + ((i * 7919) % 101) / 300 - 0.17);
  for (const M of [512, 64]) {
    const A = mdctPlain(x, M), B = mdct(x, M);
    let e = 0, top = 0;
    for (let i = 0; i < A.length; i++) for (let k = 0; k < M; k++) { e = Math.max(e, Math.abs(A[i][k] - B[i][k])); top = Math.max(top, Math.abs(A[i][k])); }
    assert.equal(A.length, B.length);
    assert.ok(e < 1e-9 * top, `M=${M}: ${e} of ${top}`);
  }
});

test('limitPeaks: only a peak that would clip at the target level comes down, over about a millisecond', async () => {
  const { limitPeaks, activeLevel } = await import('../src/index.js');
  const x = Float32Array.from({ length: SR }, (_, i) => 0.1 * Math.sin((2 * Math.PI * 200 * i) / SR));
  assert.equal(limitPeaks(x, SR, -19), x, 'a sine has no peak to bring down');
  x[11025] = 0.9;
  const lv = activeLevel(x, 507), y = limitPeaks(x, SR, -19), c = Math.pow(10, (-1.5 - (-19 - lv)) / 20);
  assert.ok(Math.abs(y[11025]) <= c + 1e-6 && Math.abs(y[11025]) > 0.9 * c, `peak ${y[11025]} against ${c}`);
  assert.ok(Math.abs(y[11025 - 200] - x[11025 - 200]) < 1e-4, '9 ms before the peak is as it was (within 0.01 dB)');
  assert.ok(Math.abs(y[11025 + 11000] - x[11025 + 11000]) < 1e-4, 'recovered 0.5 s after (50 ms recovery)');
});

test('damaged sound data: a bad header is an error with a message, unreadable values are silence', () => {
  const pcm = Float32Array.from({ length: SR }, (_, i) => 0.3 * Math.sin(i * 0.05));
  const xml = `<audio-code sr="${SR}" hop="512" samples="${SR}">${trackToXml(encodeTrack(pcm), { id: 'a', kind: 'clip', at: '0.000s' })}</audio-code>`;
  for (const [attr, v] of [['sr', '-16000'], ['hop', '0'], ['hop', '500'], ['samples', '999999999999']]) {
    const m = xmlToModel(xml.replace(new RegExp(`(<audio-code[^>]*\\b${attr}=")[^"]*`), `$1${v}`));
    assert.throws(() => decodeModel(m), /damaged sound data: sr=/);
  }
  const flipped = xmlToModel(xml.replace(/bins="([^"]*)"/g, (m, b) => `bins="${b.replace(/:/g, '').replace(/1/g, 'x')}"`).replace(/gainDb="[^"]*"/, 'gainDb="9e9"'));
  const y = decodeModel(flipped);
  assert.equal(y.length, SR);
  assert.ok(y.every(Number.isFinite));
  assert.equal(decodeModel(xmlToModel(xml.replace(/frames="\d+"/, 'frames="NaN"'))).every((v) => v === 0), true);
});

test('a scene without sound has no <audio-code>, even though the player source is in the file', async () => {
  const { compile } = await import('../src/index.js');
  const svg = (await compile('reel 320x180 2s\nrect box 160,90 120x60 fill=#14664a\n', { voice: null })).svg;
  assert.equal(xmlToModel(svg), null);
  assert.equal(xmlToModel(svg.slice(0, Math.floor(svg.length / 2))), null);
});

test('decodeModel with a range makes that stretch byte-identical to the whole decode (gallery and a long scene, edges and short frames)', async () => {
  const { readFileSync } = await import('node:fs');
  const { compile } = await import('../src/index.js');
  const { longScene } = await import('../tools/long-check.mjs');
  const svgs = ['hello', 'countdown', 'explain-attacks', 'jingle'].map((n) => readFileSync(`docs/gallery/${n}.svg`, 'utf8'));
  svgs.push((await compile(longScene(1), { voice: null })).svg);
  for (const svg of svgs) {
    const m = xmlToModel(svg), whole = decodeModel(m), sr = m.sr, N = m.samples;
    for (const [a, b] of [[0, 15], [1.234, 4.5], [N / sr / 2, N / sr / 2 + 15], [N / sr - 3, N / sr + 1]]) {
      const f = Math.max(0, Math.floor(a * sr)), u = Math.min(N, Math.ceil(b * sr)), part = decodeModel(m, [f, u]).slice(f, u);
      assert.equal(Buffer.compare(Buffer.from(part.buffer), Buffer.from(whole.slice(f, u).buffer)), 0, `${svg.slice(0, 0)}${f}..${u}`);
    }
  }
});
