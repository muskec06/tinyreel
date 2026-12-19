// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// .reel parser: one command per line, "#" comments. Errors are "line N: ...".

import { didYouMean } from './near.js';

export const SHAPES = ['rect', 'circle', 'ellipse', 'line', 'path', 'poly', 'text', 'code', 'icon', 'image', 'shot', 'chart', 'row'];
export const MOTIONS = ['move', 'fade', 'scale', 'spin', 'color', 'pulse', 'draw', 'show', 'hide', 'type', 'count', 'words', 'follow'];
export const SOUNDS = ['say', 'sfx', 'tone', 'notes', 'drums', 'clip'];
export const COMMANDS = ['reel', 'part', ...SHAPES, ...MOTIONS, ...SOUNDS, 'sub'];
/** Keys whose value is one of a few words: another value is a lint warning (the drawing falls back to the default). */
export const VALUES = { anchor: ['start', 'middle', 'end'], cap: ['butt', 'round', 'square'], join: ['miter', 'round', 'bevel'], sub: ['dark', 'light', 'words'] };
/** Every key= the compiler reads; others (except the scene's languages) are a lint warning. */
export const KEYS = ['anchor', 'at', 'audio', 'axis', 'bg', 'bpm', 'cap', 'cursor', 'dash', 'ease', 'every', 'fill', 'fit', 'font', 'from', 'in', 'join', 'labels', 'lang', 'langs', 'lh', 'loop', 'min', 'nosub', 'op', 'origin', 'path', 'period', 'pop', 'poster', 'prop', 'r', 'rate', 'repeat', 'size', 'stagger', 'step', 'steps', 'stroke', 'sub', 'swing', 'title', 'to', 'trend', 'values', 'voice', 'vol', 'wave', 'weight', 'width'];
/** One line that compiles, per command: error messages show it as the expected form. */
export const EXAMPLE = {
  rect: 'rect box 20,20 120x60 fill=#38bdf8', circle: 'circle dot 160,90 20 fill=#f43f5e', ellipse: 'ellipse e 160,90 60,30',
  line: 'line l 20,90 300,90 stroke=#ffffff', path: 'path p "M20 90 L300 90" stroke=#ffffff', poly: 'poly tri 20,150 80,40 140,150',
  text: 'text t 160,40 "Hello"', code: 'code c 20,20 "let x = 1"', icon: 'icon i 160,90 star size=48', image: 'image img 20,20 120x80 logo.png',
  shot: 'shot s 20,20 320x180 atom.shot.svg', chart: 'chart q 20,20 280x140 bars 1,2,3', row: 'row a 20,140 36x46 labels=2,5,8',
  move: 'move box 0s..1s to=100,0', fade: 'fade box 0s..0.5s', scale: 'scale box 0s..0.5s 0..1', spin: 'spin box 0s..2s 360',
  color: 'color box 1s..2s #38bdf8>#f43f5e', pulse: 'pulse box 0s..3s period=0.8s', draw: 'draw p 0s..1s', show: 'show box 1s', hide: 'hide box 2s',
  type: 'type c 0s..2s', count: 'count t 0s..2s 0..100', words: 'words t 0s..2s "one,two,three"', follow: 'follow ball 0s..2s path=road',
  say: 'say 0.5s "Hello."', sfx: 'sfx 1s click', tone: 'tone 1s C4+E4+G4 0.5s', notes: 'notes 1s C5,E5,G5 0.2s', drums: 'drums 0s..2s "khsh" bpm=120', clip: 'clip 0s intro.wav',
  sub: 'sub 1s..3s "A caption"',
};

function tokenize(line, ln) {
  const out = [];
  const re = /\s*(?:([\w.-]+)=)?(?:"((?:[^"\\]|\\.)*)"|(\S+))/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[0].trim() === '') break;
    const val = m[2] !== undefined ? m[2].replace(/\\"/g, '"') : m[3];
    out.push(m[1] ? { key: m[1], val } : { val, quoted: m[2] !== undefined });
  }
  if (/"/.test(line) && (line.match(/(?<!\\)"/g) || []).length % 2) throw new Error(`line ${ln}: unclosed quote: text goes between two quotes, e.g. text t 160,40 "Hello"`);
  return out;
}

