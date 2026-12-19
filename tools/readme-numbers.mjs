#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The README's numbers that a script can work out, from their sources: bench/RESULTS.md (npm run bench), the
// player's size, the prompt's tokens, the icon set, bench/EVAL.md, the saved runs' recorded spend and patterns in
// saved answers. Prints each with the README text it should appear as; --check fails when README lacks one. The
// launch posts in docs/launch are checked for the same numbers (launchNumbers).
//   node tools/readme-numbers.mjs [--check]
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getEncoding } from 'js-tiktoken';
import { parse, runtimeSource, decodeModel } from '../src/index.js';
import { ICON_NAMES } from '../src/icons.js';
import { extractReel } from './eval.mjs';
import { scan as counterScan } from './counter-count.mjs';

const read = (f) => readFileSync(f, 'utf8'), fmt = (n) => n.toLocaleString('en-US');
const json = (f) => JSON.parse(read(f));

/** Every saved one-pass answer (short and long briefs) that parses. */
export function savedAnswers() {
  const out = [];
  for (const d of ['evals/responses', 'evals/responses-long']) for (const m of readdirSync(d)) {
    if (!existsSync(join(d, m)) || m.endsWith('.json')) continue;
    for (const f of readdirSync(join(d, m)).filter((x) => x.endsWith('.txt'))) {
      const src = extractReel(read(join(d, m, f)));
      try { if (src) out.push({ where: `${m}/${f}`, ast: parse(src) }); } catch { /* does not parse */ }
    }
  }
  return out;
}

/**
 * Patterns that compiled before phases 12–13 but showed the wrong picture (each multiplied with the next):
 * a shape hidden and later shown again, faded to 0 and later brought back, op=0 and then faded or shown in,
 * and several color lines on one shape and property. Counted from the source, so the old compiler is not needed.
 */
export function patterns(list = savedAnswers()) {
  const c = { answers: list.length, hideShow: 0, fadeBack: 0, opZero: 0, opZeroShapes: 0, colors: 0 };
  for (const { ast } of list) {
    const own = ast.motions.filter((m) => !m.part), t0 = (m) => parseFloat(String(m.args[0]).split('..')[0]);
    const t1 = (m) => parseFloat(String(m.args[0]).split('..').at(-1));
    const lv = (m) => { const v = m.args[1]; if (v === undefined) return [0, 1]; const p = String(v).split('..').map(Number); return p.length > 1 ? p : [1, p[0]]; };
    const by = (id, kinds) => own.filter((m) => m.id === id && kinds.includes(m.kind));
    const ids = [...new Set(own.map((m) => m.id))];
    if (ids.some((id) => by(id, ['hide']).some((h) => by(id, ['show']).some((s) => t0(s) > t0(h))))) c.hideShow++;
    if (ids.some((id) => by(id, ['fade']).some((f) => lv(f)[1] <= 0.02 && own.some((g) => g.id === id && t0(g) >= t1(f) && (g.kind === 'show' || (g.kind === 'fade' && lv(g)[1] > 0.02)))))) c.fadeBack++;
    const zero = ast.objects.filter((o) => o.kw.op !== undefined && +o.kw.op <= 0.02 && own.some((m) => m.id === o.id && ['fade', 'show', 'pulse'].includes(m.kind)));
    if (zero.length) { c.opZero++; c.opZeroShapes += zero.length; }
    const col = {};
    for (const m of own) if (m.kind === 'color') col[`${m.id}|${m.kw.prop === 'stroke'}`] = (col[`${m.id}|${m.kw.prop === 'stroke'}`] || 0) + 1;
    if (Object.values(col).some((n) => n > 1)) c.colors++;
  }
  return c;
}

