#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
import { readFileSync, writeFileSync as fsWrite, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve, basename } from 'node:path';
import { fixScene } from '../src/near.js';
import { compile, voiceCache, loadStats, builtVoice, voiceTimes, parse, encodeTrack, trackToXml, xmlToModel, decodeModel, SR, HOP, toVtt, toChapters } from '../src/index.js';
import { selectVoice, readWav, writeWav, voicesDir } from '../src/node.js';

const HELP = `tinyreel — picture, motion, subtitles and sound in one SVG

  tinyreel build <scene.reel> [-o out.svg] [--preview] [--reuse old.svg] [--voice espeak|piper|none] [--lang tr] [--sr 22050]
                                          voice default: piper if TINYREEL_PIPER_MODEL is set, else espeak-ng, else none
  tinyreel check <scene.reel>...          parse and validate, print errors as "file:line: ..."
  tinyreel check --fix <scene.reel>...    first apply each "did you mean" fix in place (printed as file:line: old  →  new)
  tinyreel stats <out.svg> [--json]       size of picture, sound and player parts, repeats, bytes before first sound
  tinyreel audio <in.wav> [-o track.xml]  encode a WAV file as a codeaudio track
  tinyreel wav <in.svg> [-o out.wav]      decode the sound of a compiled SVG
  tinyreel vtt <in.svg> [-o out.vtt]      its subtitles as WebVTT (for an MP4 made from it); --chapters: its parts
  tinyreel tokens <file>...               token count (o200k_base if js-tiktoken is installed)
  tinyreel share <scene.reel>             playground link that carries the scene (nothing is uploaded)
  tinyreel voice                          which voice a build would use, and why`;

const argv = process.argv.slice(2), cmd = argv.shift();
const flag = (f) => { const i = argv.indexOf(f); if (i < 0) return false; argv.splice(i, 1); return true; };
// a flag's value: a flag given without one (last, or followed by another flag) is an error, not ignored
const opt = (f) => { const i = argv.indexOf(f); if (i < 0) return null; const v = argv[i + 1]; if (v === undefined || /^--?[a-z]/i.test(v)) throw new Error(`${f} needs a value (tinyreel --help)`); argv.splice(i, 2); return v; };
/** After the flags a command knows are taken: a flag left over is unknown; files are needed unless none are. */
const rest = (need = 1) => {
  const unknown = argv.find((a) => /^--?[a-z]/i.test(a));
  if (unknown) throw new Error(`unknown flag ${unknown} for "${cmd}" (tinyreel --help)`);
  if (argv.length < need) throw new Error(`${cmd} needs a file (tinyreel --help)`);
  return argv;
};
/** A compiled SVG's text, or an error that says the file is not one. */
const svgFile = (f) => { const t = readFileSync(f, 'utf8'); if (!/<svg\b/.test(t.slice(0, 4096))) throw new Error(`${f} is not a compiled SVG: build it first (tinyreel build scene.reel)`); return t; };
/** Writing out onto the input would destroy it. */
const notInput = (out, input) => { if (resolve(out) === resolve(input)) throw new Error(`the output ${out} is the input file; give another name with -o`); return out; };
const writeFileSync = (f, d) => { mkdirSync(dirname(resolve(f)), { recursive: true }); fsWrite(f, d); };
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml' };
const dataUri = (f) => `data:${MIME[f.split('.').pop().toLowerCase()] || 'application/octet-stream'};base64,${readFileSync(f).toString('base64')}`;
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

async function tokenizer() {
  try { const { getEncoding } = await import('js-tiktoken'); const e = getEncoding('o200k_base'); return { name: 'o200k_base', count: (s) => e.encode(s).length }; }
  catch { return { name: 'estimate (chars/4)', count: (s) => Math.ceil(s.length / 4) }; }
}

