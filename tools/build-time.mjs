#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// How long a build takes, per gallery scene, as the playground and an agent rebuild: voices reused from the gallery
// (no voice engine runs), median of 5 runs after one warm-up. Node (a build and a lint check) and Chromium (the same
// build in the page, as the playground does it).
//   node tools/build-time.mjs [--write] [--no-browser]     -> bench/BUILD-TIME.md
import { createServer } from 'node:http';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { compile, voiceCache, builtVoice } from '../src/index.js';
import { readWav } from '../src/node.js';

const RUNS = 5, DEBOUNCE = 450;
export const median = (xs) => { const s = [...xs].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const scenes = () => readdirSync('examples').filter((f) => f.endsWith('.reel')).sort().map((f) => f.slice(0, -5));
const gallery = () => readdirSync('docs/gallery').filter((f) => /^[\w.-]+\.svg$/.test(f) && !f.includes('.preview')).sort();

async function timeIt(fn) {
  await fn();
  const t = [];
  for (let i = 0; i < RUNS; i++) { const t0 = performance.now(); await fn(); t.push(performance.now() - t0); }
  return median(t);
}

/** Node: { name: { build, lint } } in ms. */
export async function nodeTimes(names = scenes()) {
  const shared = new Map(gallery().flatMap((f) => [...voiceCache(readFileSync(`docs/gallery/${f}`, 'utf8'))]));
  const out = {};
  for (const name of names) {
    const src = readFileSync(`examples/${name}.reel`, 'utf8'), kept = builtVoice(readFileSync(`docs/gallery/${name}.svg`, 'utf8')) || undefined;
    const opts = { voice: null, defaultVoice: kept, voiceFor: () => kept, reuse: shared, clip: async (p, o = {}) => readWav(`examples/${p}`, o.sr),
      image: async (p) => `data:image/${p.split('.').pop()};base64,${readFileSync(`examples/${p}`).toString('base64')}`, shot: async (p) => readFileSync(`examples/${p}`, 'utf8') };
    out[name] = { build: await timeIt(() => compile(src, opts)), lint: await timeIt(() => compile(src, { ...opts, lint: true })) };
  }
  return out;
}

/** Chromium: the same builds in a page that imports ../src (as the playground does): { name: ms }. */
async function browserTimes(names = scenes()) {
  const ROOT = resolve('.'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.reel': 'text/plain', '.wav': 'audio/wav' };
  const server = createServer((req, res) => {
    const p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!p.startsWith(ROOT) || !existsSync(p) || statSync(p).isDirectory()) { res.writeHead(p.endsWith('/') ? 200 : 404, { 'content-type': 'text/html' }).end('<!doctype html>'); return; }
    res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(readFileSync(p));
  }).listen(0);
  const { chromium } = await import('playwright-core');
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    return await page.evaluate(async ({ names, files, runs }) => {
      const { compile, voiceCache, builtVoice, SR } = await import('/src/index.js');
      const text = async (u) => (await fetch(u)).text();
      const shared = new Map((await Promise.all(files.map((f) => text(`/docs/gallery/${f}`)))).flatMap((s) => [...voiceCache(s)]));
      const out = {};
      for (const name of names) {
        const src = await text(`/examples/${name}.reel`), kept = builtVoice(await text(`/docs/gallery/${name}.svg`)) || undefined;
        // clips: silence of a second (decoding a WAV in the page is not what is timed here)
        const opts = { voice: null, defaultVoice: kept, voiceFor: () => kept, reuse: shared, clip: async () => new Float32Array(SR), image: async () => 'data:,', shot: (p) => text(`/examples/${p}`) };
        await compile(src, opts);
        const t = [];
        for (let i = 0; i < runs; i++) { const t0 = performance.now(); await compile(src, opts); t.push(performance.now() - t0); }
        t.sort((a, b) => a - b); out[name] = t[t.length >> 1];
      }
      return out;
    }, { names, files: gallery(), runs: RUNS });
  } finally { await browser.close(); server.close(); }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const names = scenes(), node = await nodeTimes(names), web = process.argv.includes('--no-browser') ? null : await browserTimes(names);
  const f = (x) => (x === undefined ? '–' : `${x < 10 ? x.toFixed(1) : Math.round(x)}`);
  const slow = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const nb = Object.fromEntries(names.map((n) => [n, node[n].build])), [sn, st] = slow(nb), [wn, wt] = web ? slow(web) : ['', 0];
  const md = `# Build time

Generated by \`node tools/build-time.mjs --write\`. Each gallery scene built as the playground and an agent rebuild it: its voices reused from the gallery (no voice engine runs), median of ${RUNS} runs after one warm-up, in milliseconds. Node ${process.version} on this machine; Chromium runs the same build in a page that imports src/ (clips there are a second of silence). The playground rebuilds ${DEBOUNCE} ms after the last keystroke.

Slowest build: **${sn} ${f(st)} ms in Node**${web ? `, **${wn} ${f(wt)} ms in Chromium**` : ''}. A lint check (\`lint: true\`: warnings and timing, no sound encoding) takes at most ${f(Math.max(...names.map((n) => node[n].lint)))} ms.

| scene | build, Node | lint, Node | build, Chromium |
|---|---:|---:|---:|
${names.map((n) => `| ${n} | ${f(node[n].build)} | ${f(node[n].lint)} | ${f(web?.[n])} |`).join('\n')}
`;
  if (process.argv.includes('--write')) writeFileSync('bench/BUILD-TIME.md', md);
  console.log(md);
}