/** Recorded OpenRouter spend of every saved run: eval answers, repairs, agent runs and judge calls. */
export function spend() {
  let s = 0;
  for (const d of [...readdirSync('evals').filter((x) => x === 'responses' || x.startsWith('responses-')).sort().map((x) => `evals/${x}`), 'evals/edits', 'evals/edits-pairs', ...(existsSync('evals/repair') ? readdirSync('evals/repair').map((x) => join('evals/repair', x)) : []), ...(existsSync('evals/trials') ? readdirSync('evals/trials').flatMap((t) => readdirSync(join('evals/trials', t)).map((x) => join('evals/trials', t, x)).filter((x) => statSync(x).isDirectory())) : [])].filter((x) => existsSync(x))) for (const m of readdirSync(d)) {
    const f = join(d, m, 'usage.json');
    if (existsSync(f)) for (const a of Object.values(json(f).answers || {})) s += a.cost || 0;
    for (const g of readdirSync(join(d, m)).filter((x) => x.endsWith('.judge.json'))) s += json(join(d, m, g)).cost || 0;
  }
  // recorded demos (tools/mcp-demo.mjs --save)
  if (existsSync('evals/demo')) for (const f of readdirSync('evals/demo').filter((x) => x.endsWith('.json'))) s += json(join('evals/demo', f)).turns.reduce((t, x) => t + (x.cost || 0), 0);
  for (const d of readdirSync('evals').filter((x) => x.startsWith('agent'))) {
    if (!existsSync(join('evals', d)) || d.endsWith('.md')) continue;
    for (const f of readdirSync(join('evals', d)).filter((x) => x.endsWith('.json'))) { const r = json(join('evals', d, f)); s += (r.cost || 0) + (r.judge?.cost || 0); }
  }
  return s;
}

/** Rows of bench/EVAL.md's short table: name -> [answered, valid, clean]. */
function evalRows() {
  const rows = {};
  for (const l of read('bench/EVAL.md').split('## Long')[0].split('\n')) {
    const p = l.split('|').map((x) => x.trim());
    if (p.length > 6 && /^[a-z]/.test(p[1]) && p[1] !== 'model') rows[p[1]] = [p[2], +p[3], +p[4]];
  }
  return rows;
}

/** A long scene, in parts (`part` lines) or over 15 s on its `reel` line: left out of the short-scene numbers (passwords, binary-search, pythagoras). */
const inParts = (name) => { const s = read(`examples/${name.replace(/\.reel$/, '')}.reel`); return /^part /m.test(s) || +(/^reel \S+ ([\d.]+)s/m.exec(s)?.[1] ?? 0) > 15; };

/** Mean .reel tokens of the gallery scenes in bench/RESULTS.md, without those in parts, rounded to 100. */
function shortMean() {
  const rows = read('bench/RESULTS.md').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((p) => /\.reel$/.test(p[1] ?? '') && !inParts(p[1]));
  return Math.round(rows.reduce((s, p) => s + +p[2], 0) / rows.length / 100) * 100;
}

/** KB per second of the committed 3D shot files (frames over fps). */
function shotKBs() {
  const f = readdirSync('examples').filter((x) => x.endsWith('.shot.svg')).map((x) => read(join('examples', x)));
  const kbs = f.map((t) => t.length / 1024 / ((t.split('<g class="f">').length - 1) / +/data-fps="([\d.]+)"/.exec(t)[1]));
  return Math.round(kbs.reduce((a, b) => a + b, 0) / kbs.length / 10) * 10;
}

