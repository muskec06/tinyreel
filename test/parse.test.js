// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/index.js';
import { plainCompile } from './plain.js';

test('scene, shapes, motions, sounds and comments', () => {
  const a = parse(`# comment
reel 320x180 3s bg=#101010   # trailing comment
rect box 10,10 50x20 fill=#ff0000 r=4
text t 160,90 "Say \\"hi\\" #1" size=20
move box 0s..1s from=0,20
say 0.5s "Hello there."`);
  assert.equal(a.scene.w, 320);
  assert.equal(a.scene.dur, 3);
  assert.equal(a.scene.bg, '#101010');
  assert.equal(a.objects[0].kw.fill, '#ff0000');
  assert.equal(a.objects[1].args[1], 'Say "hi" #1');
  assert.equal(a.motions[0].kind, 'move');
  assert.equal(a.sounds[0].at, 0.5);
});

test('errors carry line numbers', () => {
  assert.throws(() => parse('rect a 0,0 1x1'), /line 1: a scene must start/);
  assert.throws(() => parse('reel 10x10 1s\nwobble a'), /line 2: unknown command "wobble"/);
  assert.throws(() => parse('reel 10x10 1s\nrect a 0,0 1x1\nrect a 0,0 1x1'), /line 3: duplicate id "a"/);
  assert.throws(() => parse('reel 10x10 1s\nfade ghost 0s..1s'), /line 2: no object "ghost"/);
  assert.throws(() => parse('reel 10x10 1s\nrect a 0,0 1x1 in=b'), /line 2: in=b must name an earlier object/);
  assert.throws(() => parse('reel 10x10 1s\ntext a 0,0 "open'), /line 2: unclosed quote/);
});

test('parts: local times, auto duration, shapes scoped to their part', async () => {
  const a = parse(`reel 320x180 auto
text title 160,20 "kept"
part 4s intro
rect a 10,10 50x20
fade a 1s..2s
sub 0.5s..3s "one"
part 6s main
circle b 50,50 10
move b 1s..2.5s from=0,20
sfx 0.5s pop
drums 1s..5s "kh"
say 2 "Hello there."`);
  assert.equal(a.scene.dur, 10);
  assert.deepEqual(a.parts.map((p) => [p.name, p.t0, p.len]), [['intro', 0, 4], ['main', 4, 6]]);
  assert.equal(a.motions[0].args[0], '1s..2s');
  assert.equal(a.motions[1].args[0], '5s..6.5s');
  assert.deepEqual([a.subs[0].t0, a.subs[0].t1], [0.5, 3]);
  assert.deepEqual(a.sounds.map((s) => [s.at, s.until]), [[4.5, null], [5, 9], [6, null]]);
  const extra = a.motions.slice(2).map((m) => `${m.kind} ${m.id} ${m.args[0]}`);
  assert.deepEqual(extra, ['hide a 4s', 'show b 4s']); // "title" stays; the last part runs to the end
  assert.deepEqual(a.warnings, []);
  const w = parse('reel 320x180 5s\npart 3s x\nrect r 0,0 1x1\nfade r 4s..5s\npart 3s y').warnings;
  assert.equal(w.length, 2);
  assert.match(w[0], /line 4: 4s is after the end of part "x" \(3s long\)/);
  assert.match(w[1], /parts end at 6s, after the reel \(5s\); use "reel 320x180 auto"/);
  assert.throws(() => parse('reel 320x180 auto\nrect r 0,0 1x1'), /"auto" needs part lines/);
  const compile = plainCompile((await import('../src/index.js')).compile);
  const r = await compile('reel 320x180 auto\npart 2s a\nsay 0 "One two three four five six seven"\npart 2s b\nsay 0.5 "Eight"', { tts: null });
  assert.ok(r.warnings.some((x) => /\(in part "b", which starts at 2s\)/.test(x)), r.warnings.join('\n'));
});

test('lenient geometry: rect size with a comma, circle radius as r=', async () => {
  const compile = plainCompile((await import('../src/index.js')).compile);
  const r = await compile('reel 100x100 1s\nrect a 0,0 40,20\ncircle c 50,50 r=8', { tts: null });
  assert.match(r.svg, /<rect x="0" y="0" width="40" height="20"/);
  assert.match(r.svg, /<circle cx="50" cy="50" r="8"/);
});

