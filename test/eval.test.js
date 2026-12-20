// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync } from 'node:fs';
import { loadBriefs, extractReel, scoreAnswer, scoreModel } from '../tools/eval.mjs';

test('eval: 20 briefs with unique ids', () => {
  const b = loadBriefs();
  assert.equal(b.length, 20);
  assert.equal(new Set(b.map((x) => x.id)).size, 20);
});

test('eval: the reel is taken from a fence or from the first reel line', () => {
  assert.equal(extractReel('Sure!\n```reel\nreel 100x100 2s\nrect a 0,0 10x10\n```\nDone.'), 'reel 100x100 2s\nrect a 0,0 10x10\n');
  assert.equal(extractReel('Here:\nreel 100x100 2s\ncircle c 5,5 3'), 'reel 100x100 2s\ncircle c 5,5 3\n');
  assert.equal(extractReel('```js\nconsole.log(1)\n```'), '');
});

test('eval: valid, warned and broken answers are told apart', async () => {
  const ok = await scoreAnswer('```\nreel 200x100 3s\nrect a 10,10 20x20\nfade a 0s..1s\nsay 0.2s "Hi."\n```');
  assert.deepEqual([ok.valid, ok.clean, ok.error], [true, true, null]);
  assert.ok(ok.tokens > 10);
  const warned = await scoreAnswer('reel 200x100 2s\nrect a 0,0 9x9\nsay 0.1s "One two three four five six seven eight nine ten eleven twelve."');
  assert.deepEqual([warned.valid, warned.clean], [true, false]);
  const bad = await scoreAnswer('reel 200x100 2s\nwobble a 0s..1s');
  assert.equal(bad.valid, false);
  assert.ok(bad.error);
  assert.equal((await scoreAnswer('no scene here')).error, 'no reel line in the answer');
});

test('eval: saved answers re-score offline', async () => {
  const base = new URL('../evals/responses/', import.meta.url);
  const dirs = existsSync(base) ? readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory()) : [];
  for (const d of dirs) {
    const s = await scoreModel(new URL(`${d.name}/`, base).pathname, loadBriefs());
    assert.ok(s.answered > 0, `${d.name} has answers`);
  }
});

test('eval: the system prompt stays under 1,300 tokens and states how long speech takes', async () => {
  const { getEncoding } = await import('js-tiktoken');
  const p = (await import('node:fs')).readFileSync(new URL('../ai/SYSTEM_PROMPT.md', import.meta.url), 'utf8');
  assert.ok(getEncoding('o200k_base').encode(p).length < 1300);
  assert.match(p, /0\.4 s per word/);
  assert.match(p, /part 8s name/);
  for (const k of ['repeat=3', 'swing=4', 'steps=6 every=1s', 'follow id 0s..2s path=road turn to=40%']) assert.ok(p.includes(k), k); // D-124, phase 148
});

test('edit eval: checks fail on the unedited reel and pass on a hand edit; lines counted', async () => {
  const { loadCases, scoreEdit, lineDiff } = await import('../tools/edit-eval.mjs');
  const { readFileSync } = await import('node:fs');
  const cases = loadCases();
  assert.equal(new Set(cases.map((c) => c.id)).size, cases.length);
  for (const c of cases) assert.equal((await scoreEdit(c, readFileSync(c.file, 'utf8'))).landed, false, c.id);
  const c = cases.find((x) => x.id === 'tap-rename');
  const edited = readFileSync(c.file, 'utf8').replace('"Sensors"', '"Plant check"').replace('"Run check"', '"Check now"');
  const s = await scoreEdit(c, edited);
  assert.ok(s.landed && s.valid, s.failed.join());
  assert.deepEqual([s.added, s.removed], [2, 2]);
  assert.deepEqual(lineDiff('a\nb\n\nb', 'b\nc\na'), { added: 1, removed: 1 });
  const w = cases.find((x) => x.id === 'pendulum-wide'); // phase 150: a swing edit lands in two lines
  const ws = await scoreEdit(w, readFileSync(w.file, 'utf8').replace('1.3s -18 ', '1.3s -30 ').replace('2.3s 36 swing=19', '2.3s 60 swing=19'));
  assert.ok(ws.landed && ws.valid, ws.failed.join());
  assert.deepEqual([ws.added, ws.removed], [2, 2]);
});