export const num = (s, ln, what = 'number') => {
  const v = parseFloat(String(s).replace(/s$/, ''));
  if (!Number.isFinite(v)) throw new Error(`line ${ln}: bad ${what} "${s}", e.g. ${{ time: '1.5s', duration: '8s', length: '8s' }[what] ?? '12'}`);
  return v;
};
export const pair = (s, ln, sep = ',') => {
  const p = String(s).split(sep);
  if (p.length !== 2) throw new Error(`line ${ln}: expected a${sep === 'x' ? ' WxH size, e.g. 120x60' : 'n x,y pair, e.g. 120,80'}, got "${s}"`);
  return p.map((v) => num(v, ln));
};
export const span = (s, ln) => {
  const p = String(s).split('..');
  if (p.length !== 2) throw new Error(`line ${ln}: expected a time span like 1s..2.5s, got "${s}"`);
  return p.map((v) => num(v, ln, 'time'));
};

// "# note" (hash + space, or a lone hash) starts a comment outside quotes; "#fff" is a color.
function stripComment(s) {
  let q = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '"' && s[i - 1] !== '\\') q = !q;
    else if (!q && s[i] === '#' && (i === 0 || /\s/.test(s[i - 1])) && (i + 1 === s.length || /\s/.test(s[i + 1]))) return s.slice(0, i);
  }
  return s;
}

const r6 = (v) => +v.toFixed(6);
const TRANSITIONS = ['fade', 'slide', 'wipe'];
const r1 = (v) => +v.toFixed(1);

/**
 * `chart id x,y WxH bars|line 12,18,9 labels=A,B,C values=1.2k,… fill=`: plain shapes inside the chart's group.
 * Bars are `id-1..n` (scale grows them from the base), line charts get `id-line` and dots `id-1..n`;
 * labels `id-l1..n`, values `id-v1..n` (`values=none` hides them), baseline `id-axis`.
 * `trend=#color` (bars): a dashed `id-trend` path over the bar tops, above the values, so it moves when the data does.
 */
function chartParts(id, pos, kw, ln) {
  const [x, y] = pair(pos[0], ln), [w, h] = pair(pos[1], ln, 'x'), type = pos[2], raw = String(pos[3] ?? '');
  if (type !== 'bars' && type !== 'line') throw new Error(`line ${ln}: chart needs "bars" or "line", e.g. chart ${id} 60,60 520x240 bars 12,18,9`);
  // `bars 1000/350/53,…`: each bar in parts, bottom to top, on one scale (parts id-1, id-1b, id-1c…; fill=#a,#b,#c)
  const parts = raw.split(',').map((v) => v.split('/').map((x) => num(x, ln, 'chart value'))), k = parts[0].length;
  if (k > 1 && type !== 'bars') throw new Error(`line ${ln}: values in parts (a/b) are for bars charts`);
  parts.forEach((q, i) => { if (q.length !== k) throw new Error(`line ${ln}: bar ${i + 1} has ${q.length} parts but bar 1 has ${k}; give every bar the same number, e.g. 3/1,2/2`); });
  const data = parts.map((q) => q.reduce((a, b) => a + b, 0));
  const n = data.length, max = Math.max(...data, 0) || 1, labels = kw.labels ? String(kw.labels).split(',') : [];
  const shown = kw.values === 'none' ? [] : kw.values ? String(kw.values).split(',') : data.map(String);
  const color = kw.fill ?? '#3b82f6', slot = w / n, base = y + h - (labels.length ? 26 : 0), top = y + 24;
  const cx = (i) => r1(x + slot * (i + 0.5)), cy = (v) => r1(base - (Math.max(0, v) / max) * (base - top));
  const out = [], add = (kind, sub, args, k) => out.push({ kind, id: `${id}-${sub}`, args, kw: { in: id, ...k }, ln });
  add('line', 'axis', [`${x},${base}`, `${x + w},${base}`], { stroke: kw.stroke && type === 'bars' ? kw.stroke : '#30363d', width: 2 });
  if (type === 'line') add('path', 'line', [data.map((v, i) => `${i ? 'L' : 'M'}${cx(i)} ${cy(v)}`).join(' ')], { stroke: kw.stroke ?? color, width: 3, fill: 'none', join: 'round', cap: 'round' });
  const bw = r1(slot * 0.6);
  data.forEach((v, i) => {
    if (type === 'bars' && k > 1) {
      const fills = String(color).split(',');
      let below = 0;
      parts[i].forEach((q, j) => {
        const foot = cy(below), head = cy(below + q);
        add('rect', `${i + 1}${j ? String.fromCharCode(97 + j) : ''}`, [`${r1(cx(i) - bw / 2)},${head}`, `${bw}x${r1(foot - head)}`], { fill: fills[j] ?? fills[fills.length - 1], r: kw.r ?? 4, _origin: `${cx(i)},${foot}`, _axis: 'y' });
        below += q;
      });
    } else if (type === 'bars') add('rect', `${i + 1}`, [`${r1(cx(i) - bw / 2)},${cy(v)}`, `${bw}x${r1(base - cy(v))}`], { fill: color, r: kw.r ?? 4, _origin: `${cx(i)},${base}`, _axis: 'y' });
    else add('circle', `${i + 1}`, [`${cx(i)},${cy(v)}`, '5'], { fill: color });
    if (labels[i] !== undefined) add('text', `l${i + 1}`, [`${cx(i)},${y + h - 6}`, labels[i]], { size: kw.size ?? 14, fill: '#8b949e' });
    if (shown[i] !== undefined) add('text', `v${i + 1}`, [`${cx(i)},${r1(cy(v) - 9)}`, shown[i]], { size: kw.size ?? 14, weight: 600, fill: '#e6edf3' });
  });
  if (kw.trend !== undefined) {
    if (type !== 'bars') throw new Error(`line ${ln}: trend= is for bars charts (a line chart is its own trend)`);
    const lift = shown.length ? 30 : 12;
    add('path', 'trend', [data.map((v, i) => `${i ? 'L' : 'M'}${cx(i)} ${r1(cy(v) - lift)}`).join(' ')], { stroke: String(kw.trend), width: 2, dash: '6,6', fill: 'none', join: 'round', cap: 'round' });
  }
  return out;
}