export function numbers() {
  const bench = read('bench/RESULTS.md'), total = /\| \*\*total\*\* \| \*\*(\d+)\*\* \| \*\*(\d+)\*\* \| \*\*([\d.]+)×\*\*/.exec(bench);
  const rows = evalRows(), four = ['anthropic--claude-haiku-5.5', 'openai--gpt-6.2-sol', 'google--gemini-3.8-flash', 'qwen--qwen3.8-flash'];
  const clean = (tag) => four.reduce((s, m) => s + (rows[`${m}@${tag}`]?.[2] ?? 0), 0);
  const p = patterns(), prompt = getEncoding('o200k_base').encode(read('ai/SYSTEM_PROMPT.md')).length;
  return [
    ['bench total', `| **total** | **${fmt(+total[1])}** | **${fmt(+total[2])}** | **${total[3]}×** | |`],
    ...[...bench.matchAll(/^\| ([\w-]+)\.reel \| (\d+) \| (\d+) \| ([\d.]+×) \| ([\d.]+ KB) \|$/gm)].map(([, k, t, s, x, kb]) => [`bench row ${k}`, ` | ${fmt(+t)} | ${fmt(+s)} | ${x} | ${kb} |`]),
    ['bench ratio in the intro', `**${total[3]}× fewer**`],
    ['short scene tokens in the intro', `a narrated video in about **${shortMean()} tokens**`],
    ['shot frames per second', `about ${shotKBs()} KB a second as WebP frames`],
    ['voice bytes per second', `A voice costs about ${Math.round(+/\| voice as built[^|]*\| [\d,]+ \| [\d.]+ dB \| ([\d,]+) \|/.exec(read('bench/QUALITY.md'))[1].replace(',', '') / 1000)} KB per second as text`],
    ['player size', ((n) => `${/^(8|11|18)$/.test(String(n)) ? 'An' : 'A'} ${n} KB player`)(Math.round(runtimeSource().length / 1024))],
    ['prompt tokens', prompt < 1300 && prompt > 1200 ? 'is about 1,300 tokens' : `is about ${fmt(Math.round(prompt / 100) * 100)} tokens`],
    ['icons', `one of ${ICON_NAMES.length} built-in line icons`],
    ['v6 to v14 clean answers', `${clean('v6')} (v6), ${clean('v7')} (v7), ${clean('v8')} (v8), ${clean('v9')} (v9), ${clean('v10')} (v10), ${clean('v11')} (v11), ${clean('v13')} (v13) and ${clean('v14')} (v14) of 80`],
    ['progress with count', (() => { const enc = getEncoding('o200k_base'), t = (tag) => four.reduce((x, m) => x + enc.encode(extractReel(read(join('evals/responses', `${m}@${tag}`, 'progress.txt')))).length, 0); return `the four progress bars took ${fmt(t('v9'))} tokens (v9) and ${fmt(t('v10'))} with \`count\` (v10)`; })()],
    ['first eight models', `${Object.entries(rows).filter(([k]) => !k.includes('@')).reduce((s, [, r]) => s + r[1], 0)} of ${Object.keys(rows).filter((k) => !k.includes('@')).length * 20} answers compile`],
    ['Haiku 5.5 v5 clean', `Claude Haiku 5.5: ${rows['anthropic--claude-haiku-5.5@v5']?.[2]} of 20 without warnings`],
    ['hide then show', `a shape hidden and later shown again (${p.hideShow} of ${p.answers} answers)`],
    ['fade to 0 and back', `faded to 0 and later brought back (${p.fadeBack})`],
    ['op=0 with a fade-in', `(${p.opZeroShapes} shapes in ${p.opZero} answers)`],
    ['several colors', `several \`color\` lines on one shape, where the last one won (${p.colors})`],
    ['never-seen answers', `a shape that never shows is a warning (${/\| never-seen \| (\d+) \|/.exec(read('bench/WARNINGS.md'))[1]} answers left)`],
    ['edit eval', (() => { const m = /\| All answers[^\n]*\n[^\n]*\n\| (\d+) \| (\d+) \| ([\d.]+) \/ ([\d.]+) \|/.exec(read('bench/EDIT.md')); return `${m[2]} of ${m[1]} changes landed; the median edit took out ${m[4]} lines and put in ${m[3]}`; })()],
    ['long videos clean', (() => { const t = read('bench/EVAL.md'), s = t.slice(t.indexOf('## Long videos in parts')), five = ['anthropic--claude-haiku-5.5', 'anthropic--claude-sonnet-5.5', 'anthropic--claude-opus-5.5', 'openai--gpt-6.2-sol', 'google--gemini-3.8-flash']; return `${five.reduce((n, m) => n + +new RegExp(`\\| ${m} \\| [^|]+ \\| \\d+ \\| (\\d+) \\|`).exec(s)[1], 0)} of 30 without warnings`; })()],
    ['covers-text answers', `An icon or text laid over other text is a warning too (${/\| covers-text \| (\d+) \|/.exec(read('bench/WARNINGS.md'))[1]} answers`],
    ['faked counters', (() => { const l = counterScan(), g = l.flatMap((r) => r.groups), all = l.reduce((x, r) => x + r.answerTokens, 0); return `${l.filter((r) => r.groups.length).length} of ${l.length} answers build a counting number from a stack of texts that take turns (${(100 * g.reduce((x, y) => x + y.saved, 0) / all).toFixed(1)} % of all answer tokens)`; })()],
    ['repair', (() => { const m = /\| \*\*all\*\* \| (\d+) \(\d+ failed, \d+ warned\) \| (\d+) \| (\d+) \|/.exec(read('bench/REPAIR.md')); return `${m[2]} of ${m[1]} failed or warned v13 answers then compile and ${m[3]} have no warning`; })()],
    ['loop', (() => { const r = (set) => new RegExp(`\\| ${set} \\| (\\d+) \\| (\\d+) \\| (\\d+) \\| (\\d+) \\|`).exec(read('bench/REPAIR.md')), s = r('short'), l = r('long'); return `${s[2]} of ${s[1]} short v13 answers are clean in one pass and ${s[3]} after one repair (${s[4]} were empty); long scenes ${l[2]} and ${l[3]} of ${l[1]}`; })()],
    ['recorded spend', `All saved runs: $${spend().toFixed(2)} through OpenRouter`],
    ['voice band error in the overview', `voices are kept at 22,050 Hz with a band error of ${voiceErr()} dB against their Piper original`],
  ];
}