async function main() {
  if (cmd === 'build') {
    const out = opt('-o'), reuse = opt('--reuse'), preview = flag('--preview'), noVoice = flag('--no-voice'), want = opt('--voice'), lang = opt('--lang'), sr = opt('--sr'), file = rest()[0];
    if (sr != null && !(+sr >= 8000 && +sr <= 48000)) throw new Error(`--sr ${sr}: give a sample rate from 8000 to 48000, e.g. --sr 22050`);
    if (reuse && !existsSync(reuse)) throw new Error(`--reuse ${reuse}: no such file`);
    const src = readFileSync(file, 'utf8'), base = dirname(resolve(file)), v = selectVoice(noVoice ? 'none' : want || undefined);
    const old = reuse && existsSync(reuse) ? readFileSync(reuse, 'utf8') : null, kept = !want && v.name !== 'piper' && old && (builtVoice(old) || '').startsWith('piper:') && builtVoice(old);
    if (kept) Object.assign(v, { name: `reused ${kept}`, voice: null, defaultVoice: kept, voiceFor: () => kept }); // keep a Piper-voiced file Piper
    const r = await compile(src, {
      preview, lang: lang ?? undefined, sr: sr ? +sr : undefined,
      voice: v.voice, defaultVoice: v.defaultVoice, voiceFor: v.voiceFor,
      clip: async (name, o = {}) => readWav(resolve(base, name), o.sr),
      image: async (name) => dataUri(resolve(base, name)),
      shot: async (name) => readFileSync(resolve(base, name), 'utf8'),
      reuse: old ? voiceCache(old) : null,
    });
    const dest = notInput(out || (/\.reel$/.test(file) ? file.replace(/\.reel$/, `${lang ? `.${lang}` : ''}${preview ? '.preview.svg' : '.svg'}`) : `${file}.svg`), file);
    writeFileSync(dest, r.svg);
    r.warnings.forEach((w) => console.error(`${file}:${w.replace(/^line /, '')}`));
    (r.notes || []).forEach((n) => console.error(`${file}:${n.replace(/^line (\d+): /, '$1: note: ')}`));
    if (voiceTimes(r)) console.error(`${file}: ${voiceTimes(r)}`);
    const s = r.stats;
    console.log(`${dest}  ${kb(s.bytes)}  (picture ${kb(s.visualBytes)}, sound ${kb(s.audioBytes)} in ${s.tracks} tracks, player ${kb(s.runtimeBytes)}) from ${s.sourceBytes} B of .reel`);
    if (!preview && v.name === 'none' && !kept && !noVoice && !want && /^\s*say\b/m.test(src)) console.error('note: no voice engine found; voices left to the browser (apt install espeak-ng, or set TINYREEL_PIPER_MODEL)');
    else if (!preview && /^\s*say\b/m.test(src)) console.error(`voice: ${v.name}`);
  } else if (cmd === 'check') {
    let bad = 0;
    const fix = flag('--fix');
    rest();
    const stub = { voice: null, lint: true, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' };
    // --fix: apply every "did you mean" (errors and warnings), one at a time with a recheck, up to 20; write only when something changed
    if (fix) for (const f of argv) {
      const was = readFileSync(f, 'utf8');
      const { src: text, changes } = await fixScene(was, async (t) => { try { return (await compile(t, stub)).warnings; } catch (e) { return [String(e.message)]; } });
      for (const c of changes) console.log(`${f}:${c.line}: ${c.from}  →  ${c.to}`);
      if (text !== was) fsWrite(f, text);
    }
    for (const f of argv) {
      try { const a = parse(readFileSync(f, 'utf8')); await compile(readFileSync(f, 'utf8'), { voice: null, clip: async () => new Float32Array(1), image: async () => 'data:,', shot: async () => '<svg viewBox="0 0 1 1" data-fps="1"><g class="f"></g></svg>' }); console.log(`${f}: ok (${a.objects.length} objects, ${a.motions.length} motions, ${a.sounds.length} sounds)`); }
      catch (e) { bad++; console.log(`${f}:${String(e.message).replace(/^line /, '')}`); }
    }
    process.exitCode = bad ? 1 : 0;
  } else if (cmd === 'stats') {
    const json = flag('--json');
    rest();
    const svg = svgFile(argv[0]), m = xmlToModel(svg);
    const part = (re) => (svg.match(re) || [''])[0].length;
    if (json) {
      const l = loadStats(svg);
      console.log(JSON.stringify({ file: argv[0], bytes: svg.length, pictureBytes: part(/<style>[\s\S]*?(?=<audio-code|<script|<\/svg>)/), soundBytes: part(/<audio-code[\s\S]*?<\/audio-code>/), playerBytes: part(/<script>[\s\S]*?<\/script>/), tracks: m ? m.tracks.length : 0, seconds: m ? +(m.samples / SR).toFixed(1) : 0, repeats: l.repeats, repeatSavedBytes: l.saved, firstSoundBytes: l.firstSound }));
      return;
    }
    console.log(`${argv[0]}: ${kb(svg.length)} total`);
    console.log(`  picture+motion ${kb(part(/<style>[\s\S]*?(?=<audio-code|<script|<\/svg>)/))}`);
    console.log(`  sound          ${kb(part(/<audio-code[\s\S]*?<\/audio-code>/))}${m ? `  ${m.tracks.length} tracks, ${(m.samples / SR).toFixed(1)} s` : ''}`);
    console.log(`  player         ${kb(part(/<script>[\s\S]*?<\/script>/))}`);
    const l = loadStats(svg);
    console.log(`  repeats        ${l.repeats} tracks written once (same=), saving ${kb(l.saved)}`);
    console.log(l.firstSound === null ? '  no sound' : `  first sound after ${kb(l.firstSound)} of the file`);
  } else if (cmd === 'audio') {
    const out = opt('-o');
    rest();
    if (out) notInput(out, argv[0]);
    const pcm = readWav(argv[0]), tr = encodeTrack(pcm), xml = trackToXml(tr, { id: basename(argv[0]).replace(/\W+/g, '_'), kind: 'clip', at: '0.000s' });
    if (out) writeFileSync(out, xml + '\n'); else process.stdout.write(xml + '\n');
    console.error(`${argv[0]}: ${(pcm.length / SR).toFixed(2)} s -> ${kb(xml.length)} (${tr.frames} frames of ${HOP} samples)`);
  } else if (cmd === 'vtt') {
    const chapters = flag('--chapters'), out = opt('-o');
    rest();
    const svg = svgFile(argv[0]), vtt = chapters ? toChapters(svg) : toVtt(svg);
    if (vtt === null) { console.error(`${argv[0]}: no parts, so no chapters`); process.exit(1); }
    if (out) { writeFileSync(out, vtt); console.error(`${out}: ${(vtt.match(/ --> /g) || []).length} cues`); } else process.stdout.write(vtt);
  } else if (cmd === 'voice') {
    const v = selectVoice(opt('--voice') || undefined);
    console.log(`voice: ${v.name}${v.model ? ` (${v.model})` : ''}\nwhy: ${v.why}`);
    if (v.name !== 'piper') console.log(`for a neural voice: put a Piper voice (.onnx and its .onnx.json) in ${voicesDir() || 'a folder named by TINYREEL_VOICES'}, with the piper binary on PATH`);
  } else if (cmd === 'wav') {
    const o = opt('-o');
    rest();
    const out = notInput(o || (/\.svg$/.test(argv[0]) ? argv[0].replace(/\.svg$/, '.wav') : `${argv[0]}.wav`), argv[0]), m = xmlToModel(svgFile(argv[0]));
    if (!m) throw new Error('no <audio-code> in this file');
    writeWav(out, decodeModel(m));
    console.log(out);
  } else if (cmd === 'tokens') {
    rest();
    const t = await tokenizer();
    for (const f of argv) { const s = readFileSync(f, 'utf8'); console.log(`${f}: ${t.count(s)} tokens, ${s.split('\n').length} lines [${t.name}]`); }
  } else if (cmd === 'share') {
    rest();
    const { shareLink } = await import('../tools/share.mjs');
    for (const f of argv) console.log(shareLink(readFileSync(f, 'utf8')));
  } else {
    console.log(HELP);
    process.exitCode = cmd && cmd !== 'help' && cmd !== '--help' ? 1 : 0;
  }
}

main().catch((e) => { console.error(`error: ${e.message}`); process.exitCode = 1; });