/**
 * `row id x,y WxH labels=2,5,8 [gap=4 r= fill= stroke= size= text=]`: equal boxes of WxH left to right inside the row's
 * group, `id-1..n`, each with its label centered inside it (so a box's motion moves its label); `n=5` for empty boxes.
 */
function rowParts(id, pos, kw, ln) {
  const [x, y] = pair(pos[0], ln), [w, h] = pair(pos[1], ln, 'x');
  const labels = kw.labels !== undefined ? String(kw.labels).split(',') : [], n = kw.n !== undefined ? num(kw.n, ln, 'n') : labels.length;
  if (!(n >= 1) || n !== Math.floor(n)) throw new Error(`line ${ln}: row needs labels=a,b,c or n=5 (the number of boxes), e.g. row ${id} 20,140 36x46 labels=2,5,8`);
  if (kw.n !== undefined && labels.length && labels.length !== n) throw new Error(`line ${ln}: row has n=${n} but ${labels.length} labels; give one of them`);
  const gap = kw.gap !== undefined ? num(kw.gap, ln, 'gap') : 4, size = kw.size ?? 16, out = [];
  for (let i = 0; i < n; i++) {
    const bx = r1(x + i * (w + gap)), k = { in: id, fill: kw.fill ?? '#1d2b4a', r: kw.r ?? 6 };
    if (kw.stroke !== undefined) { k.stroke = kw.stroke; k.width = kw.width ?? 2; }
    out.push({ kind: 'rect', id: `${id}-${i + 1}`, args: [`${bx},${y}`, `${w}x${h}`], kw: k, ln });
    if (labels[i] !== undefined && labels[i] !== '') out.push({ kind: 'text', id: `${id}-l${i + 1}`, args: [`${r1(bx + w / 2)},${r1(y + h / 2 + size * 0.35)}`, labels[i]], kw: { in: `${id}-${i + 1}`, size, fill: kw.text ?? '#ffffff', ...(kw.font ? { font: kw.font } : {}) }, ln });
  }
  return out;
}

/**
 * Parts whose times were written from the reel's start (phase 156): some time is past the part's length, and every
 * time in the part (spans, cue lists, sounds, subtitles, at=; never `say +…`) lies inside the part when read from the
 * reel's start. Returns Map(part index -> "first..last"). A rough pre-pass: lines it cannot read are left to parse().
 */
