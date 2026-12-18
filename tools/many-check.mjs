#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Many videos on one page: three gallery SVGs pasted inline into one HTML page, then the same files as <img>,
// <object> and <iframe>. Inline SVGs share the page's CSS and ids, so names one file defines can drive another.
// Checks in Chromium: each inline video plays alone, its own durations and names hold, sound comes from the clicked
// one, no id or keyframe name is defined twice, each is named by its own title. Fails when a check fails.
//   node tools/many-check.mjs [--write]   (--write: bench/MANY.md)
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('.'), NAMES = ['hello', 'countdown', 'passwords'];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
mkdirSync('out', { recursive: true });
const inline = NAMES.map((n) => readFileSync(`docs/gallery/${n}.svg`, 'utf8'));
const html = `<!doctype html><meta charset="utf-8"><title>many</title><style>body{margin:0;background:#222} .v{width:480px;display:inline-block;vertical-align:top} .v svg{width:100%;height:auto;display:block}</style>
${inline.map((s, i) => `<div class="v" id="v${i}">${s}</div>`).join('\n')}
<div><img id="img" src="../docs/gallery/hello.svg" width="320"><object id="obj" data="../docs/gallery/countdown.svg" type="image/svg+xml" width="320" height="180"></object><iframe id="ifr" src="../docs/gallery/passwords.svg" width="320" height="180"></iframe></div>`;
writeFileSync('out/many.html', html);
const server = createServer((req, res) => {
  const p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!p.startsWith(ROOT) || !existsSync(p) || statSync(p).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
}).listen(0);
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const rows = [], check = (what, ok, detail) => rows.push({ what, ok, detail });
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 900 } }), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    window.__starts = []; window.__workers = 0;
    const W = window.Worker;
    window.Worker = class extends W { constructor(...a) { super(...a); window.__workers++; } };
    const s = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) { window.__starts.push(window.__who); return s.apply(this, a); };
    addEventListener('pointerdown', (e) => { window.__who = e.target.closest('.v')?.id; }, true);
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/out/many.html`);
  await page.waitForFunction(() => [...document.querySelectorAll('.v svg')].every((s) => s.tinyreel), null, { timeout: 30000 });
  await page.waitForTimeout(300);
  // before anyone touches them, only videos with a long sound do work: on screen and idle, the player warms up by
  // decoding a long sound's first second in a worker (D-108); a short sound is decoded on play, in one go
  await page.waitForTimeout(1500);
  const [idle, long] = await page.evaluate(() => [window.__workers, [...document.querySelectorAll('.v svg audio-code')].filter((a) => +a.getAttribute('samples') > 15 * +a.getAttribute('sr')).length]);
  check('only a video with a long sound starts work before it is touched', idle <= long, `${idle} workers after load, ${long} long sound(s)`);

  // names defined twice across the page
  const dup = await page.evaluate(() => {
    const ids = {}, kf = {};
    document.querySelectorAll('.v svg').forEach((s, i) => {
      for (const e of s.querySelectorAll('[id]')) (ids[e.id] ??= new Set()).add(i);
      for (const m of (s.querySelector('style')?.textContent || '').matchAll(/@keyframes ([\w-]+)/g)) (kf[m[1]] ??= new Set()).add(i);
    });
    const two = (o) => Object.entries(o).filter(([, v]) => v.size > 1).map(([k]) => k);
    return { ids: two(ids), kf: two(kf) };
  });
  check('no keyframe name defined by two videos', !dup.kf.length, dup.kf.length ? `${dup.kf.length} shared, e.g. ${dup.kf.slice(0, 4).join(', ')}` : 'each video has its own');
  const refIds = await page.evaluate(() => [...document.querySelectorAll('.v svg')].flatMap((s) => [...s.innerHTML.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"|aria-labelledby="([^"]+)"/g)].flatMap((m) => (m[1] || m[2] || m[3]).split(' '))));
  const badRef = dup.ids.filter((x) => refIds.includes(x));
  check('no referenced id (clip, mask, title) defined twice', !badRef.length, badRef.length ? `${badRef.length} shared, e.g. ${badRef.slice(0, 4).join(', ')}` : `${dup.ids.length} plain shape ids repeat across videos (not referenced)`);

  // each is named by its own title
  const names = await page.evaluate(() => [...document.querySelectorAll('.v svg')].map((s) => { const l = s.getAttribute('aria-labelledby'); const t = l ? document.getElementById(l.split(' ')[0])?.textContent : s.getAttribute('aria-label'); return [t, s.querySelector('title')?.textContent]; }));
  const wrong = names.filter(([a, b]) => a !== b);
  check('each video is named by its own title', !wrong.length, wrong.length ? wrong.map(([a, b]) => `"${b}" is named "${a}"`).join('; ') : names.map(([, b]) => `"${b}"`).join(', '));

  // each keeps its own duration (the page's CSS is shared: the last .a rule would win)
  const dur = await page.evaluate(() => [...document.querySelectorAll('.v svg')].map((s) => [parseFloat(s.getAttribute('data-duration')), parseFloat(getComputedStyle(s.querySelector('.a')).animationDuration)]));
  const off = dur.filter(([a, b]) => Math.abs(a - b) > 0.01);
  check('each video keeps its own animation duration', !off.length, dur.map(([a, b]) => `${a} s → ${b} s`).join(', '));

  // click the middle one: only its shapes move, only it sounds
  const shot = (i) => page.locator(`#v${i} svg`).screenshot();
  // the pointer goes to the middle video first (passing over another shows its controls for a moment)
  const box = await page.locator('#v1 svg').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 3);
  await page.waitForTimeout(2500);
  const before = await Promise.all([0, 2].map(shot));
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
  await page.waitForTimeout(1500);
  const after = await Promise.all([0, 2].map(shot));
  const moved = [0, 2].filter((_, k) => !before[k].equals(after[k]));
  const played = await page.evaluate(() => [...document.querySelectorAll('.v svg')].map((s) => /❚❚/.test(s.querySelector('[data-ui] text').textContent)));
  check('a click plays that video alone', played[1] && !played[0] && !played[2] && !moved.length, `playing: ${played.map((p, i) => `v${i} ${p ? 'yes' : 'no'}`).join(', ')}${moved.length ? `; v${moved.join(', v')} moved too` : '; the others did not move'}`);
  const starts = await page.evaluate(() => window.__starts);
  check('sound comes from the clicked video', starts.length > 0 && starts.every((w) => w === 'v1'), `${starts.length} sound start(s) from ${[...new Set(starts)].join(', ') || 'none'}`);
  await page.keyboard.press('Space'); await page.waitForTimeout(200);
  const paused = await page.evaluate(() => /▶/.test(document.querySelector('#v1 [data-ui] text').textContent));
  check('Space pauses the clicked video', paused, paused ? 'paused' : 'still playing');
  const handles = await page.evaluate(() => [...document.querySelectorAll('.v svg')].every((s) => s.tinyreel && typeof s.tinyreel.play === 'function'));
  check('each inline video has its own handle (svg.tinyreel)', handles, 'window.tinyreel is the last one set up');

  // <object> and <iframe> play like files opened alone; <img> runs no script
  for (const id of ['obj', 'ifr']) {
    const frame = page.frames().find((f) => f.url().includes(id === 'obj' ? 'countdown' : 'passwords'));
    if (!frame) { check(`<${id === 'obj' ? 'object' : 'iframe'}> plays on click`, false, 'no frame'); continue; }
    const ok = await frame.waitForFunction(() => window.tinyreel, null, { timeout: 10000 }).then(() => true, () => false);
    if (ok) { const b = await page.locator(`#${id}`).boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 3); await page.waitForTimeout(500); }
    const on = ok && (await frame.evaluate(() => /❚❚/.test(document.querySelector('[data-ui] text').textContent)));
    check(`<${id === 'obj' ? 'object' : 'iframe'}> plays on click`, on, on ? 'its own player' : 'no player');
  }
  const img = await page.evaluate(() => { const i = document.getElementById('img'); return i.complete && i.naturalWidth > 0; });
  check('<img> shows the picture (no script: no player, no sound)', img, img ? 'drawn; motion follows the file\'s CSS alone' : 'not drawn');
  check('no uncaught error', !errors.length, errors[0] || '');
} finally { await browser.close(); server.close(); }

