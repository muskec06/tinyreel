// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { compile } from '../src/index.js';

const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const ffmpeg = (() => { try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } })();

test('the player works from the keyboard: Space plays and pauses, arrows seek 2 s', { skip: !chrome && 'no Chrome' }, async () => {
  const { chromium } = await import('playwright-core');
  const { svg } = await compile('reel 320x180 10s poster=5\nrect r 0,0 40x40\nmove r 0s..10s to=200,0', { voice: null });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'k.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const pg = await browser.newPage();
    await pg.goto(pathToFileURL(f).href);
    await pg.waitForFunction(() => window.tinyreel);
    const root = await pg.evaluate(() => [document.documentElement.getAttribute('tabindex'), document.documentElement.getAttribute('aria-roledescription')]);
    assert.deepEqual(root, ['0', 'video']);
    const clock = () => pg.evaluate(() => parseFloat(/([\d.]+) \//.exec(document.querySelector('[data-ui] text').textContent)[1]));
    await pg.focus('svg');
    assert.equal(await clock(), 5);
    await pg.keyboard.press('ArrowRight');
    assert.equal(await clock(), 7);
    await pg.keyboard.press('ArrowLeft');
    await pg.keyboard.press('ArrowLeft');
    assert.equal(await clock(), 3);
    await pg.keyboard.press('Space');
    await pg.waitForTimeout(600);
    await pg.keyboard.press('Space');
    const t = await clock();
    assert.ok(t > 3.2 && t < 5, `played from 3 s for about 0.6 s, at ${t}`);
    await pg.keyboard.press('Enter');
    await pg.waitForTimeout(300);
    assert.ok((await clock()) > t, 'Enter plays too');
  } finally { await browser.close(); }
});

test('a scene in parts: a tick per part on the bar, PageUp and PageDown jump between parts; chapters as WebVTT', { skip: !chrome && 'no Chrome' }, async () => {
  const { chromium } = await import('playwright-core');
  const { toChapters } = await import('../src/index.js');
  const { svg } = await compile('reel 320x180 auto poster=1\npart 4s intro\nrect r 0,0 40x40\npart 3s middle\nrect q 0,0 40x40\npart 3s end\nrect z 0,0 40x40', { voice: null });
  assert.match(svg, / data-parts="0 intro\|4 middle\|7 end"/);
  assert.equal(toChapters(svg), 'WEBVTT\n\n1\n00:00:00.000 --> 00:00:04.000\nintro\n\n2\n00:00:04.000 --> 00:00:07.000\nmiddle\n\n3\n00:00:07.000 --> 00:00:10.000\nend\n');
  const plain = await compile('reel 320x180 4s\nrect r 0,0 40x40', { voice: null });
  assert.ok(!/<svg\b[^>]* data-parts=/.test(plain.svg) && toChapters(plain.svg) === null, 'no parts, no attribute');
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'p.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const pg = await browser.newPage();
    await pg.goto(pathToFileURL(f).href);
    await pg.waitForFunction(() => window.tinyreel);
    const clock = () => pg.evaluate(() => parseFloat(/([\d.]+) \//.exec(document.querySelector('[data-ui] text').textContent)[1]));
    assert.equal(await pg.evaluate(() => document.querySelectorAll('[data-ui] > rect[height="7"]').length), 2, 'ticks at 4 s and 7 s');
    assert.match(await pg.evaluate(() => document.documentElement.getAttribute('aria-keyshortcuts')), /PageUp PageDown/);
    await pg.focus('svg');
    await pg.keyboard.press('PageDown');
    assert.equal(await clock(), 4);
    await pg.keyboard.press('PageDown');
    assert.equal(await clock(), 7);
    await pg.keyboard.press('ArrowRight');
    await pg.keyboard.press('PageUp');
    assert.equal(await clock(), 7, 'to the start of this part');
    await pg.keyboard.press('PageUp');
    assert.equal(await clock(), 4, 'within 1 s of its start: the part before');
  } finally { await browser.close(); }
});

test('render --no-subs leaves the drawn subtitles out and still writes the .vtt', { skip: (!chrome && 'no Chrome') || (!ffmpeg && 'no ffmpeg'), timeout: 120000 }, async () => {
  const { execFileSync } = await import('node:child_process');
  const { readFileSync } = await import('node:fs');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-'));
  const base = 'reel 320x180 4s poster=2\nrect r 20,20 60x60 fill=#38bdf8';
  const run = (svg, name, ...flags) => {
    writeFileSync(join(dir, `${name}.svg`), svg);
    execFileSync(process.execPath, ['tools/render.mjs', join(dir, `${name}.svg`), '-o', join(dir, `${name}.png`), '--still', '2', '--scale', '1', ...flags], { env: { ...process.env, CHROME_PATH: chrome } });
    return readFileSync(join(dir, `${name}.png`));
  };
  const said = (await compile(`${base}\nsay 0.5s "A short line for the subtitle."`, { voice: null })).svg;
  const plain = (await compile(base, { voice: null })).svg;
  assert.notDeepEqual(run(said, 'with'), run(plain, 'plain'), 'the subtitle is drawn by default');
  assert.deepEqual(run(said, 'clean', '--no-subs'), run(plain, 'plain2'), 'with --no-subs the frame is the scene without its subtitle');
  execFileSync(process.execPath, ['tools/render.mjs', join(dir, 'with.svg'), '-o', join(dir, 'v.mp4'), '--fps', '5', '--scale', '1', '--no-subs'], { env: { ...process.env, CHROME_PATH: chrome } });
  assert.match(readFileSync(join(dir, 'v.vtt'), 'utf8'), /A short line for the subtitle\./);
});

test('the player seeks by dragging along its bottom strip, and a click elsewhere still plays', { skip: !chrome && 'no Chrome' }, async () => {
  const { chromium } = await import('playwright-core');
  const { svg } = await compile('reel 320x180 10s poster=5\nrect r 0,0 40x40\nmove r 0s..10s to=200,0', { voice: null });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'd.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const pg = await browser.newPage({ viewport: { width: 640, height: 360 } });
    await pg.goto(pathToFileURL(f).href);
    await pg.waitForFunction(() => window.tinyreel);
    const label = () => pg.evaluate(() => document.querySelector('[data-ui] text').textContent);
    const clock = async () => parseFloat(/([\d.]+) \//.exec(await label())[1]);
    const y = 180 - 6; // the SVG is shown at its own size, 320x180
    await pg.mouse.move(32, y); await pg.mouse.down(); await pg.mouse.move(160, y, { steps: 5 }); await pg.mouse.up();
    assert.ok(Math.abs((await clock()) - 5) < 0.1, `dragged to the middle: ${await label()}`);
    await pg.mouse.move(32, y); await pg.mouse.down(); await pg.mouse.move(96, y, { steps: 3 }); await pg.mouse.up();
    assert.ok(Math.abs((await clock()) - 3) < 0.1, `dragged to 3/10: ${await label()}`);
    assert.ok((await label()).startsWith('▶'), 'a drag does not start playback');
    await pg.mouse.move(240, y); await pg.mouse.down(); await pg.mouse.up();
    assert.ok(Math.abs((await clock()) - 7.5) < 0.1, `clicked at 3/4: ${await label()}`);
    await pg.mouse.click(160, 60);
    await pg.waitForTimeout(300);
    assert.ok((await label()).includes('❚❚'), 'a click on the picture plays');
  } finally { await browser.close(); }
});

test('the seek bar grows over a faint track while the pointer is over its strip', { skip: !chrome && 'no Chrome' }, async () => {
  const { chromium } = await import('playwright-core');
  const { svg } = await compile('reel 320x180 10s poster=5\nrect r 0,0 40x40', { voice: null });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'g.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const pg = await browser.newPage({ viewport: { width: 640, height: 360 } });
    await pg.goto(pathToFileURL(f).href);
    await pg.waitForFunction(() => window.tinyreel);
    const bars = () => pg.evaluate(() => [...document.querySelectorAll('[data-ui] rect')].slice(0, 2).map((r) => [+r.getAttribute('height'), r.getAttribute('fill-opacity')]));
    assert.deepEqual(await bars(), [[3, '0'], [3, '0.55']]);
    await pg.mouse.move(160, 175);
    const [track, bar] = await bars();
    assert.ok(bar[0] >= 7 && track[1] === '0.2', JSON.stringify([track, bar]));
    await pg.mouse.move(160, 60);
    assert.deepEqual(await bars(), [[3, '0'], [3, '0.55']]);
  } finally { await browser.close(); }
});

test('the player worker reads <audio-code> text into the same samples as the DOM path', async () => {
  const { readFileSync } = await import('node:fs');
  const { xmlToModel, decodeModel, domToModel } = await import('../src/codeaudio.js');
  const src = readFileSync('src/runtime.js', 'utf8');
  // the two stand-ins the worker is built from, as written in the player
  const P = (0, eval)(eval(/const PS = ('.*?');\n/.exec(src)[1]));
  const E = (0, eval)(`(() => { const E = ${eval(/const ES = ('.*?');\n/.exec(src)[1])}; return E; })()`);
  for (const name of ['hello', 'jingle', 'passwords']) {
    const svg = readFileSync(`docs/gallery/${name}.svg`, 'utf8'), ac = /<audio-code\b[\s\S]*?<\/audio-code>/.exec(svg)[0];
    const a = decodeModel(xmlToModel(svg)), b = decodeModel(domToModel(E(P(ac))));
    assert.equal(Buffer.compare(Buffer.from(a.buffer), Buffer.from(b.buffer)), 0, name);
  }
});

test('the part decoded first (tracks that sound in 15 s from the play position) equals the whole mix there', async () => {
  const { xmlToModel, decodeModel } = await import('../src/codeaudio.js');
  const { longScene } = await import('../tools/long-check.mjs');
  const svg = (await compile(longScene(1), { voice: null })).svg, ac = /<audio-code\b[\s\S]*?<\/audio-code>/.exec(svg)[0];
  const num = (tag, q) => parseFloat((new RegExp(`\\s${q}="([^"]*)"`).exec(tag) || [])[1]) || 0;
  const head = ac.slice(0, ac.indexOf('>') + 1), sr = num(head, 'sr'), hop = num(head, 'hop'), n = num(head, 'samples');
  const whole = decodeModel(xmlToModel(svg)), tracks = ac.match(/<track\b[\s\S]*?<\/track>/g);
  for (const from of [0, 20.3, 50]) {
    // the same choice the player makes from the track attributes
    const on = tracks.filter((x) => { const tag = x.slice(0, x.indexOf('>')); return num(tag, 'at') < from + 15 && num(tag, 'at') + (num(tag, 'frames') * hop) / sr >= from; });
    const ids = on.map((x) => (/ same="([^"]*)"/.exec(x) || [])[1]).filter(Boolean);
    const use = tracks.filter((x) => on.includes(x) || ids.includes(/ id="([^"]*)"/.exec(x)[1]));
    assert.ok(on.some((x) => / same="/.test(x)), 'the part has tracks that share data');
    assert.ok(use.length < tracks.length);
    const f = Math.floor(from * sr), u = Math.min(n, Math.ceil((from + 15) * sr));
    const part = decodeModel(xmlToModel(`<audio-code sr="${sr}" hop="${hop}" samples="${n}">${use.join('')}</audio-code>`)).slice(f, u);
    assert.equal(Buffer.compare(Buffer.from(part.buffer), Buffer.from(whole.slice(f, u).buffer)), 0, `from ${from} s`);
  }
});

test('a file still loading plays: parts from the tracks already in, one after another, then the whole mix at the same place', { skip: !chrome && 'no Chrome', timeout: 120000 }, async () => {
  const { createServer } = await import('node:http');
  const { longScene } = await import('../tools/long-check.mjs');
  const svg = Buffer.from((await compile(longScene(3, { vary: true }), { voice: null, wholeLines: true })).svg); // no repeats: 2.6 MB
  // a local server that sends the file in 140 pieces, one every 70 ms (about 10 s)
  const server = createServer(async (req, res) => {
    if (req.url !== '/x.svg') { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': 'image/svg+xml' });
    const k = Math.ceil(svg.length / 140);
    for (let i = 0; i < svg.length; i += k) { res.write(svg.subarray(i, i + k)); await new Promise((ok) => setTimeout(ok, 70)); }
    res.end();
  }).listen(0);
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
    await page.addInitScript(() => {
      window.__s = [];
      const go = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (when = 0, off = 0) { window.__s.push({ at: performance.now(), when, off, loading: document.readyState === 'loading' }); return go.call(this, when, off); };
      addEventListener('load', () => { window.__load = performance.now(); });
    });
    const go = page.goto(`http://127.0.0.1:${server.address().port}/x.svg`);
    await page.waitForFunction(() => window.tinyreel, null, { timeout: 30000 });
    await page.mouse.click(320, 150);
    await page.waitForFunction(() => window.__s.length, null, { timeout: 30000 });
    await go;
    await page.waitForFunction(() => window.__load && window.__s.some((x) => x.off > 1), null, { timeout: 30000 });
    const s = await page.evaluate(() => window.__s);
    assert.ok(s[0].loading, 'the first sound starts while the file loads');
    assert.ok(s.filter((x) => x.loading).length >= 2, 'the next part is lined up while it loads');
    const label = await page.evaluate(() => document.querySelector('[data-ui] text').textContent);
    assert.match(label, /❚❚/);
  } finally { await browser.close(); server.close(); }
});

test('a seek while the whole mix decodes plays its own part at once, not after the whole decode (phase 115)', { skip: !chrome && 'no Chrome', timeout: 120000 }, async () => {
  const { longScene } = await import('../tools/long-check.mjs');
  const { chromium } = await import('playwright-core');
  const { svg } = await compile(longScene(10, { vary: true }), { voice: null, wholeLines: true }); // 8.9 MB: the whole decode takes seconds
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'seek.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
    await page.addInitScript(() => {
      window.__s = []; window.__workers = 0;
      const W = window.Worker;
      window.Worker = class extends W { constructor(...a) { super(...a); window.__workers++; } };
      const go = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (when = 0, off = 0) {
        const l = document.querySelector('[data-ui] text');
        window.__s.push({ at: performance.now(), off, shown: parseFloat((/([\d.]+) \//.exec(l ? l.textContent : '') || [])[1]) });
        return go.call(this, when, off);
      };
    });
    await page.goto(pathToFileURL(f).href);
    await page.mouse.click(320, 150);
    await page.waitForFunction(() => window.__s.length, null, { timeout: 30000 });
    const t0 = await page.evaluate(() => { const t = performance.now(); document.documentElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true })); return t; });
    await page.waitForFunction(() => window.__s.some((x) => x.shown >= 29.95), null, { timeout: 30000 });
    const s = await page.evaluate(() => window.__s), mine = s.findIndex((x) => x.shown >= 29.95);
    assert.ok(s[mine].off < 1, `the seek plays a part (offset ${s[mine].off.toFixed(2)} s into its buffer), not the whole mix`);
    assert.ok(!s.slice(0, mine).some((x) => x.off > 1), 'before the hand-over to the whole mix');
    assert.ok(s[mine].at - t0 < 1500, `sound ${Math.round(s[mine].at - t0)} ms after the press`);
    assert.equal(await page.evaluate(() => window.__workers), 2, 'one worker for parts, one for the whole mix');
  } finally { await browser.close(); }
});

test('parts are asked for at most about a minute ahead, and after the hand-over a seek plays from the whole mix (phase 116)', { skip: !chrome && 'no Chrome', timeout: 120000 }, async () => {
  const { longScene } = await import('../tools/long-check.mjs');
  const { chromium } = await import('playwright-core');
  const { svg } = await compile(longScene(10, { vary: true }), { voice: null, wholeLines: true });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'mem.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
    await page.addInitScript(() => {
      window.__s = []; window.__parts = [];
      const post = Worker.prototype.postMessage;
      Worker.prototype.postMessage = function (m, ...r) { if (m && m.p) window.__parts.push(m.f); return post.call(this, m, ...r); };
      const go = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (when = 0, off = 0) { window.__s.push({ at: performance.now(), off }); return go.call(this, when, off); };
    });
    await page.goto(pathToFileURL(f).href);
    await page.mouse.click(320, 150);
    await page.waitForFunction(() => window.__s.some((x) => x.off > 1), null, { timeout: 60000 });
    const sr = +/<audio-code sr="(\d+)"/.exec(svg)[1], parts = await page.evaluate(() => window.__parts);
    assert.ok(parts.length >= 2, `${parts.length} parts asked`);
    assert.ok(Math.max(...parts) / sr <= 80, `the furthest part asked starts at ${(Math.max(...parts) / sr).toFixed(0)} s`);
    const n = await page.evaluate(() => window.__s.length), t0 = await page.evaluate(() => { const t = performance.now(); document.documentElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true })); return t; });
    await page.waitForTimeout(400);
    const after = await page.evaluate((k) => window.__s.slice(k), n);
    assert.ok(after.length && after[0].at - t0 < 300 && after[0].off > 29, `after the hand-over a seek plays from the whole mix at once: ${JSON.stringify(after[0])}`);
    assert.equal((await page.evaluate(() => window.__parts)).length, parts.length, 'and asks for no part');
  } finally { await browser.close(); }
});

