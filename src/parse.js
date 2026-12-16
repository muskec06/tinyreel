// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// .reel parser: one command per line, "#" comments. Errors are "line N: ...".

export const SHAPES = ['rect', 'circle', 'ellipse', 'line', 'path', 'poly', 'text', 'code', 'icon', 'image', 'shot'];
export const MOTIONS = ['move', 'fade', 'scale', 'spin', 'color', 'pulse', 'draw', 'show', 'hide', 'type'];
export const SOUNDS = ['say', 'sfx', 'tone', 'notes', 'drums', 'clip'];

function tokenize(line, ln) {
  const out = [];
  const re = /\s*(?:([\w.-]+)=)?(?:"((?:[^"\\]|\\.)*)"|(\S+))/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[0].trim() === '') break;
    const val = m[2] !== undefined ? m[2].replace(/\\"/g, '"') : m[3];
    out.push(m[1] ? { key: m[1], val } : { val, quoted: m[2] !== undefined });
  }
  if (/"/.test(line) && (line.match(/(?<!\\)"/g) || []).length % 2) throw new Error(`line ${ln}: unclosed quote`);
  return out;
}

export const num = (s, ln, what = 'number') => {
  const v = parseFloat(String(s).replace(/s$/, ''));
  if (!Number.isFinite(v)) throw new Error(`line ${ln}: bad ${what} "${s}"`);
  return v;
};
export const pair = (s, ln, sep = ',') => {
  const p = String(s).split(sep);
  if (p.length !== 2) throw new Error(`line ${ln}: expected a${sep === 'x' ? ' WxH size' : 'n x,y pair'}, got "${s}"`);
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

/** Parse .reel source into { scene, objects, motions, sounds, subs, parts, warnings }. */
export function parse(src) {
  let scene = null, part = null;
  const objects = [], motions = [], sounds = [], subs = [], ids = new Set(), parts = [], warnings = [];
  // Inside a part every time is local: shift it by the part's start and warn when it runs past the part's end.
  const local = (t, ln) => {
    if (!part) return t;
    if (t > part.len + 1e-6 && !warnings.at(-1)?.startsWith(`line ${ln}:`)) warnings.push(`line ${ln}: ${t}s is after the end of part "${part.name}" (${part.len}s long)`);
    return r6(t + part.t0);
  };
  const shift = (s, ln) => (!part ? s : String(s).includes('..') ? span(s, ln).map((t) => `${local(t, ln)}s`).join('..') : `${local(num(s, ln, 'time'), ln)}s`);
  src.split(/\r?\n/).forEach((raw, i) => {
    const ln = i + 1, line = stripComment(raw).trim();
    if (!line) return;
    const toks = tokenize(line, ln), cmd = toks[0].val, pos = [], kw = {};
    for (const t of toks.slice(1)) (t.key ? (kw[t.key] = t.val) : pos.push(t.val));
    const need = (n, usage) => { if (pos.length < n) throw new Error(`line ${ln}: ${cmd} needs ${usage}`); };
    if (cmd === 'reel') {
      need(2, 'WxH and a duration, e.g. reel 640x360 6s');
      const [w, h] = pair(pos[0], ln, 'x');
      scene = { w, h, dur: pos[1] === 'auto' ? 'auto' : num(pos[1], ln, 'duration'), bg: kw.bg ?? '#0e1726', font: kw.font ?? 'system-ui, sans-serif', poster: kw.poster !== undefined ? num(kw.poster, ln) : null, sub: kw.sub === 'dark' ? 'dark' : 'light', audio: kw.audio ?? 'speech', lang: kw.lang ?? 'en', langs: kw.langs ? String(kw.langs).split(',') : [], ln };
    } else if (cmd === 'part') {
      need(1, 'a length, e.g. part 8s intro');
      const t0 = part ? r6(part.t0 + part.len) : 0;
      part = { t0, len: num(pos[0], ln, 'length'), name: pos[1] ?? `${parts.length + 1}`, ln, ids: [] };
      parts.push(part);
    } else if (SHAPES.includes(cmd)) {
      need(2, 'an id and a position');
      if (ids.has(pos[0])) throw new Error(`line ${ln}: duplicate id "${pos[0]}"`);
      if (!/^[A-Za-z_][\w-]*$/.test(pos[0])) throw new Error(`line ${ln}: bad id "${pos[0]}"`);
      ids.add(pos[0]);
      if (kw.in && !ids.has(kw.in)) throw new Error(`line ${ln}: in=${kw.in} must name an earlier object`);
      if (part) { part.ids.push(pos[0]); if (kw.at !== undefined) kw.at = shift(kw.at, ln); }
      objects.push({ kind: cmd, id: pos[0], args: pos.slice(1), kw, ln });
    } else if (MOTIONS.includes(cmd)) {
      need(2, 'an id and a time');
      if (part) pos[1] = shift(pos[1], ln);
      motions.push({ kind: cmd, id: pos[0], args: pos.slice(1), kw, ln });
    } else if (SOUNDS.includes(cmd)) {
      if (/^\d/.test(String(pos[1] ?? '')) && !/^\d/.test(String(pos[0] ?? '')) && cmd !== 'say') pos.splice(0, 2, pos[1], pos[0]); // "sfx click 1s" -> "sfx 1s click"
      if (cmd === 'say' && pos.length === 1 && typeof kw[scene?.lang ?? 'en'] === 'string') pos.push(kw[scene?.lang ?? 'en']); // say 1s en="…"
      need(2, 'a start time and an argument');
      const [at, until] = cmd === 'drums' && String(pos[0]).includes('..') ? span(shift(pos[0], ln), ln) : [num(shift(pos[0], ln), ln, 'time'), null];
      sounds.push({ kind: cmd, at, until, args: pos.slice(1), kw, ln });
    } else if (cmd === 'sub') {
      need(2, 'a time span and a "text"');
      const [t0, t1] = span(shift(pos[0], ln), ln);
      subs.push({ t0, t1, text: pos[1], kw, ln });
    } else {
      throw new Error(`line ${ln}: unknown command "${cmd}"`);
    }
  });
  if (!scene) throw new Error('line 1: a scene must start with "reel WxH duration"');
  const end = parts.length ? r6(part.t0 + part.len) : 0;
  if (scene.dur === 'auto') {
    if (!parts.length) throw new Error(`line ${scene.ln}: duration "auto" needs part lines, e.g. part 8s intro`);
    scene.dur = end;
  } else if (end > scene.dur + 1e-6) warnings.push(`line ${parts.at(-1).ln}: parts end at ${end}s, after the reel (${scene.dur}s); use "reel ${scene.w}x${scene.h} auto"`);
  // Shapes declared inside a part are shown only during that part; declare a shape before the first part to keep it.
  for (const p of parts) for (const id of p.ids) {
    if (p.t0 > 0) motions.push({ kind: 'show', id, args: [`${p.t0}s`], kw: {}, ln: p.ln });
    if (p !== parts.at(-1) || p.t0 + p.len < scene.dur - 1e-6) motions.push({ kind: 'hide', id, args: [`${r6(p.t0 + p.len)}s`], kw: {}, ln: p.ln });
  }
  for (const m of motions) if (!ids.has(m.id)) throw new Error(`line ${m.ln}: no object "${m.id}"`);
  return { scene, objects, motions, sounds, subs, parts, warnings };
}