test('chart: bars and line become plain shapes with ids, bars grow from the base', async () => {
  const a = parse('reel 400x300 2s\nchart c 0,0 400x200 bars 1,2,4 labels=A,B,C values=none fill=#123456\nscale c-3 0s..1s 0..1');
  const ids = a.objects.map((o) => o.id);
  assert.deepEqual(ids, ['c', 'c-axis', 'c-1', 'c-l1', 'c-2', 'c-l2', 'c-3', 'c-l3']);
  assert.ok(a.objects.slice(1).every((o) => o.kw.in === 'c'));
  const bar3 = a.objects.find((o) => o.id === 'c-3');
  assert.deepEqual(bar3.args, ['293.3,24', '80x150']); // tallest bar: from the top pad to the base (200 - 26)
  const compile = plainCompile((await import('../src/index.js')).compile);
  const r = await compile('reel 400x300 2s\nchart c 0,0 400x200 bars 1,2,4\nscale c-1 0s..1s 0..1', { tts: null });
  assert.match(r.svg, /transform-origin:66\.7px 200px/);
  assert.match(r.svg, /@keyframes k0\{[^}]*scale\(1,0\)/);
  const l = parse('reel 400x300 2s\nchart d 0,0 400x200 line 3,1').objects.map((o) => o.id);
  assert.deepEqual(l, ['d', 'd-axis', 'd-line', 'd-1', 'd-v1', 'd-2', 'd-v2']);
  assert.throws(() => parse('reel 1x1 1s\nchart c 0,0 9x9 pie 1,2'), /"bars" or "line"/);
  assert.throws(() => parse('reel 1x1 1s\nrect c-1 0,0 1x1\nchart c 0,0 9x9 bars 1'), /duplicate id "c-1"/);
});

