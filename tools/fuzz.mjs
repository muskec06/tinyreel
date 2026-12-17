#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Broken scenes, the way models break them. From every hand-written example, each line is mutated in a fixed set of
// ways (a token dropped, two swapped, a number made a word or negative, a time range reversed, a quote removed, an id
// made unknown, a value emptied), and each broken scene is compiled with lint (no audio encoding). A failing compile
// must say which line: an error without "line N" (a crash) gives a model nothing to fix. Each compile runs in a worker
// with a time and memory limit, so a scene that never finishes counts as a hang instead of stopping the run.
//   node tools/fuzz.mjs [--write]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { compile, quickFix } from '../src/index.js';

/** Token-level mutations of one line: [what, new line]. */
export function mutations(line) {
  const t = line.match(/"[^"]*"|\S+/g) || [], out = [], at = (i, v) => t.map((x, j) => (j === i ? v : x)).filter((x) => x !== null).join(' ');
  for (let i = 1; i < t.length; i++) out.push([`drop token ${i + 1}`, at(i, null)]);
  for (let i = 1; i + 1 < t.length; i++) out.push([`swap tokens ${i + 1} and ${i + 2}`, t.map((x, j) => (j === i ? t[i + 1] : j === i + 1 ? t[i] : x)).join(' ')]);
  t.forEach((x, i) => {
    if (i === 0) return;
    if (/\d/.test(x) && !x.startsWith('"')) { out.push([`number ${i + 1} as a word`, at(i, x.replace(/[\d.]+/, 'abc'))]); out.push([`number ${i + 1} negative`, at(i, x.replace(/(^|[=,x])([\d.]+)/, '$1-$2'))]); }
    if (/^[\d.]+s?\.\.[\d.]+s?$/.test(x)) { const [a, b] = x.split('..'); out.push([`range ${i + 1} reversed`, at(i, `${b}..${a}`)]); }
    if (x.startsWith('"')) out.push([`quote ${i + 1} removed`, at(i, x.slice(1))]);
    if (/=/.test(x)) out.push([`value ${i + 1} empty`, at(i, x.replace(/=.*/, '='))]);
  });
  if (t.length > 1 && /^[a-z]+$/.test(t[0]) && /^[a-z][\w-]*$/.test(t[1])) out.push(['id unknown', at(1, 'nosuchid')]);
  return out;
}

/** One typo per word that names something (command, key, word value, the id of a motion, a bare word): two letters
 *  after the first swapped (or the third letter moved one on when they are equal). [what, new line, the word]. */
export function typos(line) {
  const t = line.match(/"[^"]*"|\S+/g) || [], out = [];
  const typo = (w) => (w[1] !== w[2] ? w[0] + w[2] + w[1] + w.slice(3) : w.slice(0, 2) + String.fromCharCode(((w.charCodeAt(2) - 96) % 26) + 97) + w.slice(3));
  const at = (i, v) => t.map((x, j) => (j === i ? v : x)).join(' ');
  const word = (w) => /^[a-z][a-z-]{2,}$/i.test(w);
  t.forEach((x, i) => {
    if (x.startsWith('"')) return;
    const [k, v] = x.includes('=') ? x.split(/=(.*)/) : [null, x];
    if (k && word(k)) out.push([`key ${i + 1}`, at(i, `${typo(k)}=${v}`), k]);
    if (k && word(v)) out.push([`value ${i + 1}`, at(i, `${k}=${typo(v)}`), v]);
    if (!k && word(x)) out.push([i === 0 ? 'command' : `word ${i + 1}`, at(i, typo(x)), x]);
  });
  return out;
}

// the worker: compiles what it is sent, answers with the outcome
if (!isMainThread) {
  parentPort.on('message', async (src) => {
    try {
      const r = await compile(src, { voice: null, lint: true, shot: async (p) => readFileSync(`examples/${p}`, 'utf8') });
      parentPort.postMessage({ warned: r.warnings.some((w) => !/no voice engine/.test(w)), warnings: r.warnings }); // lint has no voice: that warning is expected
    } catch (e) { parentPort.postMessage({ error: `${e.constructor.name}: ${e.message}` }); }
  });
}

