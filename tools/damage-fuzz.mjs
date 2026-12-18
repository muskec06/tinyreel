#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Damaged files: built SVGs cut short, with changed sound data, a track removed or doubled, broken numbers in the
// model or no player. Each copy goes through `tinyreel stats|wav|vtt`, decodeModel in Node and the page in Chromium.
// Fails on a stack trace, a hang, exit 0 with NaN or empty output, an uncaught page error or a page that does not draw.
//   node tools/damage-fuzz.mjs [--write]   (--write: bench/DAMAGE-FUZZ.md)
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { compile } from '../src/index.js';

const dir = mkdtempSync(join(tmpdir(), 'tinyreel-damage-')), BIN = resolve('bin/tinyreel.js'), ROOT = resolve('.');
const quiet = (await compile('reel 320x180 2s\nrect box 160,90 120x60 fill=#14664a\ntext t 160,95 "no sound" size=14 fill=#fff\n', { voice: null })).svg;
const SOURCES = { hello: readFileSync('docs/gallery/hello.svg', 'utf8'), jingle: readFileSync('docs/gallery/jingle.svg', 'utf8'), quiet };

let seed = 11;
const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32);
const inAudio = (s, fn) => s.replace(/<audio-code\b[\s\S]*?<\/audio-code>/, fn);
const DAMAGE = {
  'cut at 10 %': (s) => s.slice(0, Math.floor(s.length * 0.1)),
  'cut at 50 %': (s) => s.slice(0, Math.floor(s.length * 0.5)),
  'cut at 90 %': (s) => s.slice(0, Math.floor(s.length * 0.9)),
  'flipped bytes in the sound data': (s) => inAudio(s, (a) => a.replace(/bins="([^"]*)"/g, (m, b) => `bins="${[...b].map((c) => (rnd() < 0.05 ? 'x-9:,. '[Math.floor(rnd() * 7)] : c)).join('')}"`)),
  'a track deleted': (s) => inAudio(s, (a) => a.replace(/<track\b[\s\S]*?<\/track>/, '')),
  'a track doubled': (s) => inAudio(s, (a) => a.replace(/<track\b[\s\S]*?<\/track>/, (t) => t + t)),
  'negative sample rate': (s) => s.replace(/(<audio-code\b[^>]*\bsr=")\d+/, '$1-16000'),
  'hop 0': (s) => s.replace(/(<audio-code\b[^>]*\bhop=")\d+/, '$10'),
  'samples huge': (s) => s.replace(/(<audio-code\b[^>]*\bsamples=")\d+/, '$1999999999999'),
  'frames NaN': (s) => s.replace(/(<track\b[^>]*\bframes=")\d+/, '$1NaN'),
  'gain huge': (s) => s.replace(/gainDb="[^"]*"/, 'gainDb="9e9"'),
  'no player script': (s) => s.replace(/<script>[\s\S]*?<\/script>/, ''),
};

// Node: the CLI and decodeModel, each in its own process with a time limit
const run = (args) => spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 5000, maxBuffer: 1 << 26 });
const traced = (r) => /\n\s+at .+:\d+:\d+\)?/.test(r.stderr);
function cli(cmd, file) {
  const out = join(dir, 'out.wav'), r = run([BIN, cmd, file, ...(cmd === 'wav' ? ['-o', out] : [])]), msg = (r.stderr || '').trim().split('\n')[0];
  if (r.error) return { ok: false, why: `${cmd}: no answer in 5 s` };
  if (traced(r)) return { ok: false, why: `${cmd}: stack trace` };
  if (r.status !== 0) return { ok: !!msg, why: `${cmd}: ${msg || 'exit 1 with no message'}` };
  if (/NaN|undefined/.test(r.stdout)) return { ok: false, why: `${cmd}: exit 0 with NaN in the output` };
  if (cmd === 'wav') {
    const b = existsSync(out) ? readFileSync(out) : Buffer.alloc(0);
    if (b.length <= 44) return { ok: false, why: 'wav: exit 0 with an empty WAV' };
  }
  if (cmd === 'vtt' && !/^WEBVTT/.test(r.stdout)) return { ok: false, why: 'vtt: exit 0 without WEBVTT' };
  return { ok: true, why: '' };
}
const DECODE = `import { xmlToModel, decodeModel } from ${JSON.stringify(resolve('src/codeaudio.js'))};
import { readFileSync } from 'node:fs';
let m;
try { m = xmlToModel(readFileSync(process.argv[2], 'utf8')); } catch (e) { console.log('error ' + e.message); process.exit(0); }
if (!m) { console.log('none'); process.exit(0); }
try { const y = decodeModel(m); let bad = 0; for (const v of y) if (!Number.isFinite(v)) bad++; console.log(bad ? 'nonfinite ' + bad : 'ok ' + y.length); }
catch (e) { console.log(e instanceof Error && e.message ? 'error ' + e.message : 'bare throw'); }`;
writeFileSync(join(dir, 'decode.mjs'), DECODE);
function decode(file) {
  const r = run([join(dir, 'decode.mjs'), file]), o = (r.stdout || '').trim();
  if (r.error) return { ok: false, why: 'decode: no answer in 5 s' };
  if (r.status !== 0) return { ok: false, why: `decode: crashed (${(r.stderr || '').trim().split('\n').find((l) => /Error/.test(l)) || r.status})` };
  if (/^nonfinite|^bare/.test(o)) return { ok: false, why: `decode: ${o}` };
  return { ok: true, why: /^error/.test(o) ? `decode: ${o.slice(6, 80)}` : '' };
}

const cases = [];
for (const [name, svg] of Object.entries(SOURCES)) for (const [d, fn] of Object.entries(DAMAGE)) {
  const text = fn(svg);
  if (text === svg) continue; // a damage that does not apply (no sound in the file)
  const file = join(dir, `${name}-${cases.length}.svg`);
  writeFileSync(file, text);
  const checks = [cli('stats', file), cli('wav', file), cli('vtt', file), decode(file)];
  cases.push({ name, d, file, checks });
}

// the page: open each copy, play it, see that the picture is drawn and nothing is thrown
const server = createServer((req, res) => {
  const p = resolve(dir, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(dir) || !existsSync(p)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': 'image/svg+xml' }).end(readFileSync(p));
}).listen(0);
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let answer = 0; // the longest wait for the page to answer after a click (tools/check-spread.mjs reads it)
for (const c of cases) {
  const page = await browser.newPage({ viewport: { width: 800, height: 450 } }), errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 100)));
  let why = '';
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}/${c.file.split('/').pop()}`, { waitUntil: 'load' });
    const drawn = await page.evaluate(() => { const s = document.querySelector('svg'); const r = s?.getBoundingClientRect(); return !!(r && r.width && s.querySelector('rect, circle, path, text, g')); });
    if (!drawn && !/cut at 10/.test(c.d)) why = 'page: no picture';
    await page.mouse.click(400, 225).catch(() => {});
    await page.keyboard.press('Space').catch(() => {});
    await page.waitForTimeout(800);
    const t = Date.now(); await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
    answer = Math.max(answer, Date.now() - t);
    if (Date.now() - t > 2000) why = `page: froze ${((Date.now() - t) / 1000).toFixed(1)} s`;
    if (!why && (await page.evaluate(() => [...document.querySelectorAll('text')].some((x) => /^(▶|❚❚).*sound damaged/.test(x.textContent))))) c.checks.push({ ok: true, why: 'page: plays silent, "sound damaged"' });
  } catch (e) { why = `page: no answer (${e.message.split('\n')[0].slice(0, 60)})`; }
  if (errors.length) why = `page: uncaught "${errors[0]}"`;
  c.checks.push({ ok: !why, why });
  await page.close();
}
await browser.close(); server.close();
rmSync(dir, { recursive: true, force: true });

const bad = cases.filter((c) => c.checks.some((k) => !k.ok));
const rows = cases.map((c) => `| ${c.name} | ${c.d} | ${c.checks.every((k) => k.ok) ? 'pass' : '**fail**'} | ${c.checks.filter((k) => k.why).map((k) => (k.ok ? '' : '✗ ') + k.why.replace(/\|/g, '\\|').slice(0, 70)).join('; ') || '—'} |`);
for (const c of bad) console.error(`  ${c.name} / ${c.d}: ${c.checks.filter((k) => !k.ok).map((k) => k.why).join('; ')}`);
console.log(`damage fuzz: ${cases.length} damaged files × 5 checks (stats, wav, vtt, decode, page), ${bad.length} fail; longest page answer ${answer} ms`);
if (process.argv.includes('--write')) writeFileSync('bench/DAMAGE-FUZZ.md', `# Damaged files\n\nMade by \`node tools/damage-fuzz.mjs --write\`. Built SVGs (hello: voice, jingle: music, quiet: no sound) are damaged on purpose and each copy is checked five ways: \`tinyreel stats\`, \`wav\` and \`vtt\` (an error with a message, or a valid result; never a stack trace, a hang over 5 s, or exit 0 with NaN or empty output), \`decodeModel\` in Node (a clear error or finite samples) and the page in Chromium, clicked to play (the picture is drawn, no uncaught error, it answers within 2 s). A file cut at 10 % may show no picture: the cut falls inside the shapes.\n\n| File | Damage | Result | Messages (✗ = failed) |\n|---|---|---|---|\n${rows.join('\n')}\n\n${cases.length} damaged files, ${bad.length} fail.\n`);
process.exit(bad.length ? 1 : 0);
