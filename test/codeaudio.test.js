// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SR, encodeTrack, trackToXml, xmlToModel, decodeModel, mdct } from '../src/index.js';

const sine = (hz, sec, amp = 0.5) => Float32Array.from({ length: Math.round(sec * SR) }, (_, i) => amp * Math.sin((2 * Math.PI * hz * i) / SR));
const wrap = (xml, n) => `<audio-code sr="${SR}" hop="512" samples="${n}">\n${xml}\n</audio-code>`;

test('MDCT bin of a 437.5 Hz tone is bin 27 or 28', () => {
  const C = mdct(sine(437.5, 0.3));
  const row = C[4], k = row.reduce((b, v, i) => (Math.abs(v) > Math.abs(row[b]) ? i : b), 0);
  assert.ok(k === 27 || k === 28, `peak at bin ${k}`);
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