/** A compile in a worker: run(src) gives { warned } or { error }, or { hang } after `ms` or when memory runs out. */
function compiler(ms = 5000) {
  let w = null;
  const run = (src) => new Promise((done) => {
    if (!w) w = new Worker(new URL(import.meta.url), { resourceLimits: { maxOldGenerationSizeMb: 512 } });
    const me = w, end = (r) => { clearTimeout(t); me.removeAllListeners('message'); me.removeAllListeners('error'); done(r); };
    const t = setTimeout(() => { me.terminate(); if (w === me) w = null; end({ hang: true }); }, ms);
    me.once('message', end);
    me.once('error', (e) => { if (w === me) w = null; end({ hang: true, error: e.message }); });
    me.postMessage(src);
  });
  return { run, close: () => w && w.terminate() };
}

/** Compile every mutation of every line of src; returns { counts, crashes: [{ line, what, src, message }] }. */
export async function fuzz(name, src, given) {
  const c = given ?? compiler();
  const lines = src.split('\n'), counts = { ok: 0, warned: 0, named: 0, crash: 0, hang: 0 }, crashes = [], named = [];
  for (let n = 0; n < lines.length; n++) {
    if (!lines[n].trim() || lines[n].startsWith('#')) continue;
    for (const [what, line] of mutations(lines[n])) {
      const r = await c.run(lines.map((l, i) => (i === n ? line : l)).join('\n'));
      if (r.hang) { counts.hang++; crashes.push({ name, line: n + 1, what, src: line, message: `hang: no answer in 5 s${r.error ? ` (${r.error})` : ''}` }); }
      else if (!r.error) r.warned ? counts.warned++ : counts.ok++;
      else if (/\bline \d+/.test(r.error)) { counts.named++; named.push(r.error); }
      else { counts.crash++; crashes.push({ name, line: n + 1, what, src: line, message: r.error }); }
    }
  }
  if (!given) c.close();
  return { counts, crashes, named };
}