test('svg-check names what a gallery SVG lacks for screen readers and reduced motion', async () => {
  const { a11yMissing } = await import('../tools/svg-check.mjs');
  const { compile } = await import('../src/index.js');
  assert.deepEqual(a11yMissing((await compile('reel 320x180 2s\ntext t 9,9 "Hi"', { voice: null })).svg), []);
  assert.deepEqual(a11yMissing((await compile('reel 320x180 2s\ntext t 9,9 "Hi"', { voice: null, preview: true })).svg, true), []);
  assert.deepEqual(a11yMissing('<svg viewBox="0 0 1 1"><style></style><audio-code><track kind="voice"/></audio-code></svg>', true), ['role="img"', 'a title', 'a description (it has a voice)', 'the reduced-motion rule']);
});

test('prompt usage: a feature is found by its line, not by a word inside text', async () => {
  const { FEATURES } = await import('../tools/prompt-usage.mjs');
  const lines = 'reel 320x180 4s poster=2\ntext t 10,10 "draw a line" anchor=start\nfade a,b 0s..1s stagger=0.2'.split('\n').map((s) => ({ s, k: s.split(/\s+/)[0] }));
  const hit = FEATURES.filter(([, f]) => f(lines)).map(([n]) => n);
  assert.deepEqual(hit, ['scene: poster=', 'text', 'text anchor=', 'fade', 'stagger=', 'one motion, many ids (a,b)']);
});

test('svg-check: a voice line built without an engine is silent, and found', async () => {
  const { silentVoices } = await import('../tools/svg-check.mjs'), { compile } = await import('../src/index.js');
  const { svg } = await compile('reel 320x180 3s\nsay 0.2s "Nobody hears this."', { voice: null });
  assert.deepEqual(silentVoices(svg), ['Nobody hears this.']);
  assert.deepEqual(silentVoices(svg.replace(/frames="0"/, 'frames="12"')), []);
});

test('svg-check: one voice per language across the gallery', async () => {
  const { mixedVoices } = await import('../tools/svg-check.mjs');
  const tr = (voice, lang = 'en-us') => `<track id="s1" kind="voice" at="0s" text="Hi" voice="${voice}" lang="${lang}" frames="9">`;
  assert.deepEqual(mixedVoices([['a.svg', tr('piper:x')], ['b.svg', tr('piper:x')], ['a.tr.svg', tr('tr', 'tr')]]), {});
  assert.deepEqual(mixedVoices([['a.svg', tr('piper:x')], ['b.svg', tr('en-us')]]), { main: { 'piper:x': ['a.svg'], 'en-us': ['b.svg'] } });
});

test('voice bytes: every byte of a voice track lands in one part', async () => {
  const { voiceBytes } = await import('../tools/voice-bytes.mjs');
  const tr = '<track id="s1" kind="voice" at="0s" text="Hi" frames="2">\n<g at="0.000s" gainDb="30">\n<cosine at="0.000s" gainOffsetDb="-3" bins="15:5,0,-4 40:2"/>\n<band lo="0" hi="31" knots="0:-60"/>\n</g>\n</track>';
  const { total, part, kept, bands } = voiceBytes([tr]);
  assert.equal(Object.values(part).reduce((a, b) => a + b, 0), total);
  assert.equal(kept, 3);
  assert.equal(part['zeros inside runs'], 1);
  assert.equal(bands[0] + bands[1], 3);
});

