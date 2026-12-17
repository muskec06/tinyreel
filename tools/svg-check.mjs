#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Every scene we keep (examples/, saved eval answers) must compile to an SVG a browser can open. A tag with the same
// attribute twice makes the whole file fail to parse (no picture, no player) while compile() reports no warning:
// `draw` on a `dash=` path did that to 18 saved answers until phase-17/02.
// The committed gallery must also stay readable without eyes: role="img" and a title on every SVG, a description on
// every one with a voice, and on every silent preview loop the reduced-motion rule (phase 39).
//   node tools/svg-check.mjs [--check]     (--check: exit 1 on any such tag or gallery file)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from '../src/index.js';
import { extractReel } from './eval.mjs';

const stubs = { voice: null, lint: true, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' };

/** What a gallery SVG lacks for screen readers and reduced motion: a list of short reasons, empty when it is fine. */
export function a11yMissing(svg, preview = false) {
  const head = svg.slice(0, svg.indexOf('<style>') > 0 ? svg.indexOf('<style>') : 2000), miss = [];
  if (!/^<svg [^>]*role="img"/.test(svg)) miss.push('role="img"');
  if (!/<title id="tinyreel\.title">[^<]+<\/title>/.test(head)) miss.push('a title');
  if (/<track [^>]*kind="voice"/.test(svg) && !/<desc id="tinyreel\.desc">[^<]+<\/desc>/.test(head)) miss.push('a description (it has a voice)');
  if (preview && !/prefers-reduced-motion:reduce/.test(svg)) miss.push('the reduced-motion rule');
  return miss;
}

/** The first tag in an SVG that repeats an attribute, as [attribute, tag], or null. Player and styles are skipped. */
/** Voice lines of a compiled SVG that carry no sound (frames="0"): their text, empty when every voice speaks. */
export function silentVoices(svg) {
  return [...svg.matchAll(/<track [^>]*>/g)].map((m) => m[0]).filter((t) => /\bkind="voice"/.test(t) && /\bframes="0"/.test(t)).map((t) => (/\btext="([^"]*)"/.exec(t) || [])[1] ?? '?');
}

/** Languages whose gallery voices differ: { lang: { voice: [files] } }. A file's language is its name's
 *  `<scene>.<lang>.svg` part, else "main" (tracks do not always store one). */
export function mixedVoices(files) {
  const by = {};
  for (const [f, svg] of files) {
    const lang = (/^[^.]+\.([\w-]+)\.svg$/.exec(f) || [, 'main'])[1];
    for (const [t] of svg.matchAll(/<track [^>]*kind="voice"[^>]*>/g)) ((by[lang] ??= {})[(/\bvoice="([^"]*)"/.exec(t) || [, '?'])[1]] ??= new Set()).add(f);
  }
  return Object.fromEntries(Object.entries(by).filter(([, v]) => Object.keys(v).length > 1).map(([l, v]) => [l, Object.fromEntries(Object.entries(v).map(([k, fs]) => [k, [...fs]]))]));
}

export function repeatedAttribute(svg) {
  const body = svg.replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
  for (const m of body.matchAll(/<[a-zA-Z][^<>]*>/g)) {
    const names = [...m[0].matchAll(/\s([\w:-]+)="/g)].map((x) => x[1]);
    const d = names.find((x, i) => names.indexOf(x) !== i);
    if (d) return [d, m[0].slice(0, 120)];
  }
  return null;
}

if (process.argv[1] && process.argv[1].endsWith('svg-check.mjs')) {
  const files = [];
  const walk = (d) => { for (const f of readdirSync(d)) { const q = join(d, f); statSync(q).isDirectory() ? walk(q) : /\.(txt|reel)$/.test(f) && files.push(q); } };
  walk('examples'); walk('evals');
  let n = 0;
  const bad = [];
  for (const f of files) {
    const src = f.endsWith('.reel') ? readFileSync(f, 'utf8') : extractReel(readFileSync(f, 'utf8'));
    if (!src) continue;
    let svg;
    try { svg = (await compile(src, stubs)).svg; } catch { continue; }
    n++;
    const r = repeatedAttribute(svg);
    if (r) bad.push(`${f}: ${r[0]} twice in ${r[1]}`);
  }
  const gallery = readdirSync('docs/gallery').filter((f) => f.endsWith('.svg'));
  for (const f of gallery) {
    const svg = readFileSync(join('docs/gallery', f), 'utf8'), m = a11yMissing(svg, f.includes('.preview.'));
    if (m.length) bad.push(`docs/gallery/${f}: no ${m.join(', no ')}`);
    // a gallery voice without sound ships silent narration (countdown did, phases 31-46): rebuild it with Piper
    const quiet = f.includes('.preview.') ? [] : silentVoices(svg);
    if (quiet.length) bad.push(`docs/gallery/${f}: ${quiet.length} silent voice(s), e.g. "${quiet[0]}": rebuild with TINYREEL_PIPER_MODEL set`);
  }
  // one voice per language: a scene built with another engine sounds like a different narrator
  const full = gallery.filter((f) => !f.includes('.preview.')).map((f) => [f, readFileSync(join('docs/gallery', f), 'utf8')]);
  for (const [lang, voices] of Object.entries(mixedVoices(full))) bad.push(`docs/gallery: language ${lang} has ${Object.keys(voices).length} voices: ${Object.entries(voices).map(([v, fs]) => `${v} (${fs.slice(0, 3).join(', ')}${fs.length > 3 ? ', …' : ''})`).join('; ')}`);
  for (const b of bad) console.log(b);
  console.log(`svg: ${n} compiled scenes and ${gallery.length} gallery files checked, ${bad.length} problem(s) (repeated attributes; title, description, reduced motion; silent voices; one voice per language)`);
  if (process.argv.includes('--check') && bad.length) process.exit(1);
}
