#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// docs/EDITS.md: every case of the edit eval (evals/edits.jsonl) with the scene before, what each model's one-pass
// edit looks like after (stills at the poster frame, rendered in Pages CI to media/edits/, never committed), and the
// lines it took out and put in. None is picked by hand. Compiled with lint: true (no sound encoded; same picture).
//   node tools/edits-page.mjs [--write] [--check]      (--check: the committed page is current, link payloads aside)
//   node tools/edits-page.mjs --stills [--out media/edits]   (render the stills; needs Chrome)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { compile } from '../src/index.js';
import { extractReel, modelDir } from './eval.mjs';
import { loadCases, scoreEdit, lineChanges } from './edit-eval.mjs';
import { shareLink } from './share.mjs';
import { posterStills } from './poster-stills.mjs';

const MODELS = [['anthropic/claude-haiku-5.5', 'Claude Haiku 5.5'], ['openai/gpt-6.2-sol', 'GPT-6.2 Sol'], ['google/gemini-3.8-flash', 'Gemini 3.8 Flash'], ['qwen/qwen3.8-flash', 'Qwen 3.8 Flash']];
const MEDIA = 'https://muskec06.github.io/tinyreel/media/edits';
const svgOf = async (src) => { try { return (await compile(src, { voice: null, lint: true })).svg; } catch { return null; } };

async function entries() {
  const out = [];
  for (const c of loadCases()) {
    const before = readFileSync(c.file, 'utf8');
    const e = { c, before, svg: await svgOf(before), file: `${c.id}-before.jpg`, after: [] };
    for (const [model, name] of MODELS) {
      const f = join('evals/edits', modelDir(model), `${c.id}.txt`);
      if (!existsSync(f)) { e.after.push({ name }); continue; }
      const src = extractReel(readFileSync(f, 'utf8'));
      e.after.push({ name, src, svg: await svgOf(src), file: `${c.id}-${modelDir(model).split('--')[1]}.jpg`, score: await scoreEdit(c, src), ...lineChanges(before, src) });
    }
    out.push(e);
  }
  return out;
}

function page(list) {
  const img = (file, alt, link) => `<a href="${link}"><img src="${MEDIA}/${file}" width="200" alt="${alt}"></a>`;
  const cell = (a) => {
    if (!a.src) return 'no answer';
    if (!a.svg) return 'does not compile';
    const w = a.score.warnings.length;
    return `${img(a.file, `${a.name}: after`, shareLink(a.src))}<br>${a.score.landed ? 'landed' : 'not landed'} · +${a.plus.length} −${a.minus.length}${w ? ` · ${w} warning${w > 1 ? 's' : ''}` : ''}`;
  };
  const diff = (a) => a.src ? `${a.name}\n${[...a.minus.map((l) => `- ${l}`), ...a.plus.map((l) => `+ ${l}`)].join('\n') || '(no change)'}` : '';
  const rows = list.map((e) => `### ${e.c.id}

> ${e.c.request}

| before | ${e.after.map((a) => a.name).join(' | ')} |
| --- | ${e.after.map(() => '---').join(' | ')} |
| ${img(e.file, `${e.c.id}: before`, shareLink(e.before))}<br>[\`${e.c.file.split('/').pop()}\`](../${e.c.file}) | ${e.after.map(cell).join(' | ')} |

<details><summary>Lines out and in</summary>

\`\`\`diff
${e.after.map(diff).filter(Boolean).join('\n\n')}
\`\`\`

</details>
`);
  const all = list.flatMap((e) => e.after.filter((a) => a.src)), landed = all.filter((a) => a.score.landed);
  return `# Edits, before and after

Every answer of the edit eval: a working scene from [examples/](../examples/), a one-sentence change request, four
models, one pass each, given only [ai/SYSTEM_PROMPT.md](../ai/SYSTEM_PROMPT.md) and the scene (temperature 0,
OpenRouter). None is picked or touched up: ${landed.length} of ${all.length} changes landed (the case's own check passes).
Under each still: the lines the model took out (−) and put in (+); blank lines are not counted. Click a still to open
that scene in the playground. Scores: [bench/EDIT.md](../bench/EDIT.md). Regenerate: \`node tools/edits-page.mjs --write\`.

${rows.join('\n')}`;
}

if (process.argv[1] && process.argv[1].endsWith('edits-page.mjs')) {
  const a = process.argv.slice(2), list = await entries(), md = page(list);
  if (a.includes('--check')) {
    const cur = existsSync('docs/EDITS.md') ? readFileSync('docs/EDITS.md', 'utf8') : '';
    const norm = (t) => t.replace(/#z=[\w-]+/g, '#z=');
    if (norm(cur) !== norm(md)) { console.error('docs/EDITS.md is stale: run node tools/edits-page.mjs --write'); process.exit(1); }
    console.log(`edits: page current (${list.length} cases)`);
  }
  if (a.includes('--write')) { writeFileSync('docs/EDITS.md', md); console.log('edits: wrote docs/EDITS.md'); }
  if (a.includes('--stills')) {
    const oi = a.indexOf('--out'), out = oi >= 0 ? a[oi + 1] : 'media/edits';
    const items = list.flatMap((e) => [e, ...e.after]).filter((x) => x.svg);
    console.log(`edits: ${await posterStills(items, out)} stills in ${out}/`);
  }
  if (!a.length) console.log(md.split('\n').slice(0, 8).join('\n'));
}
