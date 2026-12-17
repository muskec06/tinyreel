#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// docs/MODELS.md: what four models wrote in one pass for each of the 20 short briefs (eval v13), every answer shown,
// none picked by hand. Each cell is a still at the scene's poster frame (rendered in Pages CI to media/models/, never
// committed), its .reel tokens, its warnings and a playground link with the scene in it. Compiled with lint: true
// (no sound is encoded; the picture is the same). An answer that one repair made clean (tools/repair-eval.mjs, in
// evals/repair/short/) also shows the repaired scene.
//   node tools/models-page.mjs [--write] [--check]      (page only; --check: the committed page is current, link
//                                                        payloads aside: deflate output may differ between zlib versions)
//   node tools/models-page.mjs --stills [--out media/models]   (render the stills; needs Chrome)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { getEncoding } from 'js-tiktoken';
import { compile } from '../src/index.js';
import { loadBriefs, extractReel, modelDir } from './eval.mjs';
import { shareLink } from './share.mjs';
import { posterStills } from './poster-stills.mjs';

const TAG = 'v13';
const MODELS = [['anthropic/claude-haiku-5.5', 'Claude Haiku 5.5'], ['openai/gpt-6.2-sol', 'GPT-6.2 Sol'], ['google/gemini-3.8-flash', 'Gemini 3.8 Flash'], ['qwen/qwen3.8-flash', 'Qwen 3.8 Flash']];
const MEDIA = 'https://muskec06.github.io/tinyreel/media/models';
const enc = getEncoding('o200k_base');
const shot = (brief, model) => `${brief}-${modelDir(model).split('--')[1]}.jpg`;

/** Every answer of the tag: compiled without a voice engine (subtitles timed by estimate). */
async function answers() {
  const out = [];
  for (const b of loadBriefs()) for (const [model, name] of MODELS) {
    const f = join('evals/responses', `${modelDir(model)}@${TAG}`, `${b.id}.txt`);
    const src = existsSync(f) ? extractReel(readFileSync(f, 'utf8')) : null;
    const a = { brief: b, model, name, src, file: shot(b.id, model) };
    if (src) {
      a.tokens = enc.encode(src).length;
      try { const r = await compile(src, { voice: null, lint: true }); a.svg = r.svg; a.warnings = r.warnings.filter((w) => !/no voice engine/.test(w)); }
      catch (e) { a.error = String(e.message); }
      const fix = join('evals/repair/short', `${modelDir(model)}@${TAG}`, `${b.id}.txt`);
      if ((a.error || a.warnings.length) && existsSync(fix)) {
        const fsrc = extractReel(readFileSync(fix, 'utf8'));
        try { const r = await compile(fsrc, { voice: null, lint: true }); if (!r.warnings.some((w) => !/no voice engine/.test(w))) a.fixed = { src: fsrc, svg: r.svg, file: a.file.replace(/\.jpg$/, '-fixed.jpg') }; } catch { /* not fixed */ }
      }
    }
    out.push(a);
  }
  return out;
}

function page(list) {
  const cell = (a) => {
    if (!a.src) return 'no answer';
    const fixed = a.fixed ? `<br>fixed in one round: <a href="${shareLink(a.fixed.src)}"><img src="${MEDIA}/${a.fixed.file}" width="200" alt="${a.name}: ${a.brief.id}, repaired"></a>` : '';
    if (a.error) return `does not compile: ${a.error.replace(/\|/g, '\\|').slice(0, 90)}${fixed}`;
    const link = shareLink(a.src), w = a.warnings.length;
    return `<a href="${link}"><img src="${MEDIA}/${a.file}" width="200" alt="${a.name}: ${a.brief.id}"></a><br>${a.tokens} tokens · ${w ? `${w} warning${w > 1 ? 's' : ''}` : 'no warnings'}${fixed}`;
  };
  const rows = [];
  for (const b of loadBriefs()) {
    const g = list.filter((a) => a.brief.id === b.id);
    rows.push(`### ${b.id}\n\n> ${b.brief}\n\n| ${g.map((a) => a.name).join(' | ')} |\n| ${g.map(() => '---').join(' | ')} |\n| ${g.map(cell).join(' | ')} |\n`);
  }
  const ok = list.filter((a) => a.svg), clean = ok.filter((a) => !a.warnings.length);
  return `# What models make

Every answer of eval ${TAG}: four models, the 20 short briefs of evals/prompts.jsonl, one pass each, given only
[ai/SYSTEM_PROMPT.md](../ai/SYSTEM_PROMPT.md) (temperature 0, OpenRouter). None is picked or edited: ${ok.length} of
${list.length} compile, ${clean.length} without warnings (voices timed by estimate). ${list.filter((a) => a.fixed).length} more were clean after
one round of repair (their compiler messages sent back once, [bench/REPAIR.md](../bench/REPAIR.md)): both stills are shown. Each still is the scene's poster frame;
click it to open the scene in the playground, where it plays with sound. Scores: [bench/EVAL.md](../bench/EVAL.md).
Regenerate: \`node tools/models-page.mjs --write\`.

${rows.join('\n')}`;
}

if (process.argv[1] && process.argv[1].endsWith('models-page.mjs')) {
  const a = process.argv.slice(2), list = await answers(), md = page(list);
  if (a.includes('--check')) {
    const cur = existsSync('docs/MODELS.md') ? readFileSync('docs/MODELS.md', 'utf8') : '';
    const norm = (t) => t.replace(/#z=[\w-]+/g, '#z=');
    if (norm(cur) !== norm(md)) { console.error('docs/MODELS.md is stale: run node tools/models-page.mjs --write'); process.exit(1); }
    console.log(`models: page current (${list.filter((x) => x.svg).length} of ${list.length} answers compile)`);
  }
  if (a.includes('--write')) { writeFileSync('docs/MODELS.md', md); console.log('models: wrote docs/MODELS.md'); }
  if (a.includes('--stills')) {
    const oi = a.indexOf('--out'), out = oi >= 0 ? a[oi + 1] : 'media/models';
    const n = await posterStills([...list.filter((y) => y.svg), ...list.filter((y) => y.fixed).map((y) => y.fixed)], out);
    console.log(`models: ${n} stills in ${out}/`);
  }
  if (!a.length) console.log(md.split('\n').slice(0, 8).join('\n'));
}