test('an idle page on screen warms its worker before any input: the first 1 s part at 0 (phase 120)', { skip: !chrome && 'no Chrome', timeout: 60000 }, async () => {
  const { longScene } = await import('../tools/long-check.mjs');
  const { chromium } = await import('playwright-core');
  const { svg } = await compile(longScene(1), { voice: null });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'idle.svg');
  writeFileSync(f, svg);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.addInitScript(() => {
      window.__parts = [];
      const post = Worker.prototype.postMessage;
      Worker.prototype.postMessage = function (m, ...r) { if (m && m.p) window.__parts.push([m.f, m.u]); return post.call(this, m, ...r); };
    });
    await page.goto(pathToFileURL(f).href);
    await page.waitForFunction(() => window.__parts.length, null, { timeout: 10000 });
    const sr = +/<audio-code sr="(\d+)"/.exec(svg)[1];
    assert.deepEqual(await page.evaluate(() => window.__parts), [[0, sr]]);
  } finally { await browser.close(); }
});

test('a play from a time just below a part\'s first sample starts (no negative offset; phase 119)', { skip: !chrome && 'no Chrome', timeout: 60000 }, async () => {
  const { longScene } = await import('../tools/long-check.mjs');
  const { chromium } = await import('playwright-core');
  const { svg } = await compile(longScene(1), { voice: null });
  const f = join(mkdtempSync(join(tmpdir(), 'tinyreel-')), 'off.svg');
  writeFileSync(f, svg);
  const at = 5.944761904761904; // Math.floor(at * 22050) / 22050 is 8.9e-16 above at (a part asked from here starts there)
  assert.ok(Math.floor(at * 22050) / 22050 > at);
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage();
    await page.addInitScript(() => {
      window.__on = new Set();
      const go = AudioBufferSourceNode.prototype.start, end = AudioBufferSourceNode.prototype.stop;
      AudioBufferSourceNode.prototype.start = function (...a) { window.__on.add(this); return go.apply(this, a); };
      AudioBufferSourceNode.prototype.stop = function (...a) { window.__on.delete(this); return end.apply(this, a); };
    });
    await page.goto(pathToFileURL(f).href);
    await page.waitForFunction(() => window.tinyreel);
    await page.evaluate((x) => { window.tinyreel.seek(x); return window.tinyreel.play(); }, at);
    await page.waitForTimeout(500);
    assert.match(await page.evaluate(() => document.querySelector('[data-ui] text').textContent), /❚❚/);
    // and a pause stops every source it started (the first one too)
    assert.equal(await page.evaluate(() => { window.tinyreel.pause(); return window.__on.size; }), 0);
  } finally { await browser.close(); }
});