test('sub=words lights each word in turn; long subtitles wrap; short default ones stay plain', async () => {
  const compile = plainCompile((await import('../src/index.js')).compile);
  assert.equal(parse('reel 9x9 1s sub=dark,words').scene.sub, 'dark');
  assert.equal(parse('reel 9x9 1s sub=dark,words').scene.words, true);
  const r = await compile('reel 640x360 4s sub=words\nsub 1s..3s "Hello brave world."', { tts: null });
  assert.equal((r.svg.match(/<tspan class="a w"/g) || []).length, 3);
  assert.match(r.svg, /\.w\{animation-timing-function:step-end\}/);
  assert.match(r.svg, /@keyframes u0w0\{0%,[\d.]+%\{fill:#fff\}25%\{fill:#ffd166\}\}/);
  const plain = await compile('reel 640x360 4s\nsub 1s..3s "Hello brave world."', { tts: null });
  assert.match(plain.svg, />Hello brave world\.<\/text>/);
  const long = 'This line is far too long to fit on one subtitle row of a small six hundred forty pixel frame.';
  const w = await compile(`reel 640x360 4s\nsub 1s..3s "${long}"`, { tts: null });
  assert.equal((w.svg.match(/<tspan x="320"/g) || []).length, 2);
  assert.match(w.svg, /dy="1\.2em"/);
});

test('a subtitle ends when the next one starts', async () => {
  const compile = plainCompile((await import('../src/index.js')).compile);
  const r = await compile('reel 640x360 6s\nsub 1s..4s "one"\nsub 3s..5s "two"', { tts: null });
  assert.match(r.svg, /data-t="1\.00\.\.2\.85">one/);
  assert.match(r.svg, /data-t="3\.00\.\.5\.00">two/);
});

test('part in=fade|slide|wipe: the part comes in over 0.4 s; files without it are unchanged', () => {
  const a = parse('reel 200x100 auto bg=#111\npart 2s a\nrect x 0,0 9x9\npart 3s b in=slide\nrect y 0,0 9x9\ntext t 5,5 "k" in=y\npart 2s c in=wipe\ncircle z 5,5 3');
  const m = a.motions.map((m) => `${m.kind} ${m.id} ${m.args[0]}${m.kw.from ? ` from=${m.kw.from}` : ''}${m.kw.to ? ` to=${m.kw.to}` : ''}`);
  assert.ok(m.includes('fade y 2s..2.4s'));
  assert.ok(m.includes('move y 2s..2.4s from=20,0'));
  assert.ok(!m.some((x) => /^(fade|move) t /.test(x))); // children move with their parent
  assert.ok(m.includes('move _part3_wipe 5s..5.5s to=200,0'));
  const w = a.objects.find((o) => o.id === '_part3_wipe');
  assert.deepEqual([w.args, w.kw.fill], [['0,0', '200x100'], '#111']);
  assert.equal(a.objects.at(-1).id, '_part3_wipe'); // drawn over the part's shapes
  assert.throws(() => parse('reel 9x9 auto\npart 1s a in=zoom'), /use fade, slide, wipe/);
});

test('an id from an earlier part can name a new shape in a later part', () => {
  const a = parse('reel 200x100 auto\ntext brand 5,5 "b"\npart 2s a\ntext title 9,9 "A"\nfade title 0s..1s\npart 2s b\ntext title 9,9 "B"\nrect box 0,0 5x5 in=title\nfade title 0s..1s\nchart title2 0,0 90x50 bars 1,2\nscale title2-1 0s..1s 0..1');
  assert.deepEqual(a.objects.filter((o) => o.kind === 'text' && !o.id.startsWith('title2')).map((o) => o.id), ['brand', 'title', 'title__2']);
  assert.equal(a.objects.find((o) => o.id === 'box').kw.in, 'title__2');
  assert.deepEqual(a.motions.filter((m) => m.kind === 'fade').map((m) => `${m.id} ${m.args[0]}`), ['title 0s..1s', 'title__2 2s..3s']);
  assert.throws(() => parse('reel 9x9 auto\npart 1s a\nrect x 0,0 1x1\nrect x 0,0 1x1'), /duplicate id "x"/);
  assert.throws(() => parse('reel 9x9 auto\nrect x 0,0 1x1\npart 1s a\nrect x 0,0 1x1'), /duplicate id "x"/); // shared ids stay unique
  const c = parse('reel 9x9 auto\npart 1s a\nchart c 0,0 9x9 bars 1\npart 1s b\nchart c 0,0 9x9 bars 2\nscale c-1 0s..1s 0..1');
  assert.equal(c.motions[0].id, 'c__2-1');
});

test('kind a,b,c time stagger=s: one line becomes one motion per id, each s later', () => {
  const a = parse('reel 320x180 4s\nrect a 0,0 10x10\nrect b 0,0 10x10\nrect c 0,0 10x10\nfade a,b,c 0s..0.5s stagger=0.2\nshow a,b 1s');
  const fades = a.motions.filter((m) => m.kind === 'fade');
  assert.deepEqual(fades.map((m) => [m.id, m.args[0]]), [['a', '0s..0.5s'], ['b', '0.2s..0.7s'], ['c', '0.4s..0.9s']]);
  assert.ok(!('stagger' in fades[1].kw));
  assert.deepEqual(a.motions.filter((m) => m.kind === 'show').map((m) => [m.id, m.args[0]]), [['a', '1s'], ['b', '1s']]);
  const p = parse('reel 320x180 auto\npart 2s one\npart 2s two\nrect a 0,0 10x10\nrect b 0,0 10x10\nscale a,b 0s..0.4s 0..1 stagger=0.1');
  assert.deepEqual(p.motions.filter((m) => m.kind === 'scale').map((m) => m.args[0]), ['2s..2.4s', '2.1s..2.5s']);
});

test('chart trend= adds id-trend over the bar tops; draw on a dashed path keeps one dash array (mask)', async () => {
  const a = parse('reel 400x300 2s\nchart c 0,0 400x200 bars 1,2 labels=A,B trend=#3cff9a');
  const t = a.objects.find((o) => o.id === 'c-trend');
  assert.equal(t.kind, 'path');
  assert.equal(t.kw.dash, '6,6');
  assert.throws(() => parse('reel 1x1 1s\nchart c 0,0 9x9 line 1,2 trend=#fff'), /trend= is for bars/);
  const { repeatedAttribute } = await import('../tools/svg-check.mjs');
  const compile = plainCompile((await import('../src/index.js')).compile);
  const r = await compile('reel 400x300 2s\nchart c 0,0 400x200 bars 1,2 trend=#3cff9a\ndraw c-trend 0.5s..1s', { voice: null });
  assert.equal(repeatedAttribute(r.svg), null);
  assert.match(r.svg, /<mask id="dm_c-trend"[^>]*><path [^>]*pathLength="1" stroke-dasharray="1 2"/);
  assert.match(r.svg, /mask="url\(#dm_c-trend\)"/);
  const plain = await compile('reel 9x9 1s\npath p "M0 0 L9 9" stroke=#fff\ndraw p 0s..1s', { voice: null });
  assert.doesNotMatch(plain.svg, /<mask/);
});

test('a motion span that ends before it starts is an error that shows the right form', async () => {
  const { parse } = await import('../src/parse.js');
  assert.throws(() => parse('reel 320x180 8s\ncircle a 10,10 5\npulse a 4.4s..1.0s period=0.5'), /line 3: 4\.4s\.\.1\.0s ends before it starts; a span is start\.\.end \(4\.4s\.\.5\.4s lasts 1 s\)/);
  assert.doesNotThrow(() => parse('reel 320x180 8s\ncircle a 10,10 5\nfade a 1s..2s 1..0'));
  const compile = plainCompile((await import('../src/index.js')).compile);
  await assert.rejects(compile('reel 320x180 8s\ncircle a 10,10 5\npulse a 2s..2s', { voice: null }), /line 3: pulse needs a span that lasts, e\.g\. 2s\.\.4s/);
});

test('every example an error shows is a line that parses and compiles', async () => {
  const { EXAMPLE } = await import('../src/parse.js');
  const compile = plainCompile((await import('../src/index.js')).compile);
  const holder = { draw: 'path p "M20 90 L300 90"', type: 'code c 20,20 "let x = 1"', count: 'text t 160,40 "0"', words: 'text t 160,40 "one"', follow: 'path road "M20 90 L300 90"\ncircle ball 20,90 8' };
  const needsFile = new Set(['image', 'shot', 'clip']);
  for (const [cmd, line] of Object.entries(EXAMPLE)) {
    assert.ok(line.startsWith(`${cmd} `), cmd);
    const head = /^(move|fade|scale|spin|color|pulse|draw|show|hide|type|count|words|follow)$/.test(cmd) ? `${holder[cmd] ?? 'rect box 20,20 120x60'}\n` : '';
    const src = `reel 320x180 4s\n${head}${line}\n`;
    const model = parse(src);
    assert.ok(model, cmd);
    if (!needsFile.has(cmd) && cmd !== 'say') await compile(src);
  }
  assert.throws(() => parse('reel 320x180 4s\nfade box 1s..2s\n'), /no object "box": write the shape first, e\.g\. rect box/);
  assert.throws(() => parse('reel 320x180 4s\nfade box\n'), /fade needs .*, e\.g\. fade box 0s\.\.0\.5s/);
  await assert.rejects(compile('reel 320x180 4s\ncircle dot 160 20\n'), /e\.g\. 120,80/);
  assert.throws(() => parse('reel 320x180 4s\ntext t 1,2 "Hi\n'), /unclosed quote: .*e\.g\./);
});

test('did you mean: typos name the nearest known word, nothing when none is close', async () => {
  const { nearest, distance } = await import('../src/near.js');
  const compile = plainCompile((await import('../src/index.js')).compile);
  assert.equal(distance('bxo', 'box'), 1);
  assert.equal(nearest('rcet', ['rect', 'circle']), 'rect');
  assert.equal(nearest('zzzz', ['rect', 'circle']), null);
  assert.equal(nearest('y', ['r', 'op']), null); // too short to guess
  const R = 'reel 320x180 4s\n';
  assert.throws(() => parse(`${R}rcet box 1,1 2x2\n`), /unknown command "rcet"; did you mean "rect"\?/);
  assert.throws(() => parse(`${R}rect box 1,1 2x2\nfade bxo 0s..1s\n`), /no object "bxo"; did you mean "box"\? Or write the shape first/);
  assert.throws(() => parse(`${R}rect box 1,1 2x2\ncircle c 1,1 2 in=bxo\n`), /in=bxo must name an earlier object; did you mean "box"\?/);
  const w = parse(`${R}rect box 1,1 2x2 fil=#fff\ntext t 9,9 "a" anchor=satrt\n`).warnings;
  assert.ok(w.some((x) => /line 2: unknown key fil= \(ignored\); did you mean "fill"\?/.test(x)), w.join('\n'));
  assert.ok(w.some((x) => /line 3: anchor=satrt is not one of start, middle, end \(ignored\); did you mean "start"\?/.test(x)), w.join('\n'));
  assert.ok(!parse(`reel 320x180 4s langs=tr\ntext t 9,9 "a" tr="b"\nsay 1s "Hi" tr="Selam"\n`).warnings.some((x) => /unknown key/.test(x)));
  await assert.rejects(compile(`${R}icon i 9,9 strr\n`), /unknown icon "strr"; did you mean "star"\?/);
  await assert.rejects(compile(`${R}rect box 1,1 2x2\nfade box 0s..1s ease=otu\n`), /did you mean "out"\?/);
  await assert.rejects(compile(`${R}sfx 1s clikc\n`), /unknown sfx "clikc"; did you mean "click"\?/);
  await assert.rejects(compile(`${R}tone 1s C4 0.5s wave=sien\n`), /did you mean "sine"\?/);
});

test('a duplicate id names the line that has it and a new name', () => {
  assert.throws(() => parse('reel 320x180 4s\nrect a 1,1 2x2\ncircle a 5,5 3\n'), /line 3: duplicate id "a": line 2 already has it; give each shape its own id, e\.g\. a2/);
});

test('quickFix applies a did-you-mean on its line, and nothing else', async () => {
  const { quickFix } = await import('../src/near.js');
  const S = 'reel 320x180 4s\nrcet box 1,1 2x2 fil=#fff\nfade a,bxo 0s..1s ease=otu\ntext t 1,1 "satrt" anchor=satrt in=bxo\n';
  const fix = (msg) => quickFix(S, msg)?.split('\n');
  assert.equal(fix('line 2: unknown command "rcet"; did you mean "rect"?')[1], 'rect box 1,1 2x2 fil=#fff');
  assert.equal(fix('line 2: unknown key fil= (ignored); did you mean "fill"?')[1], 'rcet box 1,1 2x2 fill=#fff');
  assert.equal(fix('Error: line 3: no object "bxo"; did you mean "box"? Or write the shape first')[2], 'fade a,box 0s..1s ease=otu');
  assert.equal(fix('line 3: unknown ease "otu"; did you mean "out"? (in, out)')[2], 'fade a,bxo 0s..1s ease=out');
  assert.equal(fix('line 4: anchor=satrt is not one of start, middle, end (ignored); did you mean "start"?')[3], 'text t 1,1 "satrt" anchor=start in=bxo');
  assert.equal(fix('line 4: in=bxo must name an earlier object; did you mean "box"?')[3], 'text t 1,1 "satrt" anchor=satrt in=box');
  assert.equal(quickFix(S, 'line 2: bad number "x", e.g. 12'), null);
  assert.equal(quickFix(S, 'line 9: unknown command "zz"; did you mean "rect"?'), null);
  assert.equal(quickFix(S, 'line 2: unknown icon "strr"; did you mean "star"?'), null); // the word is not on that line
});

test('tinyreel check --fix mends typos in place and prints each change', async () => {
  const { mkdtempSync, writeFileSync, readFileSync } = await import('node:fs');
  const { execFileSync } = await import('node:child_process');
  const { join } = await import('node:path');
  const { tmpdir } = await import('node:os');
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-fix-')), 'a.reel');
  writeFileSync(f, 'reel 320x180 4s\nrcet box 20,20 40x40 fil=#38bdf8\nfade bxo 0s..1s ease=otu\n');
  const out = execFileSync(process.execPath, ['bin/tinyreel.js', 'check', '--fix', f], { encoding: 'utf8' });
  assert.equal(readFileSync(f, 'utf8'), 'reel 320x180 4s\nrect box 20,20 40x40 fill=#38bdf8\nfade box 0s..1s ease=out\n');
  assert.equal(out.split('\n').filter((l) => l.includes('→')).length, 4);
  assert.match(out, /a\.reel: ok/);
});

test('row: equal boxes id-1..n with their labels inside them, one group; n= for empty boxes (phase 123)', async () => {
  const a = parse('reel 400x200 2s\nrow r 20,40 36x46 gap=4 labels=2,5,8 text=#ff0');
  const o = Object.fromEntries(a.objects.map((x) => [x.id, x]));
  assert.deepEqual(a.objects.map((x) => x.id), ['r', 'r-1', 'r-l1', 'r-2', 'r-l2', 'r-3', 'r-l3']);
  assert.deepEqual(o['r-3'].args, ['100,40', '36x46']);
  assert.equal(o['r-3'].kw.in, 'r');
  assert.deepEqual(o['r-l3'].args, ['118,68.6', '8']);
  assert.equal(o['r-l3'].kw.in, 'r-3');
  assert.equal(o['r-l3'].kw.fill, '#ff0');
  const compile = plainCompile((await import('../src/index.js')).compile);
  const r = await compile('reel 400x200 2s\nrow r 20,40 36x46 labels=2,5,8\ncolor r-2 1s #1d2b4a>#1f7a4d\nmove r-3 0s..1s to=0,40', { voice: null });
  assert.deepEqual(r.warnings, []);
  assert.equal((r.svg.match(/<text[^>]*>[258]<\/text>/g) || []).length, 3);
  assert.equal(parse('reel 9x9 1s\nrow e 0,0 9x9 n=4').objects.length, 5);
  assert.throws(() => parse('reel 9x9 1s\nrow e 0,0 9x9'), /labels=a,b,c or n=5/);
  assert.throws(() => parse('reel 9x9 1s\nrow e 0,0 9x9 n=2 labels=1,2,3'), /n=2 but 3 labels/);
  assert.throws(() => parse('reel 9x9 1s\nrect e-1 0,0 1x1\nrow e 0,0 9x9 n=1'), /duplicate id "e-1" \(row parts are e-1, e-l1\)/);
});

test('chart: bars in parts stack on one scale, each part with its own id, color and foot (phase 131)', () => {
  const a = parse('reel 400x300 2s\nchart s 0,0 400x200 bars 3/1,2/2 values=none fill=#111111,#222222');
  const get = (id) => a.objects.find((o) => o.id === id);
  assert.deepEqual(a.objects.map((o) => o.id), ['s', 's-axis', 's-1', 's-1b', 's-2', 's-2b']);
  assert.deepEqual([get('s-1').args, get('s-1b').args], [['40,68', '120x132'], ['40,24', '120x44']]); // the total 4 reaches the top pad (24); 3 + 1 at 44 px each
  assert.deepEqual([get('s-1').kw.fill, get('s-1b').kw.fill, get('s-2b').kw._origin], ['#111111', '#222222', '300,112']);
  assert.throws(() => parse('reel 1x1 1s\nchart s 0,0 9x9 bars 3/1,2'), /line 2: bar 2 has 1 parts but bar 1 has 2/);
  assert.throws(() => parse('reel 1x1 1s\nchart s 0,0 9x9 line 3/1,2/2'), /values in parts \(a\/b\) are for bars charts/);
});

test('in a part, a list of change times shifts every time (words on cue, phase 150)', () => {
  const a = parse('reel 640x360 auto\npart 3s a\ntext q 10,10 "q"\npart 5s b\ntext t 10,10 "x"\nwords t 1s,2s "a,b,c"');
  assert.deepEqual(a.motions.filter((m) => m.kind === 'words').map((m) => m.args[0]), ['4s,5s']);
});
