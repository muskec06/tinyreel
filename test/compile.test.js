// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { compile as compileRaw, voiceCache, runtimeSource, noteHz, estimateSpeech, unprefixed } from '../src/index.js';
import { plainCompile } from './plain.js';

const compile = plainCompile(compileRaw);

const SRC = `reel 320x180 4s
rect box 10,10 50x20 fill=#f00
path p "M0 0 L10 10" stroke=#fff
move box 0s..1s from=0,20
color box 1s #f00>#0f0
draw p 0s..1s
say 0.5s "Hello there."
sfx 1s beep
notes 2s C5,E5,-,G5 0.1s`;

test('compiles picture, motion, subtitles, sound and player', async () => {
  const r = await compile(SRC, { voice: null });
  assert.match(r.svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 320 180"/);
  assert.match(r.svg, /@keyframes k0\{/);
  assert.match(r.svg, /pathLength="1"/);
  assert.match(r.svg, /<track [^>]*kind="voice"[^>]*frames="0"/);
  assert.match(r.svg, /<track [^>]*kind="sfx"[^>]*frames="[1-9]/);
  assert.match(r.svg, /<track [^>]*kind="notes"/);
  assert.match(r.svg, />Hello there\.<\/text>/);
  assert.match(r.svg, /<script><!\[CDATA\[/);
  assert.equal(r.warnings.length, 1);
  assert.doesNotThrow(() => new Function(runtimeSource()));
});

test('subtitle follows the voice length', async () => {
  const voice = async () => new Float32Array(16000 * 2).map((_, i) => Math.sin(i / 5) * 0.3);
  const r = await compile(SRC, { voice, sr: 16000 });
  assert.match(r.svg, /data-t="0.50..2.55"/); // 2 s of voice -> 64 frames of 32 ms = 2.048 s
  const est = await compile(SRC, { voice: null });
  assert.match(est.svg, new RegExp(`data-t="0.50..${(0.5 + estimateSpeech('Hello there.')).toFixed(2)}"`));
});

test('voice tracks are reused by text', async () => {
  let calls = 0;
  const voice = async () => { calls++; return new Float32Array(8000).map((_, i) => Math.sin(i / 7) * 0.3); };
  const first = await compile(SRC, { voice });
  const again = await compile(SRC.replace('say 0.5s', 'say 1.5s'), { voice, reuse: voiceCache(first.svg) });
  assert.equal(calls, 1);
  assert.match(again.svg, /<track [^>]*kind="voice"[^>]*at="1.500s"/);
});

test('preview has no sound and no script, and loops', async () => {
  const r = await compile(SRC, { preview: true, voice: null });
  assert.doesNotMatch(r.svg, /<script|<audio-code/);
  assert.match(r.svg, /animation-iteration-count:infinite/);
});

test('notes and every example compile', async () => {
  assert.equal(Math.round(noteHz('A4')), 440);
  assert.equal(Math.round(noteHz('C5')), 523);
  for (const f of readdirSync('examples').filter((f) => f.endsWith('.reel'))) {
    const r = await compile(readFileSync(`examples/${f}`, 'utf8'), { voice: null, shot: async (p) => readFileSync(`examples/${p}`, 'utf8') });
    assert.ok(r.stats.bytes > 1000, f);
    // with voices timed by estimate (no voice engine), every example is still free of warnings (phase 163)
    assert.deepEqual(r.warnings.filter((w) => !/no voice engine/.test(w)), [], f);
  }
});

test('reel audio= picks the preset, labels tracks and keeps reuse apart', async () => {
  const voice = async () => new Float32Array(16000).map((_, i) => Math.sin(i / 5) * 0.3);
  const r = await compile('reel 100x100 2s audio=small\nsay 0s "Hi."', { voice });
  assert.match(r.svg, /kind="voice"[^>]*enc="small"/);
  const plain = await compile('reel 100x100 2s\nsay 0s "Hi."', { voice: null, reuse: voiceCache(r.svg) });
  assert.match(plain.svg, /frames="0"/, 'a small track is not reused by a speech build');
  await assert.rejects(compile('reel 100x100 2s audio=hifi'), /line 1: unknown audio="hifi"/);
});

test('languages: --lang swaps say, sub, text and code, and picks the voice', async () => {
  const src = 'reel 100x100 4s langs=tr\ntext t 50,50 "Hello" tr="Merhaba"\nsub 0s..1s "Hi" tr="Selam"\nsay 1s "Good." tr="İyi."';
  const voices = [];
  const r = await compile(src, { lang: 'tr', voiceFor: (l) => `v-${l}`, voice: async (text, o) => { voices.push([text, o.voice]); return null; } });
  assert.match(r.svg, />Merhaba<\/text>/);
  assert.match(r.svg, />Selam<\/text>/);
  assert.deepEqual(voices, [['İyi.', 'v-tr']]);
  assert.match(r.svg, /kind="voice"[^>]*text="İyi\." voice="v-tr"/);
  assert.match((await compile(src, { voice: null })).svg, />Hello<\/text>/);
  await assert.rejects(compile(src, { lang: 'de' }), /line 1: language "de" is not in langs=tr/);
});

test('icons render from the built-in set; several colors on one object chain in time order', async () => {
  const r = await compile('reel 100x100 2s\nicon a 50,50 check size=24 stroke=#0f0\ncolor a 1s #fff>#0f0 prop=stroke\ncolor a 0s #0f0>#fff prop=stroke', { voice: null });
  assert.match(r.svg, /<g transform="translate\(38,38\) scale\(1\)"><path d="M5 12l5 5L19 7" fill="none" stroke="#0f0"/);
  assert.match(r.svg, /@keyframes k\d+\{0%\{stroke:#0f0\}0\.000%\{stroke:#0f0\}10\.000%\{stroke:#fff\}50\.000%\{stroke:#fff\}60\.000%\{stroke:#0f0\}100%\{stroke:#0f0\}\}/);
  assert.deepEqual(r.warnings, []);
  const one = await compile('reel 100x100 3s\nrect b 0,0 10x10 fill=#000\ncolor b 0s..1s #00f\ncolor b 2s..3s #f00', { voice: null });
  assert.match(one.svg, /\{fill:#000\}33\.333%\{fill:#00f\}66\.667%\{fill:#00f\}100\.000%\{fill:#f00\}/);
  const lap = await compile('reel 100x100 3s\nrect b 0,0 10x10 fill=#000\ncolor b 0s..2s #00f\ncolor b 1s..3s #f00', { voice: null });
  assert.match(lap.warnings[0], /^line 4: this color starts at 1s while line 3 is still changing "b" until 2s/);
  await assert.rejects(compile('reel 100x100 2s\nicon a 0,0 unicorn'), /line 2: unknown icon "unicorn"/);
  const img = await compile('reel 100x100 2s\nimage p 0,0 10x10 "a.png"', { image: async () => 'data:image/png;base64,AA==' });
  assert.match(img.svg, /<image x="0" y="0" width="10" height="10" href="data:image\/png;base64,AA=="/);
  await assert.rejects(compile('reel 100x100 2s\nimage p 0,0 10x10 "a.png"'), /line 2: image needs a file loader/);
});

test('lenient fade/scale: one value goes from 1 to it, one time is an instant', async () => {
  const { svg } = await compile('reel 200x100 2s\nrect a 0,0 9x9\nrect b 20,0 9x9\nfade a 0s..1s 0\nscale b 1s 1.5', { voice: null });
  assert.match(svg, /\{0%\{opacity:1\}0\.000%\{opacity:1\}50\.000%\{opacity:0\}/, 'fade to 0 starts from 1');
  assert.match(svg, /50\.000%\{transform:scale\(1\)[^}]*\}50\.050%\{transform:scale\(1\.5\)\}/, 'one time = instant');
  const { svg: old } = await compile('reel 200x100 2s\nrect a 0,0 9x9\nfade a 0s..1s', { voice: null });
  assert.match(old, /\{0%\{opacity:0\}/, 'no value keeps 0..1');
});

test('music: chords in tone/notes, drums fill their span', async () => {
  const { chord, drums, tone, noteHz } = await import('../src/index.js');
  assert.deepEqual(chord('A4', 0.2, 'sine', 0.45), tone(noteHz('A4'), 0.2, 'sine', 0.45), 'one note = the old tone');
  const c = chord('C4+E4+G4', 0.2, 'sine', 0.45);
  assert.ok(Math.max(...c.map(Math.abs)) < 0.45 * 3 / Math.sqrt(3) + 1e-6);
  assert.equal(drums('k.s.', 0.25, 2).length, Math.round((6 * 0.25 + 0.2) * 22050), 'last hit (snare, 0.2 s) ends the buffer');
  assert.throws(() => drums('kx', 0.25), /unknown drum "x"/);
  const r = await compile('reel 200x100 4s audio=music\ndrums 0s..2s "khsh" bpm=120\ntone 1s C4+G4 0.5', { voice: null });
  assert.match(r.svg, /kind="drums" at="0\.000s"/);
  assert.match(r.svg, /kind="drums"[^>]*frames="7[5-9]"/, "two bars of 1 s: 1.8 s of sound (77 frames of 23 ms)");
});

test('shot: frames from a shot file play as a strip on the timeline, loop repeats', async () => {
  const file = '<svg viewBox="-50 -25 100 50" data-fps="10" data-frames="4"><g class="f"><rect width="1" height="1"/></g>\n<g class="f">B</g>\n<g class="f">C</g>\n<g class="f">D</g></svg>';
  const r = await compile('reel 200x100 2s\nshot s 10,10 100x50 "a.shot.svg" at=0.5 loop', { voice: null, shot: async () => file });
  assert.match(r.svg, /<svg x="10" y="10" width="100" height="50" viewBox="-50 -25 100 50"/);
  assert.match(r.svg, /<g transform="translate\(0,150\)">D<\/g>/, 'frame k sits k heights down');
  assert.match(r.svg, /25\.000%\{transform:translate\(0px,0px\);animation-timing-function:steps\(3,end\)\}40\.000%\{transform:translate\(0px,-150px\)/, '4 frames at 10 fps from 0.5 s');
  assert.match(r.svg, /45\.000%\{transform:translate\(0px,0px\)/, 'loop starts again at 0.9 s');
  await assert.rejects(compile('reel 200x100 2s\nshot s 0,0 10x10 "x"', { shot: async () => '<svg/>' }), /not a shot file/);
});

test('forms models write: one color from the shape own fill, swapped sfx args, say with en="…"', async () => {
  const r = await compile('reel 200x100 2s\nrect a 0,0 9x9 fill=#112233\ncolor a 1s #ff0000\nsfx click 0.5s\nsay 0.2s en="Hi." tr="Merhaba."', { voice: null });
  assert.match(r.svg, /fill:#112233[^@]*fill:#ff0000/, 'color goes from the own fill');
  assert.match(r.svg, /kind="sfx" at="0\.500s"/);
  assert.match(r.svg, /text="Hi\."/);
  await assert.rejects(compile('reel 200x100 2s\nrect a 0,0 9x9\ncolor a 1s #f00'), /give "a" a fill= to start from/);
});

test('a voice up to 0.5 s early is moved after the one before (note); a later one stays a warning', async () => {
  const words = (n) => Array.from({ length: n }, () => 'word').join(' ');
  const end = 0.5 + estimateSpeech(words(5)), early = +(end - 0.3).toFixed(2), at = +(end + 0.15).toFixed(2);
  const r = await compile(`reel 640x360 9s\nsay 0.5s "${words(5)}"\nsay ${early}s "${words(2)}"`, { tts: null });
  assert.equal(r.notes.length, 1);
  const [, from, to] = r.notes[0].match(/^line 3: voice moved from ([\d.]+)s to ([\d.]+)s, after line 2$/);
  assert.equal(+from, early);
  assert.ok(Math.abs(+to - at) <= 0.011, `${to} ≈ ${at}`);
  assert.ok(!r.warnings.some((w) => /voice starts/.test(w)));
  const placed = [...r.svg.matchAll(/kind="voice" at="([\d.]+)s"/g)].map((m) => +m[1]);
  assert.ok(Math.abs(placed[1] - at) <= 0.011, `${placed[1]} ≈ ${at}`);
  const far = await compile(`reel 640x360 9s\nsay 0s "${words(5)}"\nsay 1s "${words(2)}"`, { tts: null });
  assert.deepEqual(far.notes, []);
  assert.match(far.warnings.join('\n'), /line 3: voice starts at 1\.00s/);
});

test('a centred text past an edge is anchored at that side (note); one that cannot fit stays a warning', async () => {
  const run = async (body) => { const r = await compile(`reel 320x180 2s\n${body}`, { voice: null }); return { w: r.warnings.filter((x) => / runs (off|above|below) /.test(x)), n: r.notes, svg: r.svg }; };
  let r = await run('text t 30,40 "A long title that is centred"');
  assert.deepEqual(r.w, []);
  assert.match(r.n[0], /line 2: text "t" ran off the left edge \(text is centred on x\), so it is anchored at its start \(anchor=start\)/);
  assert.match(r.svg, /<text x="30" y="40" text-anchor="start"/);
  r = await run('text t 300,40 "Ends far to the right"');
  assert.match(r.n[0], /right edge .*\(anchor=end\)/);
  r = await run('text t 160,40 "A title far too long to fit into this small frame at all" size=20');
  assert.match(r.w[0], /line 2: text "t" runs off the left edge by ~\d+ px \(text is centred on x: use anchor=start or a larger x\) and off the right edge/);
  assert.match((await run('text t 300,40 "Ends far right" anchor=start size=20')).w[0], /off the right edge/);
  assert.match((await run('text t 160,6 "Too high" size=24')).w[0], /above the top edge/);
  assert.deepEqual((await run('text t 160,90 "Centred in the frame"')).n, []);
  assert.deepEqual((await run('text t 30,40 "A long title that is centred"\nmove t 0s..1s to=100,0')).n, []);
});

test('show and hide on one id are a state: the last switch wins; a part window still gates', async () => {
  const r = await compile('reel 100x100 4s\nrect a 0,0 10x10\nhide a 0s\nshow a 1s\nhide a 2s', { voice: null });
  assert.match(r.svg, /@keyframes k0\{0%\{opacity:1\}0\.000%\{opacity:1\}0\.025%\{opacity:0\}25\.000%\{opacity:0\}25\.025%\{opacity:1\}50\.000%\{opacity:1\}50\.025%\{opacity:0\}100%\{opacity:0\}\}/);
  assert.doesNotMatch(r.svg, /@keyframes k1/);
  assert.deepEqual(r.warnings, []);
  // one switch per id compiles as before
  assert.match((await compile('reel 100x100 4s\nrect a 0,0 10x10\nshow a 1s', { voice: null })).svg, /@keyframes k0\{0%\{opacity:0\}25\.000%\{opacity:0\}25\.025%\{opacity:1\}100%\{opacity:1\}\}/);
  // in a part, the author's switches are a state inside the part's own show/hide
  const p = await compile('reel 100x100 auto\npart 2s one\nrect s 0,0 10x10\npart 2s two\nrect a 0,0 10x10\nhide a 0s\nshow a 1s', { voice: null });
  assert.equal((p.svg.match(/@keyframes k\d+\{[^@]*opacity/g) || []).length, 3);
  assert.deepEqual(p.warnings, []);
});

test('op=0 means hidden until the first fade or show; fades on one id are one timeline', async () => {
  const r = await compile('reel 320x180 4s\nrect a 0,0 10x10 op=0\nrect b 0,0 10x10 op=0\ntext c 160,90 "Hi" op=0\nfade a 1s..2s\nfade b 1s..2s 0.8..0\nshow c 2s', { voice: null });
  assert.deepEqual(r.notes, ['line 2: "a" has op=0, so it is hidden until line 5 (fade at 1s) brings it in', 'line 3: "b" has op=0, so it is hidden until line 6 (fade at 1s) brings it in', 'line 4: "c" has op=0, so it is hidden until line 7 (show at 2s) brings it in']);
  assert.doesNotMatch(r.svg, /opacity="0"/);
  assert.match(r.svg, /@keyframes k1\{0%\{opacity:0\}25\.000%\{opacity:0\}25\.025%\{opacity:0\.8\}50\.000%\{opacity:0\}100%\{opacity:0\}\}/); // b: a jump to 0.8, then out
  // "hide now, fade in later": the first fade no longer holds 0 for the whole reel
  const seq = await compile('reel 320x180 4s\nrect v 0,0 10x10\nfade v 0s..0.1s 0\nfade v 1s..2s', { voice: null });
  assert.match(seq.svg, /@keyframes k0\{0%\{opacity:1\}0\.000%\{opacity:1\}2\.500%\{opacity:0\}25\.000%\{opacity:0\}50\.000%\{opacity:1\}100%\{opacity:1\}\}/);
  assert.deepEqual(seq.warnings, []);
  const both = await compile('reel 320x180 4s\nrect v 0,0 10x10\nfade v 0s..0.01s 0..0\nshow v 2s\nhide v 3s', { voice: null });
  assert.match(both.svg, /@keyframes k0\{0%\{opacity:0\}0\.000%\{opacity:0\}0\.250%\{opacity:0\}50\.000%\{opacity:0\}50\.025%\{opacity:1\}75\.000%\{opacity:1\}75\.025%\{opacity:0\}100%\{opacity:0\}\}/);
  const lap = await compile('reel 320x180 4s\nrect v 0,0 10x10\nfade v 0s..2s\nfade v 1s..3s 1..0', { voice: null });
  assert.match(lap.warnings[0], /^line 4: this fade starts at 1s while line 3 is still fading "v" until 2s/);
});

test('a shape that is never visible is a warning (its parent is named, not its children)', async () => {
  const w = (await compile('reel 320x180 4s\nrect a 0,0 10x10\nrect h 0,0 10x10 op=0\nrect k 0,0 5x5 in=h\nrect g 0,0 10x10 op=0.1\nfade g 0s..1s 0..0.1\nrect z 0,0 10x10\nfade z 0s..1s 0..0', { voice: null })).warnings;
  assert.deepEqual(w, [
    'line 3: "h" is never visible: it has op=0 and nothing fades it in; remove op= or add a fade',
    'line 5: "g" is never visible: op=0.1 multiplies its fades (up to 0.1), so it shows at most 1 %; drop op= or fade to 1',
    'line 7: "z" is never visible: line 8 keeps it at 0 for the whole reel',
  ]);
  // a show for 0.05 s between grid steps still counts as seen
  assert.deepEqual((await compile('reel 320x180 2s\nrect a 0,0 10x10\nrect b 0,0 10x10\nhide b 0s\nshow b 1.02s\nhide b 1.07s', { voice: null })).warnings, []);
});

test('an empty poster frame is a warning; a poster on a part boundary is not', async () => {
  const w = async (src) => (await compile(src, { voice: null })).warnings.filter((x) => /poster frame|no shapes/.test(x));
  assert.match((await w('reel 320x180 4s poster=1\nrect a 0,0 10x10\nfade a 2s..3s'))[0], /line 1: nothing is visible at the poster frame \(1s\).*most shapes are on screen at 3s \(poster=3\)/);
  // no poster= and an empty middle: the frame where the most shows becomes the poster (ties nearest the middle)
  const pick = await compile('reel 320x180 4s\nrect a 0,0 10x10\nrect b 0,0 10x10\nfade a 1s..1.5s 1..0\nfade b 0s..0.3s 0..1\nfade b 0.8s..1s 1..0', { voice: null });
  assert.match(pick.svg, /data-poster="0.8"/);
  assert.deepEqual(pick.warnings, []);
  assert.match(pick.notes[0], /^line 1: nothing is visible at the middle frame \(2s\), so the poster is 0.8s/);
  assert.match((await compile('reel 320x180 2s\nrect a 0,0 10x10 op=0', { voice: null })).warnings[0], /nothing is visible at any time/);
  assert.match((await w('reel 320x180 4s\nsay 0.5s "Only a voice."'))[0], /no shapes, only sound and subtitles/);
  assert.deepEqual(await w('reel 320x180 4s poster=3\nrect a 0,0 10x10\nfade a 2s..3s'), []);
  assert.deepEqual(await w('reel 320x180 auto poster=2\npart 2s one\nrect a 0,0 10x10\npart 2s two in=fade\nrect b 0,0 10x10'), []);
});

test('say +0.3s starts after the voice before ends; in a part never before the part', async () => {
  const r = await compile('reel 320x180 auto\npart 6s a\nrect a 0,0 10x10\nsay 0.5s "This first sentence is long enough to run on."\nsay +0.3s "Second line."\npart 4s b\nrect b 0,0 10x10\nsay +0.2s "Third."', { voice: null });
  assert.deepEqual(r.voices, [{ ln: 4, t0: 0.5, t1: 3.51, part: 'a', abs: [0.5, 3.51] }, { ln: 5, t0: 3.81, t1: 4.88, part: 'a', abs: [3.81, 4.88] }, { ln: 8, t0: 0.2, t1: 0.92, part: 'b', abs: [6.2, 6.92] }]);
  assert.match(r.svg, /data-t="3\.81\.\.4\.88"/);
  assert.deepEqual(r.warnings.filter((w) => !/no voice engine/.test(w)), []);
  assert.equal((await compile('reel 320x180 3s\nrect a 0,0 10x10\nsay +0.4s "First."', { voice: null })).voices[0].t0, 0.4);
  await assert.rejects(compile('reel 320x180 3s\nsay +x "Bad."', { voice: null }), /line 2: /);
});

test('a late voice in an auto reel lengthens the last part', async () => {
  const r = await compile('reel 320x180 auto\npart 2s a\nrect a 0,0 10x10\npart 2s b\nrect b 0,0 10x10\nsay 0.5s "One two three four five six."', { voice: null });
  assert.match(r.notes.at(-1), /part "b" is now [\d.]+s and the reel is now [\d.]+s/);
  assert.ok(r.stats.duration > 4 && r.stats.duration <= 5.5);
  assert.deepEqual(r.warnings.filter((w) => /after the reel/.test(w)), []);
});

test('lint: true skips audio encoding but keeps warnings, notes and track lengths', async () => {
  const src = readFileSync('examples/jingle.reel', 'utf8') + '\nsay 0.2s "A voice line that runs a little past the end of the jingle."';
  const a = await compile(src, { voice: null }), b = await compile(src, { voice: null, lint: true });
  assert.deepEqual([b.warnings, b.notes, b.stats.duration], [a.warnings, a.notes, a.stats.duration]);
  assert.deepEqual(b.svg.match(/frames="\d+"/g), a.svg.match(/frames="\d+"/g));
  assert.ok(b.stats.audioBytes < a.stats.audioBytes);
});

test('an icon or text on top of another text while both show is a warning; text on its own panel is not', async () => {
  const w = async (src) => (await compile(src, { voice: null })).warnings.filter((x) => /covers/.test(x));
  const icon = await w('reel 400x200 2s\nrect card 120,80 160x40\nicon x 150,100 x size=32 in=card\ntext msg 200,108 "Invalid password entered" size=20 in=card');
  assert.equal(icon.length, 1, 'too long to move beside the icon inside its card');
  assert.match(icon[0], /line 3: icon "x" covers text "msg" \(line 4\) at 0\.25s; text is centred on x: anchor=start/);
  assert.deepEqual(await w('reel 400x200 2s\nicon x 150,100 x size=32\ntext msg 180,108 "Invalid password" size=20 anchor=start'), []);
  const swap = 'reel 400x200 4s\ntext a 200,100 "80%" size=20\ntext b 200,100 "90%" size=20\n';
  assert.equal((await w(swap + 'fade b 1s..2s')).length, 1, 'b fades in while a still shows');
  assert.deepEqual(await w(swap + 'hide a 1s\nshow b 1s'), [], 'one replaces the other');
  assert.deepEqual(await w('reel 400x200 2s\nrect btn 100,80 200x40\ntext l 200,106 "Go" in=btn\ntext m 200,106 "Go" in=l'), [], 'nested text is meant');
  assert.deepEqual(await w('reel 400x200 2s\nicon x 150,100 x size=32\ntext msg 200,108 "Invalid password" size=20\nmove msg 0s..0.5s to=0,60'), [], 'moved away at rest');
});

test('a show or hide at the end of the reel stays a switch at the end, not a fade over the reel', async () => {
  const r = await compile('reel 320x180 5s\nrect a 0,0 10x10\nrect b 0,0 10x10\nhide a 0s\nshow a 1s\nhide a 5s\nshow b 5s', { voice: null });
  assert.deepEqual(r.warnings, ['line 7: "b" is never visible: it shows at 5s, the end of the 5s reel; show it earlier or make the reel longer']);
  const frames = [...r.svg.matchAll(/@keyframes k\d+\{([^@]*?)\}\}/g)].map((m) => m[1]);
  // no keyframe list may name 100 % twice: the second would turn the switch into a fade
  for (const f of frames) assert.ok((f.match(/100(\.000)?%\{/g) || []).length <= 2 && !/100\.000%\{[^}]*\}100\.000%/.test(f), f);
  // a stays shown to the end (hide at 5s is the last instant); b stays hidden
  assert.ok(frames.some((f) => f.includes('20.020%{opacity:1}100.000%{opacity:1}100%{opacity:1')), frames.join(' '));
  assert.ok(frames.some((f) => f === '0%{opacity:0}100.000%{opacity:0}100%{opacity:0'), frames.join(' '));
});

test('count: one text counts in steps, keeps its words, counts down, and says what it cannot count', async () => {
  const r = await compile('reel 320x180 3s\ntext p 160,100 "0%" size=40\ncount p 0s..2s 0..100 step=5\ntext n 160,150 "T-3" size=20\ncount n 0s..2s 3..1', { voice: null });
  assert.deepEqual(r.warnings, []);
  const p = /<g id="p">([\s\S]*?)<\/text>/.exec(r.svg)[1];
  assert.equal((p.match(/<tspan /g) || []).length, 21);
  assert.match(p, /<tspan x="160">0%<\/tspan><tspan x="160" dy="64">5%<\/tspan>/);
  assert.match(p, />100%<\/tspan>$/);
  assert.match(r.svg, /@keyframes k0\{0%\{transform:translate\(0px,0px\)\}0\.000%\{transform:translate\(0px,0px\);animation-timing-function:steps\(20,end\)\}66\.667%\{transform:translate\(0px,-1280px\)\}/);
  const n = /<g id="n">([\s\S]*?)<\/text>/.exec(r.svg)[1];
  assert.deepEqual([...n.matchAll(/>(T-\d)<\/tspan>/g)].map((m) => m[1]), ['T-3', 'T-2', 'T-1']);
  // decimals count by 0.1; very long counts take bigger steps, with a note
  const d = await compile('reel 320x180 2s\ntext a 100,100 "$0.0k"\ncount a 0s..1s 0..0.5\ntext b 100,150 "0"\ncount b 0s..1s 0..100000', { voice: null });
  assert.deepEqual([...d.svg.matchAll(/>(\$[\d.]+k)<\/tspan>/g)].map((m) => m[1]), ['$0.0k', '$0.1k', '$0.2k', '$0.3k', '$0.4k', '$0.5k']);
  assert.match(d.notes.join('\n'), /line 5: counting 0\.\.100000 by 1 is over 400 values, so it counts by 250/);
  const bad = async (src) => compile(`reel 320x180 2s\n${src}`, { voice: null }).then(() => '', (e) => e.message);
  assert.match(await bad('rect a 0,0 10x10\ncount a 0s..1s 0..9'), /line 3: count needs a text object, "a" is a rect/);
  assert.match(await bad('text a 0,0 "Score"\ncount a 0s..1s 0..9'), /line 3: count needs a number in the text of "a"/);
  assert.match(await bad('text a 0,0 "0"\ncount a 0s..1s'), /line 3: count needs a time span and a range/);
});

test('count … pop: each value, the first too, scales in from 0 at its turn around the number', async () => {
  const r = await compile('reel 320x180 4s\ntext n 160,120 "3" size=100\ncount n 0s..2s 3..1 pop', { voice: null });
  assert.deepEqual(r.warnings, []);
  const kfp = /@keyframes k0p\{([^@]*?)\}\}/.exec(r.svg)[1];
  // pops at 0 s, 1 s and 2 s (25 % and 50 % of 4 s), each 0.3 s long
  for (const at of ['0.000%{transform:scale(0)', '25.000%{transform:scale(0)', '50.000%{transform:scale(0)']) assert.ok(kfp.includes(at), kfp);
  assert.ok(kfp.includes('32.500%{transform:scale(1)}') && kfp.includes('57.500%{transform:scale(1)}'), kfp);
  assert.match(r.svg, /<g class="a" style="transform-box:view-box;transform-origin:160px 85px;animation-name:k0p"><clipPath id="k0">/);
  // without pop there is no pop animation
  assert.doesNotMatch((await compile('reel 320x180 4s\ntext n 160,120 "3"\ncount n 0s..2s 3..1', { voice: null })).svg, /k0p/);
});

test('an icon on a centred text beside it: the text starts after the icon, with a note; not when it moves or would not fit', async () => {
  const r = await compile('reel 640x360 4s\nrect card 200,120 240x80 r=12 fill=#333\nicon ok 240,160 check size=32 in=card\ntext t 260,168 "Welcome back" size=20 in=card\nicon x 600,300 x size=40\ntext u 590,308 "No" size=20', { voice: null });
  assert.deepEqual(r.warnings, []);
  assert.deepEqual(r.notes.filter((n) => /covered text/.test(n)), [
    'line 4: icon "ok" covered text "t" (text is centred on x), so the text starts after it: 261,168 anchor=start',
    'line 6: icon "x" covered text "u" (text is centred on x), so the text starts before it: 574,308 anchor=end',
  ]);
  assert.match(r.svg, /<text x="261" y="168" text-anchor="start"/);
  // a text that moves elsewhere, or one that would run out of its card, keeps the warning
  const w = async (src) => (await compile(`reel 640x360 4s\n${src}`, { voice: null })).warnings.filter((x) => /covers text/.test(x)).length;
  const moved = await compile('reel 640x360 4s\nicon ok 100,100 check size=32\ntext t 110,108 "Hello" size=20\nmove t 1s..2s to=0,40', { voice: null });
  assert.deepEqual(moved.notes.filter((n) => /covered text/.test(n)), [], 'a moving text is left alone');
  const shake = await compile('reel 640x360 4s\nrect card 200,120 240x80\nicon ok 240,160 x size=32 in=card\ntext t 260,168 "Wrong" size=20 in=card\nmove card 1s..1.2s to=-8,0\nmove card 1.2s..1.4s to=8,0', { voice: null });
  assert.deepEqual([shake.warnings, shake.notes.filter((n) => /covered text/.test(n)).length], [[], 1], 'both shake with their card');
  assert.equal(await w('rect card 80,60 120x80\nicon ok 100,100 check in=card\ntext t 120,108 "A very long message" in=card'), 1);
});

test('the svg has a name and the voice script for screen readers', async () => {
  const r = await compile('reel 320x180 4s title="Hi & bye"\ntext t 160,90 "Hello"\nsay +0.3s "Second."\nsay 0.2s "First <one>."', { voice: null });
  assert.match(r.svg, /^<svg [^>]* role="img" aria-labelledby="tinyreel.title tinyreel.desc">\n<title id="tinyreel.title">Hi &amp; bye<\/title><desc id="tinyreel.desc">First &lt;one>. Second.<\/desc>/);
  const plain = await compile('reel 320x180 2s\nrect r 0,0 10x10\ntext t 160,90 "Hello   there"', { voice: null });
  assert.match(plain.svg, /aria-labelledby="tinyreel.title">\n<title id="tinyreel.title">Hello there<\/title>\n/);
  assert.match((await compile('reel 320x180 2s\nrect r 0,0 10x10', { voice: null })).svg, /<title id="tinyreel.title">tinyreel scene<\/title>/);
});

test('a preview loop holds its poster frame for people who ask for less motion; the player build has no loop to hold', async () => {
  const src = 'reel 320x180 4s poster=1.5\nrect r 0,0 40x40\nmove r 0s..4s to=200,0';
  const pv = (await compile(src, { voice: null, preview: true })).svg;
  assert.match(pv, /@media \(prefers-reduced-motion:reduce\)\{\.a\{animation-play-state:paused;animation-delay:-1\.5s\}\}/);
  assert.doesNotMatch((await compile(src, { voice: null })).svg, /prefers-reduced-motion/);
});

test('vtt: the subtitles of a compiled svg as WebVTT, in time order, lines and words kept', async () => {
  const { toVtt } = await import('../src/index.js');
  const r = await compile('reel 320x180 8s sub=words\nsay +0.2s "Second line, after the first one, which is quite a lot longer than one subtitle row can hold."\nsay 0.2s "First & <best>."', { voice: null });
  const v = toVtt(r.svg);
  assert.match(v, /^WEBVTT\n\n1\n00:00:00\.200 --> 00:00:0\d\.\d{3}\nFirst & <best>\.\n\n2\n/);
  const cue2 = v.split('\n\n')[2].split('\n').filter(Boolean);
  assert.ok(cue2.length >= 4, 'a long subtitle keeps its line break');
  assert.equal(cue2.slice(2).join(' '), 'Second line, after the first one, which is quite a lot longer than one subtitle row can hold.');
  assert.equal(toVtt((await compile('reel 320x180 2s\nrect r 0,0 9x9', { voice: null })).svg), 'WEBVTT\n');
});

test('the embedded player carries no comment lines or indentation, and no string in it spans lines', async () => {
  const { attachPlayer, decodeModel, domToModel } = await import('../src/index.js');
  for (const f of [attachPlayer, decodeModel, domToModel]) assert.ok(!String(f).split('\n').some((l) => (l.match(/`/g) || []).length % 2), `${f.name}: a template literal spans lines`);
  const { leanSource } = await import('../src/runtime.js');
  const s = leanSource();
  assert.ok(!s.split('\n').some((l) => /^\s/.test(l) || l.startsWith('//')), 'a line keeps its indentation or is a comment');
  assert.ok(s.length < String(attachPlayer).length + String(decodeModel).length + String(domToModel).length);
});

test('voices keep more of the original than the scene preset, unless the scene asks for audio=small', async () => {
  const { VOICE } = await import('../src/index.js');
  assert.deepEqual(VOICE, { kMax: 64, relDb: -45, knot: 1 });
  // a voice with many partials, so the number of kept coefficients shows in the bytes
  const voice = async () => Float32Array.from({ length: 16000 }, (_, i) => [...Array(40)].reduce((s, _, k) => s + Math.sin(i * (k + 1) * 0.031) / (k + 1), 0) * 0.1);
  const size = async (audio) => (await compile(`reel 320x180 2s${audio}\nsay 0s "Hi."`, { voice })).stats.audioBytes;
  const [normal, small] = [await size(''), await size(' audio=small')];
  assert.ok(normal > 1.5 * small, `${normal} vs ${small}`);
});

test('22,050 Hz (the default) and 16 kHz builds keep pitch, length and voice timing; audio=small stays 16 kHz', async () => {
  const { xmlToModel, decodeModel, voiceCache } = await import('../src/index.js');
  const src = 'reel 320x180 2s\ntone 0s A4 1\nsay 1s "hi"';
  const seen = [];
  const voice = async (t, o) => { seen.push(o.sr); return new Float32Array(Math.round(0.5 * o.sr)).map((_, i) => 0.3 * Math.sin((2 * Math.PI * 300 * i) / o.sr)); };
  const a = await compile(src, { voice, sr: 16000 }), b = await compile(src, { voice });
  assert.match(a.svg, /<audio-code sr="16000"/);
  assert.match((await compile(src.replace('2s', '2s audio=small'), { voice: null })).svg, /<audio-code sr="16000"/);
  assert.match(b.svg, /<audio-code sr="22050" hop="512" samples="44100"/);
  assert.deepEqual(seen, [16000, 22050]);
  const m = xmlToModel(b.svg), pcm = decodeModel(m);
  assert.equal(m.sr, 22050);
  assert.equal(pcm.length, 44100);
  // pitch: zero crossings of the tone in 0.2..0.8 s give 440 Hz
  let z = 0; const i0 = 0.2 * 22050, i1 = 0.8 * 22050;
  for (let i = i0 + 1; i < i1; i++) if (pcm[i - 1] < 0 && pcm[i] >= 0) z++;
  assert.ok(Math.abs(z / 0.6 - 440) < 5, `tone at ${z / 0.6} Hz`);
  // the voice track lasts as long at either rate, and reuse never crosses rates
  const t = (svg) => +/data-t="1\.00\.\.([\d.]+)"/.exec(svg)[1];
  assert.ok(Math.abs(t(a.svg) - t(b.svg)) < 0.05, `${t(a.svg)} vs ${t(b.svg)}`);
  assert.ok([...voiceCache(b.svg).keys()].every((k) => !k.includes('|16000')));
  assert.ok([...voiceCache(a.svg).keys()].every((k) => k.endsWith('|16000')));
  await assert.rejects(() => compile(src, { sr: 1000 }), /8000 to 48000/);
});

test('sfx and drum tracks keep up to 128 coefficients a frame (HITS), audio=small its 12 (24 in a short frame)', async () => {
  const { xmlToModel, HITS } = await import('../src/index.js');
  const most = async (src) => Math.max(...xmlToModel((await compile(src, { voice: null })).svg).tracks.flatMap((t) => t.groups.flatMap((g) => g.cos.map((c) => c.runs.reduce((n, [, v]) => n + v.filter((q) => q).length, 0)))));
  assert.equal(HITS.kMax, 128);
  assert.ok(await most('reel 100x100 1s\nsfx 0s click\ndrums 0.2s "kshh"') > 28);
  assert.ok(await most('reel 100x100 1s audio=small\nsfx 0s click') <= 24, 'a short frame keeps twice as many');
});

test('tone and notes tracks are encoded like voices (VOICE: up to 64 coefficients, 128 in a short frame), audio=small 12 (24)', async () => {
  const { xmlToModel } = await import('../src/index.js');
  const most = async (src) => Math.max(...xmlToModel((await compile(src, { voice: null })).svg).tracks.flatMap((t) => t.groups.flatMap((g) => g.cos.map((c) => c.runs.reduce((n, [, v]) => n + v.filter((q) => q).length, 0)))));
  const n = await most('reel 100x100 2s\nnotes 0s "C4,E4,G4" 0.3 wave=saw');
  const { xmlToModel: x2 } = await import('../src/index.js');
  assert.ok(x2((await compile('reel 100x100 2s\nnotes 0.5s "C4,E4,G4" 0.3 wave=saw', { voice: null })).svg).tracks[0].groups.some((g) => g.cos.some((c) => c.short === 8)), 'the first onset is a short frame (D-076)');
  assert.ok(n > 28 && n <= 128, `${n} coefficients (64, or 128 in a short frame)`);
  assert.ok(await most('reel 100x100 2s audio=small\ntone 0s C4+E4 1 wave=saw') <= 24);
});

test('loudness: vol= is applied once; a voice is brought to VOICE_DB; effects sit at UNDER_VOICE in a scene with a voice', async () => {
  const { xmlToModel, decodeModel, activeLevel, SR } = await import('../src/index.js');
  const { VOICE_DB, UNDER_VOICE } = await import('../src/compile.js');
  const vols = (svg) => [...svg.matchAll(/<track\b[^>]*>/g)].map((t) => +((/ vol="([^"]*)"/.exec(t[0]) || [0, 1])[1]));
  const plain = await compile('reel 100x100 2s\nsfx 0.2s click', { voice: null }), half = await compile('reel 100x100 2s\nsfx 0.2s click vol=0.5', { voice: null });
  const peak = (svg) => decodeModel(xmlToModel(svg)).reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  assert.deepEqual(vols(half.svg), [0.5]);
  assert.ok(Math.abs(peak(half.svg) / peak(plain.svg) - 0.5) < 0.01, 'vol=0.5 is half the level, not a quarter');
  const voice = async () => Float32Array.from({ length: SR }, (_, i) => 0.05 * Math.sin((2 * Math.PI * 220 * i) / SR));
  const r = await compile('reel 100x100 2s\nsay 0s "Hi."\nsfx 0.2s click vol=0.8', { voice });
  const [gv, gs] = vols(r.svg), m = xmlToModel(r.svg);
  assert.equal(gs, +(0.8 * UNDER_VOICE).toFixed(3));
  m.tracks = m.tracks.filter((t) => t.kind === 'voice');
  m.tracks[0].vol = gv;
  assert.ok(Math.abs(activeLevel(decodeModel(m), 507) - VOICE_DB) < 0.3, `voice level ${activeLevel(decodeModel(m), 507)}`);
});

test('broken lines the fuzz found fail with an error that names the line (bench/FUZZ.md)', async () => {
  const cases = [
    ['reel 320x180 -4s\nrect r 0,0 10x10', /^Error: line 1: the reel needs a length above 0/],
    ['reel 320x180 4s\nrect r 0,0 10x10\npulse r 0s..3s period=-1s', /^Error: line 3: pulse period must be at least 0.05s/],
    ['reel 320x180 4s\nrect r 0,0 10x10\npulse r 0s..3s period=0s', /^Error: line 3: pulse period/],
    ['reel 320x180 4s\ntone 0.4s Aabc 0.12', /^Error: line 2: bad note "Aabc"/],
    ['reel 320x180 4s\nnotes 0.2s C5,E5 -0.2s', /^Error: line 2: note step must be above 0/],
    ['reel 320x180 4s\ntone 0.2s C4+E4 -0.9s', /^Error: line 2: tone length must be above 0/],
    ['reel 320x180 4s\ndrums 0s..2s "khsh" bpm=0', /^Error: line 2: bpm must be from 20 to 400/],
  ];
  for (const [src, re] of cases) await assert.rejects(async () => compile(src, { voice: null, lint: true }), re, src);
});

test('the embedded player is the minified player, and src/player.min.js matches a fresh minify (node tools/player-min.mjs --write-src)', async () => {
  const { minified } = await import('../tools/player-min.mjs');
  const fresh = await minified();
  assert.equal(runtimeSource(), fresh);
  assert.ok(!fresh.includes(']]>'), 'the player would end its CDATA section');
  assert.doesNotThrow(() => new Function(fresh));
});

test('thousands of overlapping texts: the cover check stays fast and its warnings stop at 50', async () => {
  let s = 'reel 1280x720 4s\n';
  for (let i = 0; i < 6000; i++) s += `text t${i} ${(i * 37) % 1200},${(i * 53) % 700} "line ${i}" size=14\n`;
  const t0 = Date.now(), r = await compile(s, { voice: null }), cover = r.warnings.filter((x) => /covers text/.test(x));
  assert.ok(Date.now() - t0 < 5000, `took ${Date.now() - t0} ms`);
  assert.equal(cover.length, 50);
  assert.ok(r.warnings.includes('more texts cover others after these 50; fix these first'));
});

test('names a page shares are prefixed per video: keyframes, referenced ids, the .a rule, title and desc (D-093)', async () => {
  const a = (await compileRaw('reel 320x180 2s\nrect box 10,10 40x40 fill=#fff\nfade box 0s..1s\nsay 0.2s "Hi."', { voice: null })).svg;
  const b = (await compileRaw('reel 320x180 3s\nrect box 10,10 40x40 fill=#fff\nfade box 0s..1s', { voice: null })).svg;
  const P = /^<svg [^>]* id="(r[0-9a-z]+)"/.exec(a)[1], Q = /^<svg [^>]* id="(r[0-9a-z]+)"/.exec(b)[1];
  assert.notEqual(P, Q);
  assert.equal(a, (await compileRaw('reel 320x180 2s\nrect box 10,10 40x40 fill=#fff\nfade box 0s..1s\nsay 0.2s "Hi."', { voice: null })).svg);
  assert.match(a, new RegExp(`aria-labelledby="${P}_title ${P}_desc"`));
  assert.match(a, new RegExp(`<style>#${P} \\.a\\{animation-duration:2s`));
  const kf = [...a.matchAll(/@keyframes ([\w-]+)\{/g)].map((m) => m[1]);
  assert.ok(kf.length && kf.every((n) => n.startsWith(P)));
  for (const m of a.matchAll(/animation-name:([^;"]+)/g)) for (const n of m[1].split(',')) assert.ok(kf.includes(n.trim()), n);
  assert.match(a, /<g id="box"/);
});

test('the file order: shapes, then the player, then the sound data in start order (a slow connection shows the picture at once and can play while the rest loads)', async () => {
  const { svg } = await compileRaw('reel 320x180 2s audio=music\nrect a 10,10 50x50 fill=#fff\nnotes 1s C5,E5 0.3s\ntone 0.2s 440 0.2s\n', { voice: null });
  const shape = svg.indexOf('<rect'), sound = svg.indexOf('<audio-code'), player = svg.indexOf('<script');
  assert.ok(shape > 0 && player > shape && sound > player, `order: shape ${shape}, player ${player}, sound ${sound}`);
  const at = [...svg.matchAll(/<track\b[^>]* at="([^"]*)s"/g)].map((m) => +m[1]);
  assert.deepEqual(at, [...at].sort((a, b) => a - b));
  assert.equal(at.length, 2);
});

test('a repeated sound is written once: later copies are same="id" references, and voice reuse reads only full tracks', async () => {
  const { voiceCache } = await import('../src/index.js');
  const { svg } = await compileRaw('reel 320x180 6s audio=music\nrect a 10,10 50x50 fill=#fff\ndrums 0s..1s "kh" bpm=120\ndrums 2s..3s "kh" bpm=120\ndrums 4s..5s "kh" bpm=100\nnotes 1s C5,E5 0.3s\n', { voice: null });
  const heads = [...svg.matchAll(/<track\b[^>]*>/g)].map((m) => m[0]);
  const refs = heads.filter((h) => / same="/.test(h));
  assert.equal(refs.length, 1, heads.join('\n'));
  assert.match(refs[0], /at="2\.000s"[^>]* same="s0"/);
  assert.match(svg, /same="s0"><\/track>/);
  const voiced = '<audio-code sr="22050" hop="512" samples="1"><track id="s0" kind="voice" at="0.000s" text="Hi" voice="en-us" rate="150" frames="2"><g at="0.000s" gainDb="1"></g></track><track id="s1" kind="voice" at="1.000s" text="Hi" voice="en-us" rate="150" frames="2" same="s0"></track></audio-code>';
  assert.match(voiceCache(voiced).get('Hi|en-us|150'), /^<track id="s0"/);
});

test('a long drums line is written in equal parts that add up to the whole line (D-100)', async () => {
  const { compile, xmlToModel, decodeModel } = await import('../src/index.js');
  const { bandError } = await import('../tools/fidelity.mjs');
  const reel = 'reel 320x180 30s audio=music\ndrums 0s..30s "khsh" bpm=110';
  const [whole, parts] = await Promise.all([{ wholeLines: true }, {}].map((o) => compile(reel, { voice: null, ...o })));
  const at = [...parts.svg.matchAll(/<track\b[^>]* at="([\d.]+)s"/g)].map((m) => m[1]);
  assert.equal(at.length, 7, '27 bars of 1.09 s in parts of 4 bars');
  assert.equal(at[1], '4.363636', 'a part starts to the microsecond');
  assert.equal((parts.svg.match(/ same="s0"/g) || []).length, 5, 'equal parts are references; the last, shorter part is not');
  assert.ok(parts.svg.length < whole.svg.length / 3);
  const a = decodeModel(xmlToModel(whole.svg)), b = decodeModel(xmlToModel(parts.svg));
  assert.equal(a.length, b.length);
  assert.ok(bandError(a, b) < 1.5, `parts sound like the whole line: ${bandError(a, b).toFixed(2)} dB`);
  const short = await compile('reel 320x180 6s\ndrums 0s..6s "khsh" bpm=110', { voice: null });
  assert.equal((short.svg.match(/<track\b/g) || []).length, 1, 'a line of 8 s or less stays one track');
  assert.equal(short.svg, (await compile('reel 320x180 6s\ndrums 0s..6s "khsh" bpm=110', { voice: null, wholeLines: true })).svg);
});

test('pulse rests at full opacity before and after its span; whole dips to min fill it (phase 129)', async () => {
  const { svg } = await compileRaw('reel 320x180 4s\nrect r 0,0 10x10\npulse r 1s..2.5s period=1 min=0.3', { voice: null });
  const k = /@keyframes \w+\{([^\n]*opacity[^\n]*)\}/.exec(svg)[1];
  assert.equal(k, '0%{opacity:1}25.000%{opacity:1}34.375%{opacity:0.3}43.750%{opacity:1}53.125%{opacity:0.3}62.500%{opacity:1}100%{opacity:1}');
});

test('words: a text shows each word in turn, rolling up at its turn, the last at the span end (phase 133)', async () => {
  const { svg } = await compileRaw('reel 320x180 4s\ntext t 160,90 "new" size=20\nwords t 1s..3s "new,half,full"', { voice: null });
  assert.match(svg, /<tspan x="160">new<\/tspan><tspan x="160" dy="32">half<\/tspan><tspan x="160" dy="32">full<\/tspan>/);
  assert.match(svg, /\{0%\{transform:translate\(0px,0px\)\}25\.000%\{transform:translate\(0px,0px\)\}45\.000%\{transform:translate\(0px,0px\)\}50\.000%\{transform:translate\(0px,-32px\)\}70\.000%\{transform:translate\(0px,-32px\)\}75\.000%\{transform:translate\(0px,-64px\)\}100%/);
  await assert.rejects(compileRaw('reel 320x180 4s\ntext t 160,90 "x"\nwords t 1s..3s "one"', { voice: null }), /^Error: line 3: words needs two or more words with commas/);
  await assert.rejects(compileRaw('reel 320x180 4s\nrect t 0,0 9x9\nwords t 1s..3s "a,b"', { voice: null }), /^Error: line 3: words needs a text object/);
});

test('words on cue: given change times, one per word after the first; span lines unchanged (phase 137)', async () => {
  const kfOf = async (l) => /@keyframes \w+\{([^\n]*translate[^\n]*)\}/.exec((await compileRaw(`reel 320x180 4s\ntext t 160,90 "new" size=20\n${l}`, { voice: null })).svg)[1].replace(/transform:translate/g, '');
  assert.equal(await kfOf('words t 1s,2.5s "new,half,full"'), '0%{(0px,0px)}20.000%{(0px,0px)}20.000%{(0px,0px)}25.000%{(0px,-32px)}57.500%{(0px,-32px)}62.500%{(0px,-64px)}100%{(0px,-64px)}');
  assert.equal(await kfOf('words t 2s "a,b"'), '0%{(0px,0px)}45.000%{(0px,0px)}45.000%{(0px,0px)}50.000%{(0px,-32px)}100%{(0px,-32px)}');
  await assert.rejects(compileRaw('reel 320x180 4s\ntext t 160,90 "x"\nwords t 1s,2s,3s "a,b,c"', { voice: null }), /^Error: line 3: words has 3 words, so it needs 2 change times/);
  await assert.rejects(compileRaw('reel 320x180 4s\ntext t 160,90 "x"\nwords t 2s,1s "a,b,c"', { voice: null }), /^Error: line 3: words change times must go forward: 2s then 1s/);
});

test('repeat=n plays a move, fade, scale or spin span n times back to back, each from its start (phase 138)', async () => {
  const { svg, warnings } = await compileRaw('reel 320x180 4s\ncircle d 100,40 5\nmove d 1s..2s to=0,60 repeat=2 ease=in', { voice: null });
  assert.deepEqual(warnings.filter((w) => !/no voice/.test(w)), []);
  assert.match(svg, /\{0%\{transform:translate\(0px,0px\)\}25\.000%\{transform:translate\(0px,0px\);animation-timing-function:[^}]+\}50\.000%\{transform:translate\(0px,60px\)\}50\.025%\{transform:translate\(0px,0px\);animation-timing-function:[^}]+\}75\.000%\{transform:translate\(0px,60px\)\}100%\{transform:translate\(0px,60px\)\}\}/);
  const once = (await compileRaw('reel 320x180 4s\ncircle d 100,40 5\nspin d 1s..2s 90', { voice: null })).svg;
  assert.equal(once, (await compileRaw('reel 320x180 4s\ncircle d 100,40 5\nspin d 1s..2s 90 repeat=1', { voice: null })).svg);
  await assert.rejects(compileRaw('reel 320x180 4s\ncircle d 100,40 5\nmove d 1s..2s to=0,6 repeat=0', { voice: null }), /^Error: line 3: repeat= is how many times the span plays/);
  await assert.rejects(compileRaw('reel 320x180 4s\ncircle d 100,40 5\nfade d 0s..1s\nfade d 2s..3s 1..0 repeat=2', { voice: null }), /^Error: line 4: repeat= on a fade needs it to be the only fade/);
});

test('swing=n plays a span there and back in turn and holds where the last cycle ends (phase 140)', async () => {
  const { svg, warnings } = await compileRaw('reel 320x180 4s\nrect p 150,20 4x80\nspin p 1s..1.5s 30 swing=3 ease=inout origin=152,20', { voice: null });
  assert.deepEqual(warnings.filter((w) => !/no voice/.test(w)), []);
  assert.match(svg, /\{0%\{transform:rotate\(0deg\)\}25\.000%\{transform:rotate\(0deg\);animation-timing-function:[^}]+\}37\.500%\{transform:rotate\(30deg\);animation-timing-function:[^}]+\}50\.000%\{transform:rotate\(0deg\);animation-timing-function:[^}]+\}62\.500%\{transform:rotate\(30deg\)\}100%\{transform:rotate\(30deg\)\}\}/);
  const even = (await compileRaw('reel 320x180 4s\ncircle d 100,40 5\nfade d 1s..2s 0..1 swing=2', { voice: null })).svg;
  assert.match(even, /75\.000%\{opacity:0\}100%\{opacity:0\}\}/);
  await assert.rejects(compileRaw('reel 320x180 4s\ncircle d 100,40 5\nmove d 1s..2s to=6,0 swing=2 repeat=2', { voice: null }), /^Error: line 3: use one of repeat=, swing= or steps=/);
  await assert.rejects(compileRaw('reel 320x180 4s\ncircle d 100,40 5\nmove d 1s..2s to=6,0 swing=1.5', { voice: null }), /^Error: line 3: swing= is how many times/);
  await assert.rejects(compileRaw('reel 320x180 4s\ncircle d 100,40 5\nfade d 0s..1s\nhide d 3s\nfade d 1s..2s 1..0.3 swing=2', { voice: null }), /swing= on a fade needs it to be the only fade/);
});

test('steps=n every=T adds a move or spin up n times, one step every T, and holds the total (phase 142)', async () => {
  const { svg, warnings } = await compileRaw('reel 320x180 4s\nline h 160,90 160,30\nspin h 1s..1.2s 6 steps=3 every=1s origin=160,90', { voice: null });
  assert.deepEqual(warnings.filter((w) => !/no voice/.test(w)), []);
  assert.match(svg, /\{0%\{transform:rotate\(0deg\)\}25\.000%\{transform:rotate\(0deg\)\}30\.000%\{transform:rotate\(6deg\)\}50\.000%\{transform:rotate\(6deg\)\}55\.000%\{transform:rotate\(12deg\)\}75\.000%\{transform:rotate\(12deg\)\}80\.000%\{transform:rotate\(18deg\)\}100%\{transform:rotate\(18deg\)\}\}/);
  const back = (await compileRaw('reel 320x180 4s\nrect s 0,100 20x20\nmove s 0s..1s to=20,-10 steps=3', { voice: null })).svg;
  assert.match(back, /25\.000%\{transform:translate\(20px,-10px\)[^}]*\}50\.000%\{transform:translate\(40px,-20px\)[^}]*\}75\.000%\{transform:translate\(60px,-30px\)\}100%\{transform:translate\(60px,-30px\)\}/);
  const bad = (line) => compileRaw(`reel 320x180 4s\nrect s 0,100 20x20\n${line}`, { voice: null });
  await assert.rejects(bad('fade s 0s..1s steps=2'), /^Error: line 3: steps= adds up a move or a spin; on a fade use repeat= or swing=/);
  await assert.rejects(bad('move s 0s..1s to=5,0 steps=2 every=0.5s'), /^Error: line 3: every= is the time from one step's start to the next, at least the span \(1s\)/);
  await assert.rejects(bad('move s 0s..1s to=5,0 every=2s'), /^Error: line 3: every= goes with steps=/);
  await assert.rejects(bad('move s 0s..1s to=5,0 steps=2 repeat=2'), /^Error: line 3: use one of repeat=, swing= or steps=/);
});

test('follow moves a shape centre along a path: lines and arcs, repeat=, swing= and clear errors (phase 145)', async () => {
  const kfs = (svg) => [...svg.matchAll(/([\d.]+)%\{transform:translate\((-?[\d.]+)px,(-?[\d.]+)px\)/g)].map((m) => [+m[1], +m[2], +m[3]]);
  const one = async (reel) => { const { svg, warnings } = await compileRaw(reel, { voice: null }); assert.deepEqual(warnings.filter((w) => !/no voice/.test(w)), []); return kfs(svg); };
  const line = await one('reel 320x180 2s\npath road "M0 0 h100"\ncircle b 0,0 5\nfollow b 0s..1s path=road');
  assert.ok(line.every(([, , y]) => y === 0) && line.at(-1)[1] === 100 && line.length <= 4, 'a straight leg is its two ends (phase 153)');
  const arc = await one('reel 320x180 2s\npath road "M100 50 A50 50 0 0 1 0 50"\nrect b 90,40 20x20\nfollow b 0s..1s path=road');
  for (const [, x, y] of arc) assert.ok(Math.abs(Math.hypot(x + 100 - 50, y + 50 - 50) - 50) < 0.15, `${x},${y} is on the arc`);
  assert.ok(arc.some(([, x, y]) => Math.hypot(x + 50, y - 50) < 1), 'passes the bottom (50,100)');
  const sw = await one('reel 320x180 4s\npath road "M0 0 L40 0"\ncircle b 0,0 5\nfollow b 1s..2s path=road swing=2');
  assert.deepEqual(sw.at(-1), [100, 0, 0]);
  const bad = (l) => compileRaw(`reel 320x180 2s\npath road "M0 0 h100"\nrect r 0,0 10x10\ncircle b 0,0 5\n${l}`, { voice: null });
  await assert.rejects(bad('follow b 0s..1s'), /^Error: line 5: follow needs path=/);
  await assert.rejects(bad('follow b 0s..1s path=rod'), /^Error: line 5: follow: no shape "rod"/);
  await assert.rejects(bad('follow b 0s..1s path=r'), /^Error: line 5: follow: "r" is a rect; path= names a path/);
});

test('follow … turn faces the shape along the path: straight 0°, a quarter arc ends at 90°, a swing back faces 180° (phase 146)', async () => {
  const degs = async (reel) => { const { svg, warnings } = await compileRaw(reel, { voice: null }); assert.deepEqual(warnings.filter((w) => !/no voice/.test(w)), []); return [svg, [...svg.matchAll(/rotate\((-?[\d.]+)deg\)/g)].map((m) => +m[1])]; };
  const [flat, a] = await degs('reel 320x180 2s\npath road "M0 50 h200"\nrect van 0,40 30x20\nfollow van 0s..1s path=road turn');
  assert.ok(a.length >= 2 && a.every((d) => d === 0));
  assert.match(flat, /transform-box:view-box;transform-origin:15px 50px;/);
  const [, q] = await degs('reel 320x180 2s\npath road "M0 0 A100 100 0 0 1 100 100"\nrect van -15,-10 30x20\nfollow van 0s..1s path=road turn');
  assert.ok(Math.abs(q.at(-1) - 90) < 3 && Math.abs(q[0]) < 3, `${q[0]} … ${q.at(-1)}`);
  const [, sw] = await degs('reel 320x180 4s\npath road "M0 50 h200"\nrect van 0,40 30x20\nfollow van 1s..2s path=road swing=2 turn');
  assert.ok(sw.includes(0) && Math.abs(sw.at(-1)) === 180);
  await assert.rejects(compileRaw('reel 320x180 2s\npath road "M0 0 h9"\ncircle b 0,0 5\nfollow b 0s..1s path=road spin', { voice: null }), /^Error: line 4: follow takes a span, path= and optionally the word turn/);
});

test('several follows on one shape are one timeline of legs, with to=/from= and holds between them (phase 147)', async () => {
  const { svg, warnings } = await compileRaw('reel 320x180 4s\npath road "M0 0 h100"\ncircle b 0,0 5\nfollow b 0s..1s path=road to=40%\nfollow b 2s..3s path=road', { voice: null });
  assert.deepEqual(warnings.filter((w) => !/no voice/.test(w)), []);
  assert.equal((svg.match(/@keyframes/g) || []).length, 1 + (svg.match(/@keyframes [^{]*\{0%\{opacity/g) || []).length);
  const kf = [...svg.matchAll(/([\d.]+)%\{transform:translate\((-?[\d.]+)px,(-?[\d.]+)px\)/g)].map((m) => [+m[1], +m[2]]);
  assert.ok(kf.some(([p, x]) => p === 25 && x === 40), 'reaches 40% at 1 s');
  assert.ok(kf.every(([p, x]) => !(p > 25 && p < 50) || x === 40), 'holds between the legs');
  assert.deepEqual(kf.at(-1), [100, 100]);
  const bad = (l) => compileRaw(`reel 320x180 4s\npath road "M0 0 h100"\ncircle b 0,0 5\n${l}`, { voice: null });
  await assert.rejects(bad('follow b 0s..2s path=road to=50%\nfollow b 1s..3s path=road'), /^Error: line 5: this follow starts at 1s while line 4 still moves "b" until 2s/);
  await assert.rejects(bad('follow b 0s..1s path=road to=150%'), /^Error: line 4: to= is how far along the path, from 0% to 100%/);
  await assert.rejects(bad('follow b 0s..1s path=road to=50% repeat=2'), /^Error: line 4: repeat= and swing= on follow need it to be the only follow/);
});

test('a motion that ends past the reel is a warning; a loop that runs to the end is not (phase 151)', async () => {
  const r = await compile('reel 320x180 2s\ncircle a 10,10 5\nmove a 1s..3s to=50,0\nspin a 0.5s..1s 30 repeat=9\ntext t 50,50 "a"\nwords t 1s,2.5s "a,b,c"', { voice: null });
  const w = r.warnings.filter((x) => /cut off/.test(x));
  assert.equal(w.length, 2);
  assert.match(w[0], /^line 3: move "a" ends at 3s, past the end of the 2s reel, so it is cut off; make the reel 3s or longer/);
  assert.match(w[1], /^line 6: words "t" ends at 2.5s/);
});

test('follow keeps only the rows it needs: on a circle every moment stays within 0.3 px and 3.5° of the path (the direction is read over 6 px), nothing after the end (phase 153)', async () => {
  const { svg } = await compileRaw('reel 320x180 5s\npath o "M200 100 A50 50 0 1 0 100 100 A50 50 0 1 0 200 100"\nrect p 190,95 20x10\nfollow p 0.5s..2s path=o repeat=9 turn', { voice: null });
  const rows = [...svg.matchAll(/([\d.]+)%\{transform:translate\((-?[\d.]+)px,(-?[\d.]+)px\) rotate\((-?[\d.]+)deg\)/g)].map((m) => [(+m[1] * 5) / 100, +m[2], +m[3], +m[4]]);
  assert.ok(rows.length < 160, `${rows.length} rows for three turns (one row per 2 px was 471)`);
  assert.ok(rows.every(([t]) => t <= 5), 'no row after the end');
  for (let t = 0.5; t <= 5; t += 0.01) {
    const k = rows.findIndex(([u]) => u >= t), [t1, x1, y1, d1] = rows[k], [t0, x0, y0, d0] = rows[k - 1] ?? rows[k], f = t1 > t0 ? (t - t0) / (t1 - t0) : 0;
    const x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f, d = d0 + (d1 - d0) * f;
    const a = (2 * Math.PI * (((t - 0.5) / 1.5) % 1)), ex = 50 * Math.cos(a) - 50, ey = -50 * Math.sin(a);
    assert.ok(Math.hypot(x - ex, y - ey) < 0.3, `${t.toFixed(2)}s: ${x.toFixed(2)},${y.toFixed(2)} vs ${ex.toFixed(2)},${ey.toFixed(2)}`);
    const want = -90 - (a * 180) / Math.PI, diff = (((d - want) % 360) + 540) % 360 - 180;
    assert.ok(Math.abs(diff) < 3.5, `${t.toFixed(2)}s: ${d.toFixed(1)}° vs ${want.toFixed(1)}°`);
  }
});

test('a part whose times were written from the reel start is read that way, with a note; a mixed part warns with a hint (phase 156)', async () => {
  const whole = 'reel 320x180 auto\npart 3s a\nrect r 0,0 10x10\npart 5s b\ncircle c 50,50 10\nfade c 3.5s..4s\nmove c 4s..7.5s to=30,0\nsay 3.2s "Hi there."';
  const local = 'reel 320x180 auto\npart 3s a\nrect r 0,0 10x10\npart 5s b\ncircle c 50,50 10\nfade c 0.5s..1s\nmove c 1s..4.5s to=30,0\nsay 0.2s "Hi there."';
  const a = await compile(whole, { voice: null }), b = await compile(local, { voice: null });
  assert.equal(unprefixed(a.svg), unprefixed(b.svg));
  assert.match(a.notes[0], /^line 4: part "b" starts at 3s and its times were written from the reel's start \(3.2s..7.5s\); they are read that way/);
  assert.deepEqual(a.warnings.filter((w) => !/no voice/.test(w)), []);
  const mixed = await compile(local.replace('move c 1s..4.5s to', 'move c 1s..7.5s to'), { voice: null });
  assert.ok(mixed.warnings.some((w) => /^line 7: 7.5s is after the end of part "b" \(5s long\); times in a part start at 0 at the part's start, so did you mean 4.5s\?/.test(w)));
});

test('a spin on a shape with children turns about the shape, so an orbit made with a pivot keeps its centre (phase 158)', async () => {
  const { svg } = await compile('reel 320x180 2s\ncircle pivot 160,90 1 fill=#fff\ncircle planet 260,90 8 fill=#4ea3ff in=pivot\nspin pivot 0s..2s 360', { voice: null });
  assert.match(svg, /transform-box:view-box;transform-origin:160px 90px;/);
  const lone = await compile('reel 320x180 2s\ncircle sun 160,90 10\nspin sun 0s..2s 360', { voice: null });
  assert.match(lone.svg, /transform-box:fill-box;transform-origin:center;/);
  const cloud = await compile('reel 320x180 2s\nrect c 100,100 80x20\ncircle p 120,95 15 in=c\nscale c 0s..1s 0.5..1', { voice: null });
  assert.match(cloud.svg, /transform-box:fill-box;transform-origin:center;/, 'a scale keeps the box');
});

test('an in= child written relative to its parent is a warning with the reel position it may mean (phase 159)', async () => {
  const w = async (src) => (await compile(`reel 640x360 4s\n${src}`, { lint: true, voice: null })).warnings.filter((x) => /reel coordinates/.test(x));
  assert.match((await w('circle orbit 320,180 1\ncircle planet 120,0 12 in=orbit'))[0], /^line 3: circle "planet" is at 120,0, far from "orbit" \(line 2\); in= children use reel coordinates, so did you mean 440,180 \(120,0 from its centre\)\?/);
  assert.match((await w('rect btn 220,150 200x60\ntext label 100,30 "Go" in=btn'))[0], /did you mean 320,180 \(100,30 from its top-left corner\)/);
  assert.deepEqual(await w('rect btn 220,150 200x60\ntext label 320,186 "Go" in=btn'), []);
  assert.deepEqual(await w('rect corner 10,10 60x30\ntext c 20,15 "x" in=corner'), []);
});

test('a word a motion line does not read is a warning, with to= for a move (phase 161)', async () => {
  const w = async (l) => (await compile(`reel 320x180 2s\ncircle a 10,10 5\ntext t 50,50 "x"\n${l}`, { lint: true, voice: null })).warnings.filter((x) => /not read/.test(x));
  assert.match((await w('move a 0s..1s 50,0'))[0], /^line 4: move reads a span and from=\/to=; "50,0" is not read: did you mean to=50,0\?/);
  assert.match((await w("type t 0s..1s print('hi')"))[0], /type reveals it/);
  assert.deepEqual(await w('type t 0s..1s cursor\nspin a 0s..1s 90\ntext n 90,50 "0"\ncount n 0s..1s 1..3 pop'), []);
});

test('a move written as places after the moves before it is read as a step (note); steps and overlapping moves stay as they are (D-138)', async () => {
  const r = await compile('reel 320x180 4s\ncircle d 40,40 5\nmove d 1s..2s to=100,0\nmove d 2s..3s from=100,0 to=100,80\nmove d 3s..3.5s from=100,80', { voice: null });
  assert.deepEqual(r.notes, [
    'line 4: moves on "d" add up and it is already at 100,0, so from=100,0 to=100,80 is read as places: a step of to=0,80',
    'line 5: moves on "d" add up and it is already at 100,80, so from=100,80 to=0,0 is read as places: a step of to=-100,-80',
  ]);
  assert.match(r.svg, /translate\(0px,80px\)/);
  assert.match(r.svg, /translate\(-100px,-80px\)/);
  const steps = await compile('reel 320x180 4s\ncircle d 40,40 5\nmove d 1s..2s to=100,0\nmove d 2s..3s to=0,80', { voice: null });
  assert.deepEqual(steps.notes, []);
  const both = await compile('reel 320x180 4s\ncircle d 40,40 5\nmove d 1s..3s to=100,0\nmove d 2s..3s from=100,0 to=0,0', { voice: null });
  assert.deepEqual(both.notes, []);
});