test('repeated tracks are written once (same="id") and decode as if written out, in Node and through the player\'s reader', async () => {
  const { readFileSync } = await import('node:fs');
  const { xmlToModel, decodeModel, domToModel } = await import('../src/codeaudio.js');
  const { longScene } = await import('../tools/long-check.mjs');
  const src = readFileSync('src/runtime.js', 'utf8');
  const P = (0, eval)(eval(/const PS = ('.*?');\n/.exec(src)[1]));
  const E = (0, eval)(`(() => { const E = ${eval(/const ES = ('.*?');\n/.exec(src)[1])}; return E; })()`);
  const svg = (await compile(longScene(1), { voice: null })).svg, ac = /<audio-code\b[\s\S]*?<\/audio-code>/.exec(svg)[0];
  const refs = ac.match(/<track\b[^>]* same="[^"]*"><\/track>/g);
  assert.ok(refs.length >= 10, `${refs.length} references`);
  // written out: each reference gets the data of the track it names
  const body = (id) => new RegExp(`<track\\b[^>]* id="${id}"[^>]*>([\\s\\S]*?)</track>`).exec(ac)[1];
  const out = ac.replace(/(<track\b[^>]*?) same="([^"]*)"><\/track>/g, (m, head, id) => `${head}>${body(id)}</track>`);
  const a = decodeModel(xmlToModel(ac)), b = decodeModel(xmlToModel(out)), c = decodeModel(domToModel(E(P(ac))));
  assert.ok(out.length > ac.length * 1.5);
  assert.equal(Buffer.compare(Buffer.from(a.buffer), Buffer.from(b.buffer)), 0, 'xmlToModel');
  assert.equal(Buffer.compare(Buffer.from(c.buffer), Buffer.from(b.buffer)), 0, 'domToModel');
  // a reference to no earlier track is damaged data: that track is silent, the rest plays
  const bad = ac.replace(refs[0], refs[0].replace(/ same="[^"]*"/, ' same="nope"')), gone = ac.replace(refs[0], '');
  const d = decodeModel(xmlToModel(bad)), e = decodeModel(xmlToModel(gone)), f = decodeModel(domToModel(E(P(bad))));
  assert.equal(Buffer.compare(Buffer.from(d.buffer), Buffer.from(e.buffer)), 0);
  assert.equal(Buffer.compare(Buffer.from(f.buffer), Buffer.from(e.buffer)), 0);
});