function wholeReelParts(src) {
  const out = new Map(), times = [];
  let t0 = 0, len = null, k = -1;
  const close = () => {
    if (k > 0 && times.length && times.some((t) => t > len + 1e-6) && times.every((t) => t >= t0 - 1e-6 && t <= t0 + len + 1e-6)) out.set(k, `${Math.min(...times)}s..${Math.max(...times)}s`);
    times.length = 0;
  };
  const read = (v) => { for (const x of String(v ?? '').split(/\.\.|,/)) { const n = /^(\d+(?:\.\d+)?)s?$/.exec(x.trim()); if (n) times.push(+n[1]); } };
  for (const raw of src.split(/\r?\n/)) {
    const line = stripComment(raw).trim();
    if (!line) continue;
    let toks;
    try { toks = tokenize(line, 0); } catch { continue; }
    const cmd = toks[0].val, pos = toks.slice(1).filter((t) => !t.key).map((t) => t.val), kw = Object.fromEntries(toks.slice(1).filter((t) => t.key).map((t) => [t.key, t.val]));
    if (cmd === 'part') {
      const n = parseFloat(pos[0]);
      if (!(n > 0)) return out;
      close();
      if (len !== null) t0 += len;
      len = n; k++;
    } else if (k < 0) continue;
    else if (MOTIONS.includes(cmd)) read(pos[1]);
    else if (SOUNDS.includes(cmd)) { if (!String(pos[0]).startsWith('+')) read(/^\d/.test(String(pos[0])) ? pos[0] : pos[1]); }
    else if (cmd === 'sub') read(pos[0]);
    else if (SHAPES.includes(cmd) && kw.at !== undefined) read(kw.at);
  }
  close();
  return out;
}