/** An error's kind: its message with the line, numbers and quoted text masked. */
export const errorKind = (m) => m.replace(/^Error: /, '').replace(/^line \d+: /, '').replace(/"[^"]*"/g, '"…"').replace(/-?\d+(\.\d+)?/g, 'N').replace(/ e\.g\. .*/, ' e.g. …');
/** Whether an error shows the expected form. */
export const showsFix = (m) => /\bdid you mean\b|\be\.g\.|\buse\b|\bwrite\b|\(\w+=|\blike\b|\(check|a span is|\(one of|\bknown\b/.test(m);

export const handWritten = () => readdirSync('examples').filter((f) => f.endsWith('.reel') && !/^(# generated by |shot )/m.test(readFileSync(`examples/${f}`, 'utf8'))).sort();

if (isMainThread && import.meta.url === `file://${process.argv[1]}`) {
  const total = { ok: 0, warned: 0, named: 0, crash: 0, hang: 0 }, all = [], rows = [], c = compiler(), allNamed = [];
  for (const f of handWritten()) {
    const { counts, crashes, named } = await fuzz(f, readFileSync(`examples/${f}`, 'utf8'), c);
    allNamed.push(...named);
    if (process.argv.includes('--list')) for (const x of crashes) console.error(`${x.name}:${x.line} ${x.what}: ${x.src}  →  ${x.message}`);
    for (const k in total) total[k] += counts[k];
    all.push(...crashes);
    rows.push(`| ${f.replace('.reel', '')} | ${counts.ok} | ${counts.warned} | ${counts.named} | ${counts.crash} | ${counts.hang} |`);
  }
  // Typos: does the error or a warning name the word that was meant?
  const ty = { n: 0, named: 0, error: 0, warning: 0, silent: 0, other: 0, restored: 0, clean: 0 }, missed = new Map(), unfixed = [];
  for (const f of handWritten()) {
    const lines = readFileSync(`examples/${f}`, 'utf8').split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i].trim() || lines[i].startsWith('#')) continue;
      for (const [what, line, w] of typos(lines[i])) {
        const broken = lines.map((l, j) => (j === i ? line : l)).join('\n'), r = await c.run(broken), says = [r.error ?? '', ...(r.warnings ?? [])].join('\n');
        ty.n++;
        // what `tinyreel check --fix` does: apply the first fix, recheck, up to 20 times
        let text = broken, now = r;
        for (let k = 0; k < 20; k++) {
          const next = [now.error, ...(now.warnings ?? [])].filter(Boolean).map((m) => quickFix(text, m)).find((x) => x !== null);
          if (next === undefined) break;
          text = next; now = await c.run(text);
        }
        const flat = (x) => x.split('\n').map((l) => l.trim().split(/\s+/).join(' ')).join('\n'); // typos() joins tokens with one space
        if (flat(text) === flat(lines.join('\n'))) ty.restored++; else if (!now.error && text !== broken) ty.clean++; else if (says.includes('did you mean')) unfixed.push(`${f}:${i + 1} ${w} → ${text.split('\n')[i].trim().slice(0, 70)}`);
        if (says.includes(`did you mean "${w}"`)) { ty.named++; r.error ? ty.error++ : ty.warning++; }
        else { r.error ? ty.other++ : ty.silent++; const k = `${what.replace(/ \d+/, '')}: ${r.error ? 'error without the word' : 'compiles, nothing said'}`; missed.set(k, [...(missed.get(k) || []), `${f.replace('.reel', '')}:${i + 1} ${w} → ${line.trim().slice(0, 60)}`]); }
      }
    }
  }
  c.close();
  const n = Object.values(total).reduce((a, b) => a + b, 0), kinds = new Map();
  for (const c of all) { const k = c.message.replace(/\d+(\.\d+)?/g, 'N').replace(/"[^"]*"/g, '"…"'); kinds.set(k, [...(kinds.get(k) || []), c]); }
  let md = `# Broken scenes\n\nGenerated by \`node tools/fuzz.mjs --write\`. Every line of every hand-written example, broken in fixed ways (a token dropped, two swapped, a number made a word or negative, a time range reversed, a quote removed, an id made unknown, a value emptied), one break per scene, compiled with lint. A failing compile should name its line; a crash is any other error; a hang is a compile that gives no answer in 5 s or runs out of memory (512 MB).\n\n` +
    `${n} broken scenes: ${total.ok} compile, ${total.warned} compile with warnings, ${total.named} fail with an error that names the line, **${total.crash} crash** and **${total.hang} hang** (${kinds.size} kinds).\n\n` +
    `| example | compile | with warnings | error names the line | crash | hang |\n|---|---:|---:|---:|---:|---:|\n${rows.join('\n')}\n` +
    (kinds.size ? `\n## Crashes, by kind\n\n| kind | cases | example |\n|---|---:|---|\n${[...kinds].sort((a, b) => b[1].length - a[1].length).map(([k, c]) => `| ${k.replace(/\|/g, '\\|').slice(0, 90)} | ${c.length} | ${c[0].name}:${c[0].line} ${c[0].what}: \`${c[0].src.replace(/\|/g, '\\|').slice(0, 70)}\` |`).join('\n')}\n` : '');
  const ek = new Map();
  for (const m of allNamed) { const k = errorKind(m), e = ek.get(k) || { n: 0, fix: showsFix(m), ex: m.replace(/^Error: /, '') }; e.n++; ek.set(k, e); }
  const fixN = allNamed.filter(showsFix).length;
  md += `\n## Errors that name their line, by kind\n\n${allNamed.length} errors in ${ek.size} kinds; ${fixN} (${Math.round((100 * fixN) / allNamed.length)} %) show the expected form (an \`e.g.\`, a \`use\`/\`write\` hint or a key=value form).\n\n| kind | errors | shows the fix | example |\n|---|---:|:-:|---|\n${[...ek].sort((a, b) => b[1].n - a[1].n).slice(0, 25).map(([k, e]) => `| ${k.replace(/\|/g, '\\|').slice(0, 80)} | ${e.n} | ${e.fix ? 'yes' : '**no**'} | ${e.ex.replace(/\|/g, '\\|').slice(0, 90)} |`).join('\n')}\n`;
  md += `\n## Typos: did you mean\n\nEvery word that names something (command, key, word value, motion id, bare word) with two letters swapped, one per scene: ${ty.n} scenes. **${ty.named} (${Math.round((100 * ty.named) / ty.n)} %) name the word that was meant** (${ty.error} in the error, ${ty.warning} in a warning), and **\`tinyreel check --fix\` turns ${ty.restored} (${Math.round((100 * ty.restored) / ty.n)} %) back into the original scene** and ${ty.clean} more into another scene that compiles (a shape's own id misspelt: the fix renames its uses to match); ${ty.other} fail without naming it (nearly all a shape's own id misspelt: the lines that use it then fail with \`no object "ask"; did you mean "aks"?\`, the same pair the other way round); ${ty.silent} compile and say nothing (an id nothing uses, a colour such as \`fill=nnoe\`, a font).\n\n| missed | cases | example |\n|---|---:|---|\n${[...missed].sort((a, b) => b[1].length - a[1].length).map(([k, v]) => `| ${k} | ${v.length} | \`${v[0].replace(/\|/g, '\\|')}\` |`).join('\n')}\n`;
  if (process.argv.includes('--write')) writeFileSync('bench/FUZZ.md', md);
  console.log(md);
}