/** The same numbers where the launch posts in docs/launch say them: [file, what, text]. */
export function launchNumbers() {
  const bench = read('bench/RESULTS.md'), [, t1, t2, x] = /\| \*\*total\*\* \| \*\*(\d+)\*\* \| \*\*(\d+)\*\* \| \*\*([\d.]+)×\*\*/.exec(bench);
  const n = (bench.match(/^\| [\w-]+\.reel \|/gm) || []).length;
  const word = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'][n] ?? String(n);
  const short = fmt(shortMean()), player = Math.round(runtimeSource().length / 1024);
  const voice = Math.round(+/\| voice as built[^|]*\| [\d,]+ \| [\d.]+ dB \| ([\d,]+) \|/.exec(read('bench/QUALITY.md'))[1].replace(',', '') / 1000);
  const rows = evalRows(), four = ['anthropic--claude-haiku-5.5', 'openai--gpt-6.2-sol', 'google--gemini-3.8-flash', 'qwen--qwen3.8-flash'];
  const v13 = four.reduce((t, m) => t + (rows[`${m}@v13`]?.[2] ?? 0), 0), eight = Object.entries(rows).filter(([k]) => !k.includes('@')).reduce((t, [, r]) => t + r[1], 0);
  const edits = /(\d+) of (\d+) changes landed; the median edit took out ([\d.]+) lines? and put in ([\d.]+)/.exec(numbers().find(([k]) => k === 'edit eval')[1]);
  const prompt = getEncoding('o200k_base').encode(read('ai/SYSTEM_PROMPT.md')).length, about = prompt < 1300 && prompt > 1200 ? '1,300' : fmt(Math.round(prompt / 100) * 100);
  return [
    ['show-hn.md', 'title', `in ~${short} tokens`],
    ['show-hn.md', 'bench', `${word} hand-written scenes take ${fmt(+t1)} tokens of .reel versus ${fmt(+t2)} tokens of the equivalent SVG + CSS for picture and motion alone, ${x}× fewer`],
    ['show-hn.md', 'sound', `sound costs about ${voice} KB per second as text`],
    ['reddit-localllama.md', 'title', `in ~${short} tokens`],
    ['reddit-localllama.md', 'bench', `${word} hand-written scenes are ${fmt(+t1)} tokens of .reel vs ${fmt(+t2)} for the same picture and motion in SVG + CSS (${x}×`],
    ['reddit-localllama.md', 'prompt', `~${about} tokens`],
    ['reddit-webdev.md', 'player', `${player} KB player`],
    ['reddit-webdev.md', 'scene', `a scene costs ~${short} tokens`],
    ['linkedin.md', 'scene', `A model writes about ${short} tokens`],
    ['linkedin.md', 'bench', `${word} scenes need ${x}× fewer tokens`],
    ['linkedin.md', 'prompt', `about ${about} tokens`],
    ['show-hn.md', 'player', `${player} KB player`],
    ['show-hn.md', 'loop', (() => { const m = /\| short \| (\d+) \| \d+ \| (\d+) \|/.exec(read('bench/REPAIR.md')); return `write, check, fix once gives ${m[2]} of ${m[1]} clean answers`; })()],
    ['show-hn.md', 'repair', numbers().find(([k]) => k === 'repair')[1].replace(' v13', '')],
    ...['show-hn.md', 'reddit-localllama.md', 'linkedin.md'].map((f) => [f, 'first eight models', `${eight} of 160 answers compile`]),
    ['show-hn.md', 'clean', `give ${v13} of 80 answers with no warning`],
    ['reddit-localllama.md', 'clean', `${v13} of 80 answers with no warning, Qwen ${rows['qwen--qwen3.8-flash@v13'][2]} of 20`],
    ['show-hn.md', 'sound fidelity', `voices stay at 22,050 Hz, with a band error of ${voiceErr()} dB against their Piper original`],
    ['reddit-webdev.md', 'decoder lines', `decoded by a ${decodeModel.toString().split('\n').length}-line function`],
    ['reddit-webdev.md', 'file sizes', `Files are ${sizeRange()} for 5–12 s scenes`],
    ['show-hn.md', 'edits', `in ${edits[1]} of ${edits[2]} requested changes the edit landed, with a median diff of ${edits[3]} lines out and ${edits[4]} in`],
  ];
}