const bad = rows.filter((r) => !r.ok);
for (const r of bad) console.error(`  ${r.what}: ${r.detail}`);
console.log(`many videos: ${rows.length} checks, ${bad.length} fail`);
if (process.argv.includes('--write')) writeFileSync('bench/MANY.md', `# Many videos on one page

Made by \`node tools/many-check.mjs --write\` in Chromium: one HTML page with ${NAMES.join(', ')} pasted inline, then hello as \`<img>\`, countdown as \`<object>\` and passwords as \`<iframe>\`. Inline SVGs share the page's CSS and ids, so a name one file defines can drive another.

| Check | Result | Detail |
|---|---|---|
${rows.map((r) => `| ${r.what} | ${r.ok ? 'pass' : '**fail**'} | ${String(r.detail).replace(/\|/g, '\\|')} |`).join('\n')}

${rows.length} checks, ${bad.length} fail.

History. Before phase 103 every file used the same names: the three inline videos shared 21 keyframe names (\`k0\`, \`k1\`, … and \`u0\`, …), so the last file's motion drove shapes in the others; the last \`.a{animation-duration:36s}\` rule set every video's clock to 36 s; and all three titles had the id \`tinyreel.title\`, so two videos were announced with the first one's name. Since D-093 the compiler prefixes those names with a hash of the video (\`r\` + 5 characters), and the \`.a\`/\`.w\` rules are scoped to the root's id. Shape ids nothing refers to are left as written (they repeat across videos but drive nothing).
`);
process.exit(bad.length ? 1 : 0);