test('a draw on a round-capped path shows nothing before its span: no dot at either end (phase 127)', { skip: !chrome && 'no Chrome', timeout: 60000 }, async () => {
  const { chromium } = await import('playwright-core');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-'));
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 400, height: 200 }, deviceScaleFactor: 2 });
    const lit = async (poster) => {
      const { svg } = await compile(`reel 400x200 3s bg=#000 poster=${poster}\npath a "M50 50 C80 50 80 80 110 80 L150 80" stroke=#fff width=8 fill=none cap=round\ndraw a 1s..2s`, { voice: null });
      const f = join(dir, `d${poster}.svg`);
      writeFileSync(f, svg);
      await page.goto(pathToFileURL(f).href);
      await page.waitForFunction(() => window.tinyreel);
      const png = (await page.screenshot({ clip: { x: 0, y: 0, width: 200, height: 100 } })).toString('base64');
      return page.evaluate(async (b) => {
        const im = new Image(); im.src = `data:image/png;base64,${b}`; await im.decode();
        const c = new OffscreenCanvas(im.width, im.height);
        const x = c.getContext('2d'); x.drawImage(im, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height).data;
        let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 128) n++;
        return n;
      }, png);
    };
    assert.equal(await lit(0.5), 0); // the cap dot of the old dash array: about 200 bright pixels at scale 2
    assert.ok(await lit(2.5) > 500);
  } finally { await browser.close(); }
});