/** Parse .reel source into { scene, objects, motions, sounds, subs, parts, warnings }. */
export function parse(src) {
  let scene = null, part = null;
  const objects = [], motions = [], sounds = [], subs = [], ids = new Set(), parts = [], warnings = [];
  const alias = new Map(), owner = new Map(); // id as written -> id in the output; output id -> its part (null: shared)
  // Inside a part every time is local: shift it by the part's start and warn when it runs past the part's end.
  const notes = [], whole = wholeReelParts(src);
  // a part whose times were all written from the reel's start (phase 156) is read that way, with a note
  const local = (t, ln) => {
    if (!part) return t;
    if (whole.has(parts.length - 1)) {
      if (!part.noted) part.noted = notes.push(`line ${part.ln}: part "${part.name}" starts at ${part.t0}s and its times were written from the reel's start (${whole.get(parts.length - 1)}); they are read that way. In a part, times start at 0`);
      t = r6(t - part.t0);
    }
    if (t > part.len + 1e-6 && !warnings.at(-1)?.startsWith(`line ${ln}:`)) warnings.push(`line ${ln}: ${t}s is after the end of part "${part.name}" (${part.len}s long)${t >= part.t0 - 1e-6 && t <= part.t0 + part.len + 1e-6 ? `; times in a part start at 0 at the part's start, so did you mean ${r6(t - part.t0)}s?` : ''}`);
    return r6(t + part.t0);
  };
  // `part … in=fade|slide|wipe`: the part's own shapes come in over 0.4 s (wipe: a cover in the background colour slides away)
  const closePart = () => {
    if (!part?.in) return;
    const T = (a, b) => `${r6(part.t0 + a)}s..${r6(part.t0 + b)}s`, add = (kind, id, args, kw = {}) => motions.push({ kind, id, args, kw, ln: part.ln, part: true });
    if (part.in === 'wipe') {
      const id = `_part${parts.length}_wipe`;
      if (ids.has(id)) throw new Error(`line ${part.ln}: id "${id}" is taken by the wipe`);
      ids.add(id); part.ids.push(id);
      objects.push({ kind: 'rect', id, args: ['0,0', `${scene.w}x${scene.h}`], kw: { fill: scene.bg }, ln: part.ln });
      add('move', id, [T(0, 0.5)], { to: `${scene.w},0`, ease: 'inout' });
    } else for (const id of part.tops) {
      add('fade', id, [T(0, 0.4)]);
      if (part.in === 'slide') add('move', id, [T(0, 0.4)], { from: `${Math.round(scene.w / 10)},0` });
    }
  };
  // a span, a list of times (`words id 4.2s,7.5s`, phase 150) or one time
  const shift = (s, ln) => (!part ? s : String(s).includes('..') ? span(s, ln).map((t) => `${local(t, ln)}s`).join('..') : String(s).split(',').map((x) => `${local(num(x, ln, 'time'), ln)}s`).join(','));
  src.split(/\r?\n/).forEach((raw, i) => {
    const ln = i + 1, line = stripComment(raw).trim();
    if (!line) return;
    const toks = tokenize(line, ln), cmd = toks[0].val, pos = [], kw = {};
    for (const t of toks.slice(1)) (t.key ? (kw[t.key] = t.val) : pos.push(t.val));
    for (const k of Object.keys(kw)) if (!KEYS.includes(k) && !(scene?.langs ?? []).includes(k) && k !== (scene?.lang ?? 'en') && !(cmd === 'reel' && /^[a-z]{2}$/.test(k)))
      warnings.push(`line ${ln}: unknown key ${k}= (ignored)${didYouMean(k, KEYS)}`);
    for (const [k, ok] of Object.entries(VALUES)) for (const v of kw[k] === undefined ? [] : String(kw[k]).split(k === 'sub' ? ',' : /$^/))
      if (!ok.includes(v)) warnings.push(`line ${ln}: ${k}=${v} is not one of ${ok.join(', ')} (ignored)${didYouMean(v, ok)}`);
    const need = (n, usage) => { if (pos.length < n) throw new Error(`line ${ln}: ${cmd} needs ${usage}${EXAMPLE[cmd] ? `, e.g. ${EXAMPLE[cmd]}` : ''}`); };
    if (cmd === 'reel') {
      need(2, 'WxH and a duration, e.g. reel 640x360 6s');
      const [w, h] = pair(pos[0], ln, 'x');
      if (pos[1] !== 'auto' && !(num(pos[1], ln, 'duration') > 0)) throw new Error(`line ${ln}: the reel needs a length above 0, e.g. reel ${w}x${h} 8s (or auto with parts)`);
      scene = { w, h, dur: pos[1] === 'auto' ? 'auto' : num(pos[1], ln, 'duration'), bg: kw.bg ?? '#0e1726', font: kw.font ?? 'system-ui, sans-serif', poster: kw.poster !== undefined ? num(kw.poster, ln) : null, sub: String(kw.sub ?? '').split(',').includes('dark') ? 'dark' : 'light', words: String(kw.sub ?? '').split(',').includes('words'), audio: kw.audio ?? 'speech', lang: kw.lang ?? 'en', langs: kw.langs ? String(kw.langs).split(',') : [], title: kw.title ?? null, ln };
    } else if (cmd === 'part') {
      need(1, 'a length, e.g. part 8s intro');
      if (kw.in !== undefined && !TRANSITIONS.includes(kw.in)) throw new Error(`line ${ln}: part in=${kw.in}${didYouMean(kw.in, TRANSITIONS)}: use ${TRANSITIONS.join(', ')}`);
      closePart();
      const t0 = part ? r6(part.t0 + part.len) : 0;
      part = { t0, len: num(pos[0], ln, 'length'), name: pos[1] ?? `${parts.length + 1}`, ln, ids: [], tops: [], in: kw.in };
      parts.push(part);
    } else if (SHAPES.includes(cmd)) {
      need(2, 'an id and a position');
      const u = pos[0];
      if (!/^[A-Za-z_][\w-]*$/.test(u)) throw new Error(`line ${ln}: bad id "${u}": an id is a word written before the position, e.g. ${EXAMPLE[cmd]}`);
      // an id from an earlier part may be used again in a later part: it names the new shape from here on
      let id = u;
      if (ids.has(alias.get(u) ?? u)) {
        const prev = owner.get(alias.get(u) ?? u);
        if (!part || !prev || prev === part) throw new Error(`line ${ln}: duplicate id "${u}": line ${objects.find((o) => o.id === (alias.get(u) ?? u))?.ln ?? '?'} already has it; give each shape its own id, e.g. ${u}2`);
        id = `${u}__${parts.length}`;
      }
      alias.set(u, id); owner.set(id, part); ids.add(id);
      if (kw.in) kw.in = alias.get(kw.in) ?? kw.in;
      if (kw.in && !ids.has(kw.in)) throw new Error(`line ${ln}: in=${kw.in} must name an earlier object${didYouMean(kw.in, [...ids].filter((i) => !i.startsWith('_')))}`);
      if (part) { part.ids.push(id); if (!kw.in) part.tops.push(id); if (kw.at !== undefined) kw.at = shift(kw.at, ln); }
      objects.push({ kind: cmd, id, args: pos.slice(1), kw, ln });
      if (cmd === 'chart' || cmd === 'row') for (const c of (cmd === 'chart' ? chartParts : rowParts)(id, pos.slice(1), kw, ln)) {
        if (ids.has(c.id)) throw new Error(`line ${ln}: duplicate id "${c.id}" (${cmd} parts are ${u}-1, ${u}-l1${cmd === 'chart' ? `, ${u}-v1, ${u}-axis` : ''})`);
        alias.set(u + c.id.slice(id.length), c.id); owner.set(c.id, part); ids.add(c.id); objects.push(c);
      }
    } else if (MOTIONS.includes(cmd)) {
      need(2, 'an id and a time');
      if (String(pos[1]).includes('..')) {
        const [t0, t1] = span(pos[1], ln);
        if (t1 < t0) throw new Error(`line ${ln}: ${pos[1]} ends before it starts; a span is start..end (${r6(t0)}s..${r6(t0 + 1)}s lasts 1 s)`);
      }
      // `fade a,b,c 0s..0.5s stagger=0.2`: one line for many ids, each next one later by stagger
      const list = String(pos[0]).split(','), st = kw.stagger !== undefined ? num(kw.stagger, ln, 'stagger') : 0;
      if (kw.stagger !== undefined) delete kw.stagger;
      list.forEach((u, k) => {
        let t = pos[1];
        if (k && st) t = String(t).includes('..') ? span(t, ln).map((v) => `${r6(v + k * st)}s`).join('..') : `${r6(num(t, ln, 'time') + k * st)}s`;
        if (part) t = shift(t, ln);
        motions.push({ kind: cmd, id: alias.get(u) ?? u, args: [t, ...pos.slice(2)], kw: list.length > 1 ? { ...kw } : kw, ln });
      });
    } else if (SOUNDS.includes(cmd)) {
      if (/^\d/.test(String(pos[1] ?? '')) && !/^\d/.test(String(pos[0] ?? '')) && cmd !== 'say') pos.splice(0, 2, pos[1], pos[0]); // "sfx click 1s" -> "sfx 1s click"
      if (cmd === 'say' && pos.length === 1 && typeof kw[scene?.lang ?? 'en'] === 'string') pos.push(kw[scene?.lang ?? 'en']); // say 1s en="…"
      need(2, 'a start time and an argument');
      // say +0.3s: 0.3 s after the voice before ends (worked out when the voices are made); never before its part
      if (cmd === 'say' && /^\+/.test(String(pos[0]))) { sounds.push({ kind: cmd, at: part ? part.t0 : 0, after: num(String(pos[0]).slice(1), ln, 'time'), until: null, args: pos.slice(1), kw, ln }); return; }
      const [at, until] = cmd === 'drums' && String(pos[0]).includes('..') ? span(shift(pos[0], ln), ln) : [num(shift(pos[0], ln), ln, 'time'), null];
      sounds.push({ kind: cmd, at, until, args: pos.slice(1), kw, ln });
    } else if (cmd === 'sub') {
      need(2, 'a time span and a "text"');
      const [t0, t1] = span(shift(pos[0], ln), ln);
      subs.push({ t0, t1, text: pos[1], kw, ln });
    } else {
      throw new Error(`line ${ln}: unknown command "${cmd}"${didYouMean(cmd, COMMANDS)}`);
    }
  });
  if (!scene) throw new Error('line 1: a scene must start with "reel WxH duration"');
  closePart();
  const end = parts.length ? r6(part.t0 + part.len) : 0;
  if (scene.dur === 'auto') {
    if (!parts.length) throw new Error(`line ${scene.ln}: duration "auto" needs part lines, e.g. part 8s intro`);
    scene.dur = end;
  } else if (end > scene.dur + 1e-6) warnings.push(`line ${parts.at(-1).ln}: parts end at ${end}s, after the reel (${scene.dur}s); use "reel ${scene.w}x${scene.h} auto"`);
  // Shapes declared inside a part are shown only during that part; declare a shape before the first part to keep it.
  for (const p of parts) for (const id of p.ids) {
    if (p.t0 > 0) motions.push({ kind: 'show', id, args: [`${p.t0}s`], kw: {}, ln: p.ln, part: true });
    if (p !== parts.at(-1) || p.t0 + p.len < scene.dur - 1e-6) motions.push({ kind: 'hide', id, args: [`${r6(p.t0 + p.len)}s`], kw: {}, ln: p.ln, part: true });
  }
  for (const m of motions) if (!ids.has(m.id)) throw new Error(`line ${m.ln}: no object "${m.id}"${didYouMean(m.id, [...ids].filter((i) => !i.startsWith('_')))}${didYouMean(m.id, [...ids].filter((i) => !i.startsWith('_'))) ? ' Or' : ':'} write the shape first, e.g. rect ${/^[A-Za-z_][\w-]*$/.test(m.id) ? m.id : 'box'} 20,20 120x60${ids.size ? ` (ids so far: ${[...ids].filter((i) => !i.startsWith('_')).slice(0, 8).join(', ')})` : ''}`);
  return { scene, objects, motions, sounds, subs, parts, warnings, notes };
}