test('compact frames: a compiled voice track reads back to the same model', async () => {
  const { writeCompact, readCompact } = await import('../tools/compact-frames.mjs');
  const { xmlToModel } = await import('../src/index.js');
  const svg = (await import('node:fs')).readFileSync(new URL('../docs/gallery/hello.svg', import.meta.url), 'utf8');
  const tr = xmlToModel(svg).tracks.find((t) => t.kind === 'voice' && t.frames);
  const c = writeCompact(tr);
  assert.deepEqual(readCompact(c), { groups: tr.groups, bands: tr.bands });
  assert.ok(!/\bat="/.test(c));
});

test('voice fidelity: a copy is exact, and sound added in a silence is seen', async () => {
  const { compare } = await import('../tools/voice-fidelity.mjs');
  const x = new Float32Array(16000);
  for (let i = 4000; i < 12000; i++) x[i] = 0.3 * Math.sin(i / 7);
  const same = compare(x, x);
  assert.equal(same.silence[0], same.silence[1]);
  const y = Float32Array.from(x, (v, i) => (i < 4000 ? v + 0.01 * Math.sin(i) : v));
  const c = compare(x, y);
  assert.ok(c.silence[1] - c.silence[0] > 50, 'a -43 dBFS tone in digital silence');
});

test('decoders follow the sample rate a file names (a 22,050 Hz model decodes at that rate)', async () => {
  const { encodeTrack, decodeModel, xmlToModel, trackToXml, HOP } = await import('../src/index.js');
  const sr = 22050, x = Float32Array.from({ length: sr }, (_, i) => 0.5 * Math.sin((2 * Math.PI * 1000 * i) / sr));
  const tr = encodeTrack(x, { kMax: 64, relDb: -45 });
  assert.equal(xmlToModel(`<audio-code sr="${sr}" hop="${HOP}" samples="1">\n${trackToXml({ frames: 0, groups: [], bands: [] }, { id: 'a', kind: 'clip', at: '0.000s' }, sr)}\n</audio-code>`).sr, sr);
  const m = { sr, hop: HOP, samples: x.length, tracks: [{ ...tr, at: 0, vol: 1 }] };
  const y = decodeModel(m);
  let zc = 0; for (let i = 1000; i < 21000; i++) if (y[i - 1] < 0 && y[i] >= 0) zc++;
  assert.ok(Math.abs(zc - 907) < 10, `about 1,000 Hz at ${sr} Hz: ${zc} upward crossings in 20,000 samples`);
});

test('resample: nothing above the new Nyquist folds back, and the band passes unchanged', async () => {
  const { aliasDb } = await import('../tools/above-8k.mjs');
  for (const hz of [8500, 9000, 11000]) assert.ok(aliasDb(hz) < -60, `${hz} Hz left at ${aliasDb(hz).toFixed(1)} dB`);
  assert.ok(Math.abs(aliasDb(1000)) < 0.1 && Math.abs(aliasDb(6000)) < 0.1, 'in-band tones keep their level');
});

test('sfx fidelity: an exact copy has no pre-echo or tail, and noise put before the onset is seen', async () => {
  const { measure, padded } = await import('../tools/sfx-fidelity.mjs');
  const { sfx } = await import('../src/index.js');
  const { x, pre, post } = padded(sfx('click'));
  const same = measure(x, x, pre, post);
  assert.ok(same.echo < -99 && same.tail < -99 && Math.abs(same.peak) < 1e-9, JSON.stringify(same));
  const y = Float32Array.from(x, (v, i) => (i >= pre - 300 && i < pre ? v + 0.05 * Math.sin(i) : v));
  assert.ok(measure(x, y, pre, post).echo > -40, 'a −26 dBFS burst 14 ms before the click');
});

test('listen pack: a source and a decoded WAV of the same length for each sound, and an index', async () => {
  const { writePairs } = await import('../tools/listen.mjs');
  const { readWav } = await import('../src/node.js');
  const { sfx, SR } = await import('../src/index.js');
  const { mkdtempSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const dir = mkdtempSync(join(tmpdir(), 'listen-'));
  try {
    const [r] = writePairs(dir, [['sfx pop', sfx('pop'), { kMax: 128, relDb: -50, knot: 1 }]]);
    assert.deepEqual(r.files, ['sfx-pop-source.wav', 'sfx-pop-decoded.wav']);
    const [a, b] = r.files.map((f) => readWav(join(dir, f), SR));
    assert.equal(a.length, b.length);
    assert.ok(r.err < 5, `band error ${r.err}`);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('short windows prototype: without quantisation long and short frames rebuild the signal exactly; a click is an attack', async () => {
  const { codec, attacks } = await import('../tools/short-windows.mjs');
  const n = 22050, x = Float32Array.from({ length: n }, (_, i) => (i > 9000 ? Math.sin(i / 3) * Math.exp(-(i - 9000) / 2000) : 0.001 * Math.sin(i / 50)));
  x[9000] = 0.9;
  for (const useShort of [false, true]) {
    const r = codec(x, { quant: false, useShort });
    let e = 0; for (let i = 0; i < n; i++) e = Math.max(e, Math.abs(r.y[i] - x[i]));
    assert.ok(e < 1e-9, `${useShort ? 'short' : 'long'}: max error ${e}`);
  }
  const a = attacks(x);
  assert.equal(a.reduce((s, v) => s + v, 0), 1);
  assert.equal(a.indexOf(1), Math.floor((9000 + 512 - 224) / 512), 'the frame whose middle holds sample 9000');
});

test('decodeModel plays short frames as the prototype rebuilds them, and the XML round trip keeps them', async () => {
  const { rebuild } = await import('../tools/short-windows.mjs');
  const { decodeModel, trackToXml, xmlToModel, HOP: M } = await import('../src/index.js');
  let s = 7; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const F = 6, isShort = [0, 0, 1, 1, 0, 0], frames = [], cos = [];
  for (let f = 0; f < F; f++) {
    const S = isShort[f] ? 8 : 1, m = M / S, offs = Array.from({ length: S }, () => -Math.floor(r() * 30));
    const runs = [], blocks = Array.from({ length: S }, () => new Float64Array(m));
    for (let j = 0; j < S; j++) for (let t = 0; t < 4; t++) {
      const k = Math.floor(r() * m), q = Math.floor(r() * 19) - 9;
      if (!q || blocks[j][k]) continue;
      blocks[j][k] = Math.sign(q) * 10 ** (offs[j] / 20) * (Math.abs(q) / 9) ** 2;
      runs.push([j * m + k, [q]]);
    }
    runs.sort((a, b) => a[0] - b[0]);
    frames.push(blocks);
    cos.push(isShort[f] ? { frame: f, off: offs[0], short: 8, offs, runs } : { frame: f, off: offs[0], runs });
  }
  const tr = { frames: F, groups: [{ frame: 0, gainDb: 0, cos }], bands: [] }, n = (F - 1) * M;
  const want = rebuild(frames, isShort, n), got = decodeModel({ sr: 22050, hop: M, samples: n, tracks: [{ ...tr, at: 0, vol: 1 }] });
  let e = 0, p = 0; for (let i = 0; i < n; i++) { e = Math.max(e, Math.abs(got[i] - want[i])); p = Math.max(p, Math.abs(want[i])); }
  assert.ok(p > 0.01 && p < 0.98 && e < 1e-5 * p + 1e-7, `max error ${e} at peak ${p}`);
  const xml = `<audio-code sr="22050" hop="${M}" samples="${n}">\n${trackToXml(tr, { id: 'a', kind: 'sfx', at: '0.000s' })}\n</audio-code>`;
  assert.match(xml, /short="8" gainOffsetDb="-?\d+(,-?\d+){7}"/);
  const back = decodeModel(xmlToModel(xml));
  assert.deepEqual(Array.from(back), Array.from(got));
});

test('domToModel reads short frames as xmlToModel does', async () => {
  const { domToModel, xmlToModel, trackToXml } = await import('../src/index.js');
  const tr = { frames: 3, groups: [{ frame: 0, gainDb: 10, cos: [{ frame: 1, off: -3, short: 8, offs: [-3, -9, 0, -1, -2, -4, -6, -8], runs: [[0, [1, 2]], [130, [9]]] }, { frame: 2, off: -1, runs: [[5, [3]]] }] }], bands: [{ lo: 0, hi: 3, knots: [[0, -40], [2, -50]] }] };
  const xml = `<audio-code sr="22050" hop="512" samples="2048">\n${trackToXml(tr, { id: 'a', kind: 'sfx', at: '0.000s' })}\n</audio-code>`;
  // a small element tree with getAttribute and querySelectorAll, enough for domToModel
  const el = (tag, attrs, kids = []) => ({ tag, getAttribute: (n) => attrs[n] ?? null, querySelectorAll: (t) => { const out = []; const walk = (e) => e.kids.forEach((k) => { if (k.tag === t) out.push(k); walk(k); }); walk({ kids }); return out; }, kids });
  const at = (s) => Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const body = xml.match(/<track\b([^>]*)>([\s\S]*?)<\/track>/);
  const groups = [...body[2].matchAll(/<g\b([^>]*)>([\s\S]*?)<\/g>/g)].map(([, ga, gb]) => el('g', at(ga), [...gb.matchAll(/<cosine\b([^>]*)\/>/g)].map(([, ca]) => el('cosine', at(ca)))));
  const bands = [...body[2].matchAll(/<band\b([^>]*)\/>/g)].map(([, ba]) => el('band', at(ba)));
  const root = el('audio-code', at(xml.match(/<audio-code\b[^>]*>/)[0]), [el('track', at(body[1]), [...groups, ...bands])]);
  const a = domToModel(root), b = xmlToModel(xml);
  for (const t of b.tracks) delete t.text, delete t.lang;
  for (const t of a.tracks) delete t.text, delete t.lang;
  assert.deepEqual(a, b);
  assert.equal(b.tracks[0].groups[0].cos[0].short, 8);
});

test('band error: a quiet frame before an onset does not count like a loud one', async () => {
  const { bandError } = await import('../tools/quality.mjs');
  // a faint lead-in (about 45 dB below the sound) that the copy gets wrong: under the old rule (absolute −50 dB) it
  // counted as fully as the sound itself
  const n = 22050, a = Float32Array.from({ length: n }, (_, i) => (i >= 6000 ? 0.5 * Math.sin(i / 4) : i >= 3000 ? 0.002 * Math.sin(i / 9) : 0));
  const b = Float32Array.from(a, (v, i) => (i >= 3000 && i < 6000 ? 0.002 * Math.sin(i / 2) : v));
  assert.equal(bandError(a, a), 0);
  assert.ok(bandError(a, b) < 0.5, `got ${bandError(a, b).toFixed(2)} dB`);
  const loud = Float32Array.from(a, (v, i) => (i >= 3000 && i < 6000 ? v * 100 : v)), loudB = Float32Array.from(b, (v, i) => (i >= 3000 && i < 6000 ? v * 100 : v));
  assert.ok(bandError(loud, loudB) > 5, 'the same mistake in a lead-in as loud as the sound counts');
});

test('the FFT decoder plays every gallery file within 1e-5 of the plain-sum decoder it replaced', async () => {
  const { decodePlain } = await import('../tools/decode-speed.mjs');
  const { xmlToModel, decodeModel } = await import('../src/index.js');
  const { readFileSync, readdirSync } = await import('node:fs');
  for (const f of readdirSync('docs/gallery').filter((f) => /^[a-z0-9-]+(\.[a-z]{2})?\.svg$/.test(f))) {
    const m = xmlToModel(readFileSync(`docs/gallery/${f}`, 'utf8'));
    if (!m) continue;
    const a = decodePlain(m), b = decodeModel(m);
    let e = 0; for (let i = 0; i < a.length; i++) e = Math.max(e, Math.abs(a[i] - b[i]));
    assert.ok(a.length === b.length && e < 1e-5, `${f}: max difference ${e}`);
  }
});

test('listen page: its module has no Node imports, and a sound measures as in bench/SFX-FIDELITY.md', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const page = readFileSync('playground/listen.html', 'utf8'), mod = readFileSync('tools/fidelity.mjs', 'utf8');
  for (const [, f] of page.matchAll(/from '(\.\.\/[^']+)'/g)) assert.ok(existsSync(f.replace('../', '')), f);
  assert.ok(!/from 'node:/.test(mod), 'tools/fidelity.mjs loads in the browser');
  const { sounds, roundTrip } = await import('../tools/fidelity.mjs');
  const [name, pcm, opts] = sounds().find(([n]) => n === 'sfx click'), r = roundTrip(pcm, opts);
  const row = readFileSync('bench/SFX-FIDELITY.md', 'utf8').split('\n').find((l) => l.startsWith(`| ${name} |`));
  assert.ok(row.includes(`| ${r.err.toFixed(2)} dB |`) && row.includes(`${r.echo.toFixed(1)} dB`), `${row} vs ${r.err.toFixed(2)}, ${r.echo.toFixed(1)}`);
});

test('loudness: a track is measured at its level in the mix; a mix past 0.98 is scaled as the player scales it', async () => {
  const { loudness, activeLevel } = await import('../tools/loudness.mjs');
  const { encodeTrack, SR, HOP } = await import('../src/index.js');
  const sine = (a) => Float32Array.from({ length: SR }, (_, i) => a * Math.sin((2 * Math.PI * 440 * i) / SR));
  assert.ok(Math.abs(activeLevel(sine(0.5), 507) - (20 * Math.log10(0.5 / Math.SQRT2))) < 0.1);
  const model = (a, b) => ({ sr: SR, hop: HOP, samples: SR + 2 * HOP, tracks: [{ ...encodeTrack(sine(a), { kMax: 64 }), kind: 'voice', at: 0, vol: 1 }, { ...encodeTrack(sine(b), { kMax: 64 }), kind: 'sfx', at: 0, vol: 1 }] });
  const quiet = loudness(model(0.2, 0.2));
  assert.ok(Math.abs(quiet.scale) < 0.01 && Math.abs(quiet.voice - quiet.other) < 0.2 && Math.abs(quiet.voice - (20 * Math.log10(0.2 / Math.SQRT2))) < 0.5, JSON.stringify(quiet));
  const loud = loudness(model(0.8, 0.8));
  assert.ok(loud.peak > 3 && Math.abs(loud.peak + loud.scale - 20 * Math.log10(0.98)) < 0.01, JSON.stringify(loud));
});

test('fuzz: every broken line of the countdown example compiles or names its line; none crashes or hangs', { timeout: 120000 }, async () => {
  const { fuzz } = await import('../tools/fuzz.mjs');
  const { readFileSync } = await import('node:fs');
  const { counts, crashes } = await fuzz('countdown.reel', readFileSync('examples/countdown.reel', 'utf8'));
  assert.deepEqual(crashes, []);
  assert.ok(counts.named > 100 && counts.crash === 0 && counts.hang === 0, JSON.stringify(counts));
});

test('fix eval: a kept scene ignores spacing and the s after a number, not a changed line', async () => {
  const { keepsScene, sameLine } = await import('../tools/fix-eval.mjs');
  assert.equal(sameLine('pulse b  1.6s..5s period=0.5s'), sameLine('pulse b 1.6s..5s period=0.5'));
  const c = { line: 1, src: 'reel 320x180 4s\nrect box 1 2x2\nfade box 0s..1s\n' };
  assert.ok(keepsScene(c, 'reel 320x180 4s\nrect box 1,1 2x2\nfade  box 0..1\n'));
  assert.ok(!keepsScene(c, 'reel 320x180 4s\nrect box 1,1 2x2\n'));
  assert.ok(!keepsScene(c, 'reel 320x180 4s\nrect box 1,1 2x2\nfade box 0s..2s\n'));
});

test('reach: unknown commands, keys and values in an answer; languages are not unknown keys', async () => {
  const { unknownWords } = await import('../tools/reach.mjs');
  const u = unknownWords('reel 320x180 4s langs=tr\nrect b 1,1 2x2 fil=#fff\ntext t 1,1 "a" anchor=left tr="b"\nzoom b 0s..1s\n');
  assert.deepEqual(u.commands.map((x) => x[0]), ['zoom']);
  assert.deepEqual(u.keys.map((x) => x[0]), ['fil']);
  assert.deepEqual(u.values.map((x) => x[0]), ['anchor=left']);
});

test('build-time: median of odd and even runs', async () => {
  const { median } = await import('../tools/build-time.mjs');
  assert.equal(median([5, 1, 3]), 3);
  assert.equal(median([4, 1, 3, 2]), 2.5);
});

test('edit eval and the MCP build tool ask an edit to keep the form (phase 177)', async () => {
  const { readFileSync } = await import('node:fs');
  const { userMessage, pairsMessage, loadCases } = await import('../tools/edit-eval.mjs');
  const k = 'Change only what is asked: keep the reel line, parts and ids.', c = loadCases()[0];
  assert.ok(userMessage(c).includes(k) && pairsMessage(c).includes(k));
  assert.ok(readFileSync(new URL('../bin/tinyreel-mcp.js', import.meta.url), 'utf8').includes(k));
});