/** Band error of the voices as built against their Piper original (bench/VOICE-FIDELITY.md). */
const voiceErr = () => /\| as built[^|]*\| [\d.]+ dB \| ([\d.]+) dB \|/.exec(read('bench/VOICE-FIDELITY.md'))[1];
/** Size range of the hand-written scenes up to 12 s (bench/RESULTS.md, passwords is 36 s), in tens of KB. */
const sizeRange = () => { const kb = [...read('bench/RESULTS.md').matchAll(/^\| ([\w-]+)\.reel \|[^\n]*\| ([\d.]+) KB \|$/gm)].filter(([, k]) => !inParts(k)).map(([, , v]) => +v); return `${Math.floor(Math.min(...kb) / 10) * 10}–${Math.ceil(Math.max(...kb) / 10) * 10} KB`; };

/** docs/SOUND.md's numbers, from the sound bench files: [what, text]. */
export function soundNumbers() {
  const vf = read('bench/VOICE-FIDELITY.md'), sf = read('bench/SFX-FIDELITY.md'), ld = read('bench/LOUDNESS.md'), ds = read('bench/DECODE-SPEED.md');
  const built = /\| as built[^|]*\| ([\d.]+) dB \| ([\d.]+) dB \| (-\d+) → (-\d+) dBFS \|/.exec(vf), before = /\| before phase 53[^|]*\| [\d.]+ dB \| ([\d.]+) dB \|/.exec(vf);
  const r16 = /\| 16,000 Hz \| [\d.]+ dB \| ([\d.]+) dB \|/.exec(vf), r22 = /\| 22,050 Hz \| [\d.]+ dB \| ([\d.]+) dB \|/.exec(vf);
  const first = sf.slice(0, sf.indexOf('## Before')), rows = [...first.matchAll(/^\| ((?:sfx|drums|notes|tone)[^|]*) \| ([\d.]+) dB \| [^|]+ \| ([^|]+) dB \| ([^|]+) dB \|/gm)];
  const err = rows.map((r) => +r[2]), echo = (n) => rows.find((r) => r[1] === n)[3].trim(), tails = rows.map((r) => r[4].trim()).filter((t) => !t.startsWith('<')).map(Number);
  const old = sf.slice(sf.indexOf('## Before'), sf.indexOf('## Long')), oecho = (n) => new RegExp(`\\| ${n} \\| [\\d.]+ dB \\| [^|]+ \\| ([^|]+) dB`).exec(old)[1].trim();
  const voice = /Voice level across scenes: (\S+) … (\S+) dBFS \(spread ([\d.]+) dB/.exec(ld), dec = /\| passwords \| [\d.]+ s \| (\d+) ms \| (\d+) ms \|/.exec(ds), enc = /\| passwords \| [\d.]+ s \| (\d+) ms \| (\d+) ms \| [\d.]+× \| (\d+) ms \|/.exec(ds.slice(ds.indexOf('## Encoding')));
  const kbs = Math.round(+/\| voice as built[^|]*\| ([\d,]+) \|/.exec(read('bench/QUALITY.md'))[1].replace(',', '') / 1000);
  return [
    ['voice as built', `SNR ${built[1]} dB, band error ${built[2]} dB`],
    ['voice before phase 53', `band error ${before[1]} dB before phase 53`],
    ['voice silence', `${built[3]} dBFS in the original, ${built[4]} dBFS decoded`],
    ['voice rate', `${r16[1]} dB at 16 kHz, ${r22[1]} dB at 22,050 Hz`],
    ['voice size', `about ${kbs} KB per second`],
    ['effects band error', `${Math.min(...err).toFixed(2)} to ${Math.max(...err).toFixed(2)} dB (mean ${(err.reduce((a, b) => a + b, 0) / err.length).toFixed(2)} dB) over ${err.length} sounds`],
    ['effects tail', `${Math.max(...tails).toFixed(1)} dB at most`],
    ['pre-echo click and snare', `click ${oecho('sfx click')} → ${echo('sfx click')} dB, snare ${oecho('drums s')} → ${echo('drums s')} dB`],
    ['loudness', `voices play at ${voice[1]} to ${voice[2]} dBFS (spread ${voice[3]} dB)`],
    ['decode speed', `36 s of sound decodes in ${dec[2]} ms (${dec[1]} ms before 0.62)`],
    ['encode speed', `its MDCT takes ${enc[2]} ms (${enc[1]} ms before 0.63), the whole encode ${enc[3]} ms`],
  ];
}

if (process.argv[1] && process.argv[1].endsWith('readme-numbers.mjs')) {
  const readme = read('README.md'), list = numbers(), missing = list.filter(([, t]) => !readme.includes(t));
  for (const [k, t] of list) console.log(`${readme.includes(t) ? 'ok  ' : 'MISS'} ${k}: ${t}`);
  const launch = launchNumbers().filter(([f, , t]) => !read(join('docs/launch', f)).includes(t));
  for (const [f, k, t] of launch) console.log(`MISS docs/launch/${f} ${k}: ${t}`);
  const sound = existsSync('docs/SOUND.md') ? read('docs/SOUND.md') : '', sm = soundNumbers().filter(([, t]) => !sound.includes(t));
  for (const [k, t] of sm) console.log(`MISS docs/SOUND.md ${k}: ${t}`);
  if (process.argv.includes('--check') && (missing.length || launch.length || sm.length)) { console.error(`README: ${missing.length}, docs/launch: ${launch.length}, docs/SOUND.md: ${sm.length} number(s) differ from their source`); process.exit(1); }
}
