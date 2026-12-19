// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// .reel -> one self-contained SVG: shapes, CSS keyframes on one absolute
// timeline, subtitles, <audio-code> sound tracks and the player runtime.

import { parse, num, pair, span } from './parse.js';
import { SR, SR_SMALL, HOP, PRESETS, VOICE, HITS, encodeTrack, trackToXml, xmlToModel, decodeModel, activeLevel, limitPeaks } from './codeaudio.js';
import { sfx, tone, notes, chord, drums, noteHz, atRate } from './synth.js';
import { runtimeSource } from './runtime.js';
import { ICONS, ICON_NAMES } from './icons.js';
import { didYouMean } from './near.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const EASE = { linear: 'linear', in: 'cubic-bezier(.55,0,.9,.3)', out: 'cubic-bezier(.2,.8,.2,1)', inout: 'cubic-bezier(.65,0,.35,1)', back: 'cubic-bezier(.34,1.56,.64,1)' };
/**
 * Speaking time when no voice engine is available (D-137): words, letters and pauses, fitted on the Piper voice over
 * every `say` line in examples/ (tools/voice-estimate.mjs), then raised about 0.1 s so it runs long more often than short.
 */
export const estimateSpeech = (text) => {
  const t = String(text).trim(), words = t ? t.split(/\s+/).length : 0;
  const letters = t.replace(/\s/g, '').length, pauses = (t.match(/[,;:]/g) || []).length, stops = (t.match(/[.!?](?=\s|$)/g) || []).length;
  return 0.18 + 0.057 * words + 0.059 * letters + 0.25 * pauses + 0.13 * stops;
};

function paint(kw) {
  const a = [];
  const map = { fill: 'fill', stroke: 'stroke', width: 'stroke-width', op: 'opacity', cap: 'stroke-linecap', join: 'stroke-linejoin' };
  for (const [k, attr] of Object.entries(map)) if (kw[k] !== undefined) a.push(`${attr}="${esc(kw[k])}"`);
  if (kw.dash) a.push(`stroke-dasharray="${esc(kw.dash.replace(/,/g, ' '))}"`);
  return a.join(' ');
}

const MONO = 'ui-monospace,Menlo,Consolas,monospace';

/** Line geometry of a text or code object: start x, baseline y and estimated width per line. */
function textLines(o) {
  const { args: a, kw, ln } = o, [X, Y] = pair(a[0], ln), code = o.kind === 'code';
  const size = +(kw.size ?? (code ? 14 : 16)), lh = size * +(kw.lh ?? 1.5), mono = code || kw.font === 'mono', cw = size * (mono ? 0.6 : 0.58);
  const lines = code ? String(a[1] ?? '').split('\\n') : [String(a[1] ?? '')];
  const w = lines.map((l) => l.length * cw), shift = code ? 0 : { start: 0, middle: 0.5, end: 1 }[kw.anchor ?? 'middle'] ?? 0.5;
  // proportional fonts are only estimated: pad the reveal by half an em on each side so nothing stays clipped
  return { size, cw, pad: mono ? 0 : size * 0.5, lines, w, x: w.map((v) => +(X - v * shift).toFixed(1)), y: lines.map((_, i) => +(Y + i * lh).toFixed(1)) };
}

/**
 * An `in=` child far from its parent (150 px or more from its box) that would sit near it if its position were read
 * from the parent's centre (or a rect's top-left corner) was most likely written relative to the parent; children use
 * reel coordinates (phase 159, D-134). A warning with the position it may mean, never a move.
 */
function relativeChildren(ast, S, warnings) {
  const byId = Object.fromEntries(ast.objects.map((o) => [o.id, o])), P = (v) => String(v).split(',').map(Number);
  const box = (o) => {
    const [x, y] = P(o.args[0]);
    if (o.kind === 'rect') { const [w, h] = String(o.args[1]).split(/[x,]/).map(Number); return [x, y, x + w, y + h]; }
    const [rx, ry] = o.kind === 'circle' ? [+o.args[1], +o.args[1]] : P(o.args[1]);
    return [x - rx, y - ry, x + rx, y + ry];
  };
  const dist = (b, x, y) => Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]));
  for (const o of ast.objects) {
    const p = byId[o.kw.in];
    if (!p || !['circle', 'ellipse', 'icon', 'text', 'rect'].includes(o.kind) || !['circle', 'ellipse', 'rect'].includes(p.kind)) continue;
    const b = box(p), [x, y] = P(o.args[0]);
    if ([...b, x, y].some((v) => !Number.isFinite(v))) continue;
    const far = dist(b, x, y);
    if (far < 150) continue;
    const anchors = p.kind === 'rect' ? [['top-left corner', b[0], b[1]], ['centre', (b[0] + b[2]) / 2, (b[1] + b[3]) / 2]] : [['centre', ...P(p.args[0])]];
    const best = anchors.map(([name, ax, ay]) => [name, ax + x, ay + y]).filter(([, gx, gy]) => gx >= 0 && gy >= 0 && gx <= S.w && gy <= S.h)
      .map((q) => [...q, dist(b, q[1], q[2])]).sort((u, v) => u[3] - v[3])[0];
    if (!best || best[3] > far / 2) continue;
    const r = (v) => +v.toFixed(1);
    warnings.push(`line ${o.ln}: ${o.kind} "${o.id}" is at ${o.args[0]}, far from "${p.id}" (line ${p.ln}); in= children use reel coordinates, so did you mean ${r(best[1])},${r(best[2])} (${o.args[0]} from its ${best[0]})?`);
  }
}

/** Positional words each motion reads after its time, and the flag words it takes (phase 161, D-135). */
const READS = { move: [0, 'a span and from=/to='], fade: [1, 'a span and one level, e.g. 0..1'], scale: [1, 'a span and one size, e.g. 0..1'], spin: [1, 'a span and degrees'], color: [1, 'a span and a color'], pulse: [0, 'a span, period= and min='], draw: [0, 'a span'], show: [0, 'a time'], hide: [0, 'a time'], type: [0, 'a span and the word cursor'], count: [1, 'a span, a range and the word pop'], words: [1, 'times and "one,two,…"'] };
const FLAGS = { count: ['pop'], type: ['cursor'] };

/** A positional word that no motion reads is a warning: the line looks right and does nothing (phase 161). */
function unreadWords(ast, warnings) {
  const seen = new Set();
  for (const m of ast.motions) {
    const r = READS[m.kind];
    if (!r || seen.has(m.ln)) continue;
    const extra = m.args.slice(1 + r[0]).filter((w) => !(FLAGS[m.kind] ?? []).includes(w));
    if (!extra.length) continue;
    seen.add(m.ln);
    const hint = m.kind === 'move' && extra.length === 1 && /^-?[\d.]+,-?[\d.]+$/.test(extra[0]) ? `: did you mean to=${extra[0]}?` : m.kind === 'type' ? ': the text goes on the text or code line, type reveals it' : '';
    warnings.push(`line ${m.ln}: ${m.kind} reads ${r[1]}; ${extra.map((w) => `"${w}"`).join(' ')} ${extra.length > 1 ? 'are' : 'is'} not read${hint}`);
  }
}

/**
 * Warn when a text or code block runs past the frame at its own place (where it rests unless a move sends it elsewhere);
 * a centred text that fits when anchored at that side is anchored there instead, with a note (D-040).
 * Widths use a low estimate (0.5 em a character, 0.6 for mono) so only clear cases warn: models often place a
 * left-aligned title at x=40 and forget that text centres on x.
 */
function offFrame(ast, S, warnings, notes) {
  const moved = new Set(ast.motions.filter((m) => m.kind === 'move' && m.kw.to && m.kw.to !== '0,0').map((m) => m.id));
  for (const o of ast.objects) {
    if ((o.kind !== 'text' && o.kind !== 'code') || moved.has(o.id) || o.kw.in) continue;
    const L = textLines(o), mono = o.kind === 'code' || o.kw.font === 'mono', k = mono ? 1 : 0.5 / 0.58;
    const anchor = o.kind === 'code' ? 'start' : o.kw.anchor ?? 'middle', shift = { start: 0, middle: 0.5, end: 1 }[anchor] ?? 0.5;
    const X = L.x[0] + L.w[0] * shift, w = L.w.map((v) => v * k), left = Math.min(...w.map((v) => X - v * shift)), right = Math.max(...w.map((v) => X + v * (1 - shift)));
    const top = L.y[0] - L.size * 0.75, bottom = L.y[L.y.length - 1] + L.size * 0.2, tol = L.size * 0.25, out = [];
    // A centred text past one edge that fits when anchored at that side: the model meant a margin (`text title 40,60`).
    if (o.kind === 'text' && o.kw.anchor === undefined && (left < -tol || right > S.w + tol)) {
      const wide = Math.max(...w), side = left < -tol ? 'start' : 'end';
      if (side === 'start' ? X + wide <= S.w + tol : X - wide >= -tol) {
        o.kw.anchor = side;
        notes.push(`line ${o.ln}: text "${o.id}" ran off the ${side === 'start' ? 'left' : 'right'} edge (text is centred on x), so it is anchored at its ${side} (anchor=${side})`);
        continue;
      }
    }
    if (left < -tol) out.push(`off the left edge by ~${Math.round(-left)} px${anchor === 'middle' ? ' (text is centred on x: use anchor=start or a larger x)' : ''}`);
    if (right > S.w + tol) out.push(`off the right edge by ~${Math.round(right - S.w)} px${anchor === 'middle' ? ' (text is centred on x: use anchor=end, a smaller x or size)' : ''}`);
    if (top < -tol) out.push(`above the top edge by ~${Math.round(-top)} px`);
    if (bottom > S.h + tol) out.push(`below the bottom edge by ~${Math.round(bottom - S.h)} px`);
    if (out.length) warnings.push(`line ${o.ln}: ${o.kind} "${o.id}" runs ${out.join(' and ')}`);
  }
}

/**
 * How much of each shape shows at time t, 0..1 in ast.objects order. Opacity and scale motions multiply as they do in
 * the player, show/hide are a state, a part's window gates its shapes, `type` text is empty before it starts, and a
 * shape inside a parent (`in=`) shows only as much as the parent; under 0.02 counts as gone.
 */
function showing(ast, chains) {
  const byId = Object.fromEntries(ast.objects.map((o) => [o.id, o]));
  return (t) => {
    const at = (t0, t1, v0, v1) => (t <= t0 ? v0 : t >= t1 ? v1 : v0 + ((v1 - v0) * (t - t0)) / (t1 - t0)), level = {};
    for (const m of ast.motions) {
      let v = null;
      try {
        if (m.kind === 'scale' || (m.kind === 'fade' && m.part)) { const [t0, t1] = when(m.args[0], m.ln), [a0, a1] = levelOf(m.args[1], m.ln); v = at(t0, t1, a0, a1); }
        else if (m.part && (m.kind === 'show' || m.kind === 'hide')) { const s0 = num(m.args[0], m.ln, 'time'); v = (t >= s0) === (m.kind === 'show') ? 1 : 0; }
        else if (m.kind === 'type') { const [t0] = String(m.args[0]).includes('..') ? span(m.args[0], m.ln) : [num(m.args[0], m.ln, 'time')]; v = t > t0 ? 1 : 0; }
      } catch { /* the motion's own error is reported elsewhere */ }
      if (v !== null) level[m.id] = (level[m.id] ?? 1) * Math.abs(v);
    }
    for (const [id, c] of Object.entries(chains)) level[id] = (level[id] ?? 1) * Math.abs(chainAt(c.pts, t));
    const seen = (o, depth = 0) => { const v = Math.min(1, o.kw.op === undefined ? 1 : +o.kw.op) * Math.min(1, level[o.id] ?? 1); return v <= 0.02 ? 0 : !o.kw.in || depth > 20 || !byId[o.kw.in] ? v : v * seen(byId[o.kw.in], depth + 1); };
    return ast.objects.map((o) => seen(o));
  };
}

/**
 * Warn when no shape can be seen at the poster frame (the still people see first, and the frame agents and judges look
 * at); without poster=, pick the fullest frame instead (D-045). Returns false when nothing shows at any time.
 */
function emptyPoster(ast, S, warnings, notes, shown) {
  const T = S.poster ?? S.dur * 0.5;
  if (!ast.objects.length) { warnings.push(`line ${S.ln}: the scene has no shapes, only sound and subtitles; add the picture the voice talks about`); return false; }
  const visible = (t) => shown(t).reduce((a, b) => a + b, 0);
  // also just before the poster: a poster on a part boundary still shows the part that is ending
  if (visible(T) || visible(Math.max(0, T - 0.05))) return true;
  // the frame where the most shows (sum of shape levels) on a 0.1 s grid, ties nearest the middle (D-045)
  let best = null, most = 0;
  for (let i = 0; i <= Math.round(S.dur * 10); i++) {
    const t = i / 10, n = visible(t);
    if (n > most + 1e-9 || (Math.abs(n - most) <= 1e-9 && n && Math.abs(t - S.dur / 2) < Math.abs(best - S.dur / 2))) best = t, most = n;
  }
  if (best === null) { warnings.push(`line ${S.ln}: nothing is visible at any time: every shape is faded, hidden or scaled to 0 for the whole reel`); return false; }
  else if (S.poster === null) { S.poster = best; notes.push(`line ${S.ln}: nothing is visible at the middle frame (${+T.toFixed(2)}s), so the poster is ${best}s, when the most shapes are on screen (set poster= to choose)`); }
  else warnings.push(`line ${S.ln}: nothing is visible at the poster frame (${+T.toFixed(2)}s): every shape is faded, hidden or scaled to 0 then; most shapes are on screen at ${best}s (poster=${best})`);
  return true;
}

/** Warn about each shape that never shows during the reel (a parent that never shows is named once, not its children). */
function neverSeen(ast, S, warnings, shown, chains) {
  const times = new Set();
  for (let i = 0; i <= Math.round(S.dur * 10); i++) times.add(i / 10);
  // a switch or fade can show a shape for less than the grid step: look just after every motion edge too
  for (const m of ast.motions) for (const x of String(m.args[0] ?? '').split('..')) { const t = parseFloat(x); if (t >= 0 && t <= S.dur) times.add(Math.min(t + 0.01, S.dur)); }
  const most = ast.objects.map(() => 0);
  for (const t of times) shown(t).forEach((v, i) => { if (v > most[i]) most[i] = v; });
  const never = new Set(ast.objects.filter((o, i) => !most[i]).map((o) => o.id));
  for (const o of ast.objects) {
    if (!never.has(o.id) || never.has(o.kw.in)) continue;
    const own = ast.motions.filter((m) => m.id === o.id && !m.part && ['fade', 'scale', 'show', 'hide', 'type'].includes(m.kind)).map((m) => m.ln);
    const late = ast.motions.find((m) => m.id === o.id && !m.part && (m.kind === 'show' || m.kind === 'fade') && parseFloat(String(m.args[0] ?? '')) >= S.dur - 1e-9);
    const top = chains[o.id] ? Math.max(...chains[o.id].pts.map((p) => p[1])) : 1;
    if (o.kw.op !== undefined && +o.kw.op > 0.02 && top < 1 && +o.kw.op * top <= 0.02) warnings.push(`line ${o.ln}: "${o.id}" is never visible: op=${o.kw.op} multiplies its fades (up to ${top}), so it shows at most ${+(100 * o.kw.op * top).toFixed(1)} %; drop op= or fade to 1`);
    else if (o.kw.op !== undefined && +o.kw.op <= 0.02) warnings.push(`line ${o.ln}: "${o.id}" is never visible: it has op=${o.kw.op} and nothing fades it in; remove op= or add a fade`);
    else if (late) warnings.push(`line ${late.ln}: "${o.id}" is never visible: it ${late.kind}s at ${String(late.args[0]).split('..')[0]}, the end of the ${S.dur}s reel; ${late.kind} it earlier or make the reel longer`);
    else if (own.length) warnings.push(`line ${o.ln}: "${o.id}" is never visible: line${own.length > 1 ? 's' : ''} ${own.join(', ')} keep${own.length > 1 ? '' : 's'} it at 0 for the whole reel`);
    else warnings.push(`line ${o.ln}: "${o.id}" is never visible during the reel`);
  }
}

/**
 * Warn when an icon or a text covers part of another text while both show (D-053). Boxes are estimated where each
 * shape rests (its place plus its and its parents' move offsets), per line for code, and a pair counts
 * when it covers at least a fifth of the smaller box. Checked on a 0.25 s grid and just after every motion edge;
 * one warning per covered text. Text drawn inside the other (`in=`) is meant to sit on it and is not a pair.
 */
const COVER_MAX = 50; // cover warnings past this many are one line: a scene with thousands of texts stays readable
function coverText(ast, S, warnings, shown, found = null) {
  const byId = Object.fromEntries(ast.objects.map((o) => [o.id, o]));
  // moves add up and each holds its end, so a shape rests at its place plus the sum of its (and its parents') `to`
  const rest = {};
  for (const m of ast.motions) if (m.kind === 'move' && m.kw.to) { try { const [dx, dy] = pair(m.kw.to, m.ln), r = (rest[m.id] ||= [0, 0]); r[0] += dx; r[1] += dy; } catch { rest[m.id] = [NaN, NaN]; } }
  const shift = (o, d = 0) => { const r = rest[o.id] || [0, 0], p = o.kw.in && byId[o.kw.in] && d < 20 ? shift(byId[o.kw.in], d + 1) : [0, 0]; return [r[0] + p[0], r[1] + p[1]]; };
  // and only once its last move (or a parent's) has ended: before that it is somewhere on the way
  const ends = {};
  for (const m of ast.motions) if (m.kind === 'move') { const e = parseFloat(String(m.args[0] ?? '').split('..').pop()); if (e >= 0) ends[m.id] = Math.max(ends[m.id] ?? 0, e); }
  const settled = (o, d = 0) => Math.max(ends[o.id] ?? 0, o.kw.in && byId[o.kw.in] && d < 20 ? settled(byId[o.kw.in], d + 1) : 0);
  const under = (o, p, d = 0) => !!o.kw.in && d < 20 && (o.kw.in === p || (byId[o.kw.in] && under(byId[o.kw.in], p, d + 1)));
  const boxes = {};
  ast.objects.forEach((o, i) => {
    const [ox, oy] = shift(o);
    if (!Number.isFinite(ox + oy)) return;
    try {
      if (o.kind === 'icon') { const [X, Y] = pair(o.args[0], o.ln), r = num(o.kw.size ?? 48, o.ln) * 0.42; boxes[o.id] = { i, o, at: settled(o), text: false, rs: [[X + ox - r, Y + oy - r, X + ox + r, Y + oy + r]] }; }
      else if (o.kind === 'text' || o.kind === 'code') {
        const L = textLines(o), rs = [];
        L.lines.forEach((l, k) => { if (l.trim()) rs.push([L.x[k] + ox, L.y[k] + oy - L.size * 0.72, L.x[k] + ox + L.w[k], L.y[k] + oy + L.size * 0.22]); });
        if (rs.length) boxes[o.id] = { i, o, at: settled(o), text: true, rs };
      }
    } catch { /* a bad geometry is reported elsewhere */ }
  });
  const list = Object.values(boxes);
  if (list.length < 2) return;
  const share = (a, b) => {
    let best = 0;
    for (const p of a.rs) for (const q of b.rs) {
      const w = Math.min(p[2], q[2]) - Math.max(p[0], q[0]), h = Math.min(p[3], q[3]) - Math.max(p[1], q[1]);
      if (w > 0 && h > 0) best = Math.max(best, (w * h) / Math.min((p[2] - p[0]) * (p[3] - p[1]), (q[2] - q[0]) * (q[3] - q[1])));
    }
    return best;
  };
  // candidate pairs from a 64 px grid (a pair is taken in the one cell holding both top-left corners' max), so thousands of texts stay fast
  const G = 64, cell = (v) => Math.floor(Math.max(-4096, Math.min(8192, v)) / G), grid = new Map(), pairs = [];
  for (const b of list) b.x0 = Math.min(...b.rs.map((r) => r[0])), b.x1 = Math.max(...b.rs.map((r) => r[2])), b.y0 = Math.min(...b.rs.map((r) => r[1])), b.y1 = Math.max(...b.rs.map((r) => r[3]));
  for (const b of list) for (let x = cell(b.x0); x <= cell(b.x1); x++) for (let y = cell(b.y0); y <= cell(b.y1); y++) { const k = x * 1e6 + y; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(b); }
  const take = (b, c) => b.text && (!found || c.o.kind === 'icon') && !(c.text && c.i > b.i) && !under(b.o, c.o.id) && !under(c.o, b.o.id) && share(b, c) >= 0.2 && pairs.push([c, b]);
  for (const [k, m] of grid) for (let u = 0; u < m.length; u++) for (let v = u + 1; v < m.length; v++) {
    const a = m[u], b = m[v];
    if (a.x0 >= b.x1 || b.x0 >= a.x1 || a.y0 >= b.y1 || b.y0 >= a.y1 || cell(Math.max(a.x0, b.x0)) * 1e6 + cell(Math.max(a.y0, b.y0)) !== k) continue;
    take(a, b); take(b, a);
  }
  pairs.sort(([c, b], [d, e]) => b.i - e.i || c.i - d.i);
  for (const q of pairs) q.push(q[0].text ? [q[0].o.id, q[1].o.id].sort().join() : q[1].o.id);
  if (!pairs.length) return;
  const times = new Set();
  for (let i = 1; i * 0.25 < S.dur; i++) times.add(i * 0.25);
  for (const m of ast.motions) for (const x of String(m.args[0] ?? '').split('..')) { const v = parseFloat(x); if (v >= 0 && v < S.dur) times.add(+(v + 0.01).toFixed(2)); }
  const sorted = [...times].sort((x, y) => x - y), done = new Set();
  for (const t of sorted) {
    const lv = shown(t);
    for (const [c, b, key] of pairs) {
      if (done.has(key) || t < c.at || t < b.at || lv[c.i] <= 0.5 || lv[b.i] <= 0.5) continue;
      done.add(key);
      const hint = c.text ? 'both show at once; hide one first or move it' : b.o.kind === 'text' && (b.o.kw.anchor ?? 'middle') === 'middle' ? 'text is centred on x: anchor=start after the icon, or move one' : 'move one of them';
      if (found) found.push({ c: c.o, b: b.o, t });
      else if (done.size > COVER_MAX) { warnings.push(`more texts cover others after these ${COVER_MAX}; fix these first`); return; }
      else warnings.push(`line ${c.o.ln}: ${c.o.kind} "${c.o.id}" covers ${b.o.kind} "${b.o.id}" (line ${b.o.ln}) at ${+t.toFixed(2)}s; ${hint}`);
    }
  }
}

/**
 * An icon that covers a centred text beside it: the text starts just after the icon instead (anchor=start at the icon's
 * edge + 0.15 × its size; anchor=end before an icon on the right), with a note (D-062). Only where both move only with
 * the same parents (D-063), the text still fits the frame and its parent rect; what is left is warned about by coverText.
 */
function besideIcon(ast, S, notes, shown) {
  const found = [];
  coverText(ast, S, null, shown, found);
  const byId = Object.fromEntries(ast.objects.map((o) => [o.id, o])), done = new Set();
  // the shapes that carry o elsewhere: itself and its parents with a move; a card that shakes carries both alike
  const movers = (o, d = 0) => [...(ast.motions.some((m) => m.id === o.id && m.kind === 'move' && m.kw.to && m.kw.to !== '0,0') ? [o.id] : []), ...(o.kw.in && d < 20 && byId[o.kw.in] ? movers(byId[o.kw.in], d + 1) : [])].sort().join();
  for (const { c: icon, b: text } of found) {
    if (icon.kind !== 'icon' || text.kind !== 'text' || done.has(text.id) || (text.kw.anchor ?? 'middle') !== 'middle' || movers(icon) !== movers(text)) continue;
    try {
      const [cx] = pair(icon.args[0], icon.ln), [tx, ty] = pair(text.args[0], text.ln), size = num(icon.kw.size ?? 48, icon.ln), right = cx <= tx;
      const x = Math.round(right ? cx + size * 0.65 : cx - size * 0.65), w = String(text.args[1] ?? '').length * +(text.kw.size ?? 16) * 0.5;
      if (right ? x + w > S.w : x - w < 0) continue;
      const p = byId[text.kw.in];
      if (p && p.kind === 'rect') { const [px] = pair(p.args[0], p.ln), [pw] = pair(String(p.args[1]).replace(/^([\d.]+),([\d.]+)$/, '$1x$2'), p.ln, 'x'); if (right ? x + w > px + pw : x - w < px) continue; }
      const side = right ? 'start' : 'end';
      text.args[0] = `${x},${ty}`;
      text.kw.anchor = side;
      done.add(text.id);
      notes.push(`line ${text.ln}: icon "${icon.id}" covered text "${text.id}" (text is centred on x), so the text starts ${right ? 'after' : 'before'} it: ${x},${ty} anchor=${side}`);
    } catch { /* a bad geometry is reported elsewhere */ }
  }
}

/** Rough luminance 0..1 of #rgb / #rrggbb, so dark colours are not drawn on a dark panel. */
const lum = (c) => { const h = c.length < 6 ? c.slice(1, 4).replace(/./g, '$&$&') : c.slice(1, 7); return (0.3 * parseInt(h.slice(0, 2), 16) + 0.59 * parseInt(h.slice(2, 4), 16) + 0.11 * parseInt(h.slice(4, 6), 16)) / 255; };

/** Light .reel syntax colours: command, id, numbers, strings, key=, comments; #colors in their own colour. */
function highlight(line, fill) {
  const C = { cmd: '#c792ea', id: '#82aaff', num: '#f5a97f', str: '#a6e3a1', key: '#7f8ea3', com: '#6b7a90' };
  const out = [], put = (t, c) => out.push(c && c !== fill ? `<tspan fill="${c}">${esc(t)}</tspan>` : esc(t));
  let word = 0;
  for (const [t] of line.matchAll(/"(?:[^"\\]|\\.)*"?|#(?=\s|$).*|\s+|\S+/g)) {
    if (/^\s/.test(t)) { put(t); continue; }
    if (t[0] === '#' && /^#(\s|$)/.test(t)) { put(t, C.com); continue; }
    if (t[0] === '"') put(t, C.str);
    else {
      const k = /^([\w.-]+=)(.*)$/.exec(t), v = k ? k[2] : t;
      if (k) put(k[1], C.key);
      if (/^#[0-9a-fA-F]{3,8}(>#[0-9a-fA-F]{3,8})?$/.test(v)) v.split('>').forEach((c, i) => { if (i) put('>'); put(c, lum(c) > 0.25 ? c : C.num); });
      else if (v) put(v, word === 0 && !k ? C.cmd : /^-?[\d.]/.test(v) ? C.num : word === 1 && !k ? C.id : /^"/.test(v) ? C.str : null);
    }
    word++;
  }
  return out.join('');
}

function shape(o, extra) {
  const { args: a, kw, ln } = o, p = paint(kw), x = extra ? ` ${extra}` : '';
  switch (o.kind) {
    case 'rect': { const [X, Y] = pair(a[0], ln), [w, h] = pair(String(a[1]).replace(/^([\d.]+),([\d.]+)$/, '$1x$2'), ln, 'x'); return `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${kw.r ?? 0}" ${p}${x}/>`; }
    case 'circle': { const [X, Y] = pair(a[0], ln); return `<circle cx="${X}" cy="${Y}" r="${num(a[1] ?? kw.r, ln, 'radius')}" ${p}${x}/>`; }
    case 'ellipse': { const [X, Y] = pair(a[0], ln), [rx, ry] = pair(a[1], ln); return `<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${ry}" ${p}${x}/>`; }
    case 'line': { const [x1, y1] = pair(a[0], ln), [x2, y2] = pair(a[1], ln); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${p || 'stroke="#fff"'}${x}/>`; }
    case 'chart': case 'row': return '';
    case 'path': return `<path d="${esc(a[0])}" ${p || 'fill="none" stroke="#fff"'}${x}/>`;
    case 'poly': return `<polygon points="${esc(a[0])}" ${p}${x}/>`;
    case 'text': {
      const [X, Y] = pair(a[0], ln), anchor = { start: 'start', middle: 'middle', end: 'end' }[kw.anchor ?? 'middle'];
      const font = kw.font === 'mono' ? ' font-family="ui-monospace,Menlo,Consolas,monospace"' : '';
      return `<text x="${X}" y="${Y}" text-anchor="${anchor}" font-size="${kw.size ?? 16}" font-weight="${kw.weight ?? 400}" fill="${esc(kw.fill ?? '#ffffff')}"${font}${kw.op ? ` opacity="${kw.op}"` : ''}${x}>${esc(a[1] ?? '')}</text>`;
    }
    case 'icon': {
      const [X, Y] = pair(a[0], ln), d = ICONS[a[1]], sz = num(kw.size ?? 48, ln);
      if (!d) throw new Error(`line ${ln}: unknown icon "${a[1]}"${didYouMean(a[1], ICON_NAMES)} (${ICON_NAMES.join(' ')})`);
      return `<g transform="translate(${+(X - sz / 2).toFixed(2)},${+(Y - sz / 2).toFixed(2)}) scale(${+(sz / 24).toFixed(4)})"${kw.op ? ` opacity="${kw.op}"` : ''}><path d="${d}" fill="${esc(kw.fill ?? 'none')}" stroke="${esc(kw.stroke ?? '#ffffff')}" stroke-width="${kw.width ?? 2}" stroke-linecap="round" stroke-linejoin="round"${x}/></g>`;
    }
    case 'image': {
      const [X, Y] = pair(a[0], ln), [w, h] = pair(a[1], ln, 'x');
      return `<image x="${X}" y="${Y}" width="${w}" height="${h}" href="${o.href}" preserveAspectRatio="${kw.fit === 'cover' ? 'xMidYMid slice' : 'xMidYMid meet'}"${kw.op ? ` opacity="${kw.op}"` : ''}${x}/>`;
    }
    case 'shot': {
      const [X, Y] = pair(a[0], ln), [w, h] = pair(a[1], ln, 'x'), S = o.shot;
      const strip = S.frames.map((f, k) => `<g transform="translate(0,${k * S.h})">${f}</g>`).join('');
      const bg = S.bg ? `<rect x="${-S.w / 2}" y="${-S.h / 2}" width="${S.w}" height="${S.h}" fill="${esc(S.bg)}"/>` : '';
      return `<svg x="${X}" y="${Y}" width="${w}" height="${h}" viewBox="${-S.w / 2} ${-S.h / 2} ${S.w} ${S.h}" preserveAspectRatio="xMidYMid slice" overflow="hidden"${kw.op ? ` opacity="${kw.op}"` : ''}${x}>${bg}<g class="a" style="animation-name:${S.name}">${strip}</g></svg>`;
    }
    case 'code': {
      const g = textLines(o), fill = kw.fill ?? '#d6deeb';
      const rows = g.lines.map((l, i) => `<tspan x="${g.x[i]}" y="${g.y[i]}">${kw.lang === 'none' ? esc(l) : highlight(l, fill)}</tspan>`).join('');
      return `<text font-size="${g.size}" fill="${esc(fill)}" font-family="${MONO}" xml:space="preserve"${kw.op ? ` opacity="${kw.op}"` : ''}${x}>${rows}</text>`;
    }
  }
}

/**
 * A path's `d` flattened to points (M L H V C S Q T A Z, absolute and relative): curves in 32 pieces, arcs in pieces of
 * at most 5°. Each subpath's points follow on (a move-to jumps). Used by `follow` (D-125).
 */
export function flattenPath(d) {
  const tok = String(d).match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g) || [];
  const pts = []; let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, qx = 0, qy = 0, prev = '';
  const n = () => { const v = parseFloat(tok[i++]); if (!Number.isFinite(v)) throw new Error('bad number'); return v; };
  const flag = () => { // arc flags may be written together ("011")
    const t = tok[i]; if (t === undefined) throw new Error('bad arc');
    if (t.length > 1 && /^[01]/.test(t)) { tok[i] = t.slice(1); return +t[0]; }
    i++; return +t;
  };
  const curve = (f) => { for (let k = 1; k <= 32; k++) pts.push(f(k / 32)); };
  while (i < tok.length) {
    if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++];
    else if (!cmd) throw new Error('a path starts with M');
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === 'Z') { x = sx; y = sy; pts.push([x, y]); prev = 'Z'; continue; }
    if (C === 'M') { x = ox + n(); y = oy + n(); sx = x; sy = y; pts.push([x, y, 1]); cmd = rel ? 'l' : 'L'; prev = 'M'; continue; }
    if (C === 'L') { x = ox + n(); y = oy + n(); pts.push([x, y]); }
    else if (C === 'H') { x = ox + n(); pts.push([x, y]); }
    else if (C === 'V') { y = (rel ? y : 0) + n(); pts.push([x, y]); }
    else if (C === 'C' || C === 'S') {
      const [x1, y1] = C === 'S' ? (prev === 'C' ? [2 * x - cx, 2 * y - cy] : [x, y]) : [ox + n(), oy + n()];
      const x2 = ox + n(), y2 = oy + n(), ex = ox + n(), ey = oy + n(), x0 = x, y0 = y;
      curve((t) => { const u = 1 - t; return [u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * ex, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * ey]; });
      cx = x2; cy = y2; x = ex; y = ey; prev = 'C'; continue;
    } else if (C === 'Q' || C === 'T') {
      const [x1, y1] = C === 'T' ? (prev === 'Q' ? [2 * x - qx, 2 * y - qy] : [x, y]) : [ox + n(), oy + n()];
      const ex = ox + n(), ey = oy + n(), x0 = x, y0 = y;
      curve((t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * ex, u * u * y0 + 2 * u * t * y1 + t * t * ey]; });
      qx = x1; qy = y1; x = ex; y = ey; prev = 'Q'; continue;
    } else if (C === 'A') {
      let rx = Math.abs(n()), ry = Math.abs(n()); const phi = (n() * Math.PI) / 180, fa = flag(), fs = flag(), ex = ox + n(), ey = oy + n();
      if (!rx || !ry) pts.push([ex, ey]);
      else if (ex !== x || ey !== y) { // endpoint to centre form (SVG 1.1 F.6.5)
        const co = Math.cos(phi), si = Math.sin(phi), dx = (x - ex) / 2, dy = (y - ey) / 2, x1 = co * dx + si * dy, y1 = -si * dx + co * dy;
        const lam = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry); if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
        const num2 = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1, den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
        const c = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num2 / den)), cxp = (c * rx * y1) / ry, cyp = (-c * ry * x1) / rx;
        const mx = co * cxp - si * cyp + (x + ex) / 2, my = si * cxp + co * cyp + (y + ey) / 2;
        const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
        const t1 = ang(1, 0, (x1 - cxp) / rx, (y1 - cyp) / ry); let dt = ang((x1 - cxp) / rx, (y1 - cyp) / ry, (-x1 - cxp) / rx, (-y1 - cyp) / ry);
        if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
        const k = Math.max(4, Math.ceil(Math.abs(dt) / (Math.PI / 36)));
        for (let j = 1; j <= k; j++) { const t = t1 + (dt * j) / k; pts.push([mx + rx * Math.cos(t) * co - ry * Math.sin(t) * si, my + rx * Math.cos(t) * si + ry * Math.sin(t) * co]); }
      }
      x = ex; y = ey;
    } else throw new Error(`unknown command ${cmd}`);
    prev = C;
  }
  return pts;
}

/** Value of a CSS easing (linear or cubic-bezier(a,b,c,d)) at u in [0, 1]. */
function easeAt(ease, u) {
  const m = /cubic-bezier\(([^)]*)\)/.exec(ease || ''); if (!m) return u;
  const [a, b, c, d] = m[1].split(',').map(Number), bz = (p1, p2, t) => 3 * (1 - t) * (1 - t) * t * p1 + 3 * (1 - t) * t * t * p2 + t * t * t;
  let lo = 0, hi = 1;
  for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (bz(a, c, mid) < u) lo = mid; else hi = mid; }
  return bz(b, d, (lo + hi) / 2);
}

/** The centre `follow` puts on the path: a shape's own centre, from its geometry. */
function centreOf(o) {
  const a = o.args, ln = o.ln;
  switch (o.kind) {
    case 'circle': case 'ellipse': case 'icon': case 'text': return pair(a[0], ln);
    case 'rect': { const [X, Y] = pair(a[0], ln), [w, h] = pair(String(a[1]).replace(/^([\d.]+),([\d.]+)$/, '$1x$2'), ln, 'x'); return [X + w / 2, Y + h / 2]; }
    case 'line': { const [x1, y1] = pair(a[0], ln), [x2, y2] = pair(a[1], ln); return [(x1 + x2) / 2, (y1 + y2) / 2]; }
    case 'poly': case 'path': {
      const p = o.kind === 'poly' ? String(a[0]).trim().split(/\s+/).map((q) => q.split(',').map(Number)) : flattenPath(a[0]);
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
      return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
    }
    default: return null;
  }
}

/**
 * `follow id 0s..2s path=road`: translate keyframes that put the shape's centre on the path, sampled evenly in time
 * (the ease applied to the distance along it), about every 2 px; with repeat= each cycle starts again, with swing= it
 * comes back (D-125); `turn` also faces the way it goes (D-126). Several follow lines on one shape, or `from=`/`to=`
 * (how far along, 0%–100%), make one timeline of legs that holds between them (D-127). segs: [{ m, road, ease }].
 */
function followKf(name, segs, obj, D, n, back) {
  const c = centreOf(obj), ln0 = segs[0].m.ln;
  if (!c) throw new Error(`line ${ln0}: follow moves a circle, ellipse, rect, line, poly, path, text or icon, not a ${obj.kind}`);
  let turn = false;
  const r = (v) => +v.toFixed(2) || 0, geo = new Map();
  const legs = segs.map(({ m, road, ease }, i) => {
    const { ln } = m, extra = m.args.slice(1).map(String);
    if (extra.some((w) => w !== 'turn')) throw new Error(`line ${ln}: follow takes a span, path= and optionally the word turn, e.g. follow ${m.id} 0s..2s path=road turn`);
    if (extra.includes('turn')) turn = true;
    if (!geo.has(road.id)) {
      let pts;
      try { pts = flattenPath(road.args[0]); } catch (e) { throw new Error(`line ${ln}: path "${road.id}" cannot be followed: ${e.message}`); }
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + (pts[k][2] ? 0 : Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])));
      if (!(cum[cum.length - 1] > 0)) throw new Error(`line ${ln}: path "${road.id}" has no length to follow`);
      geo.set(road.id, { pts, cum, L: cum[cum.length - 1] });
    }
    const frac = (v, key) => {
      const x = String(v).endsWith('%') ? num(String(v).slice(0, -1), ln, key) / 100 : num(v, ln, key);
      if (!(x >= 0 && x <= 1)) throw new Error(`line ${ln}: ${key}= is how far along the path, from 0% to 100%, e.g. ${key}=40%`);
      return x;
    };
    const prev = i ? segs[i - 1] : null;
    const f0 = m.kw.from !== undefined ? frac(m.kw.from, 'from') : prev && prev.road === road ? prev.f1 : 0, f1 = m.kw.to !== undefined ? frac(m.kw.to, 'to') : 1;
    segs[i].f1 = f1;
    const [t0, t1] = span(m.args[0], ln);
    return { ...geo.get(road.id), t0, t1, f0, f1, ease, ln };
  });
  for (let i = 1; i < legs.length; i++) if (legs[i].t0 < legs[i - 1].t1 - 1e-9) throw new Error(`line ${legs[i].ln}: this follow starts at ${legs[i].t0}s while line ${legs[i - 1].ln} still moves "${segs[0].m.id}" until ${legs[i - 1].t1}s; start it later`);
  const pos = (g, d) => {
    d = Math.max(0, Math.min(g.L, d)); let k = 1;
    while (k < g.cum.length - 1 && g.cum[k] < d) k++;
    const f = g.cum[k] > g.cum[k - 1] ? (d - g.cum[k - 1]) / (g.cum[k] - g.cum[k - 1]) : 1, [x0, y0] = g.pts[k - 1], [x1, y1] = g.pts[k];
    return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
  };
  let last = null; // the previous angle, so each one is the turn nearest to it (never the long way round)
  // a position (and angle with turn) as numbers: [dx, dy, deg]; rows are written from these
  const at = (g, s, rev = false) => {
    const d = Math.max(0, Math.min(1, s)) * g.L, [x, y] = pos(g, d), v = [x - c[0], y - c[1], 0];
    if (!turn) return v;
    const h = Math.min(3, g.L / 4), [ax, ay] = pos(g, d - h), [bx, by] = pos(g, d + h); // direction over about 6 px: smooth at corners
    let deg = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI + (rev ? 180 : 0);
    if (last !== null) deg += 360 * Math.round((last - deg) / 360);
    last = deg;
    v[2] = deg;
    return v;
  };
  const fmt = (v) => `translate(${r(v[0])}px,${r(v[1])}px)${turn ? ` rotate(${r(v[2])}deg)` : ''}`;
  // keep a sample only where the straight line between its neighbours would miss it by more than 0.25 px (or 2° with
  // turn): a circle needs tens of rows a cycle, a straight leg two (phase 153; positions within 0.3 px of every sample)
  const thin = (pts) => {
    const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
    const stack = [[0, pts.length - 1]];
    while (stack.length) {
      const [i, j] = stack.pop(); let worst = -1, w = 0;
      for (let k = i + 1; k < j; k++) {
        const f = (pts[k].t - pts[i].t) / (pts[j].t - pts[i].t || 1), A = pts[i].v, B = pts[j].v, V = pts[k].v;
        const e = Math.max(Math.hypot(A[0] + (B[0] - A[0]) * f - V[0], A[1] + (B[1] - A[1]) * f - V[1]) / 0.25, Math.abs(A[2] + (B[2] - A[2]) * f - V[2]) / 2);
        if (e > w) w = e, worst = k;
      }
      if (w > 1) keep[worst] = 1, stack.push([i, worst], [worst, j]);
    }
    return pts.filter((_, k) => keep[k]);
  };
  const eps = Math.max(0.001, D / 50000), g0 = legs[0], start = at(g0, g0.f0, g0.f1 < g0.f0), pts = [];
  let end = null;
  legs.forEach((g, li) => {
    const span1 = g.t1 - g.t0, back1 = g.f1 < g.f0, N = Math.max(8, Math.min(800, Math.ceil((Math.abs(g.f1 - g.f0) * g.L) / 2), Math.floor(span1 * 400)));
    const val = (e, rev) => at(g, rev ? g.f1 + (g.f0 - g.f1) * e : g.f0 + (g.f1 - g.f0) * e, rev !== back1);
    if (li) { const st = val(0, false); if (fmt(st) !== fmt(end)) pts.push({ t: g.t0 - eps, v: end }); }
    for (let k = 0; k < n && g.t0 + k * span1 < D; k++) {
      const s0 = g.t0 + k * span1, rev = back && k % 2 === 1, run = [];
      if (k && !back) pts.push({ t: s0, v: val(1, false) });
      for (let j = k && !back ? 0 : k ? 1 : 0; j <= N; j++) {
        const e = easeAt(g.ease, j / N), t = s0 + (span1 * j) / N + (k && !back && j === 0 ? eps : 0);
        // a swing's turn-around faces back from its first sample
        run.push({ t, v: val(e, rev) });
      }
      pts.push(...thin(run));
    }
    const endRev = back && n % 2 === 0;
    end = val(1, endRev);
  });
  // nothing after the reel's end: the last row is where the shape is at the end
  const cut = pts.findIndex((q) => q.t > D + 1e-9);
  if (cut === 0) pts.length = 0, end = start;
  else if (cut > 0) {
    const A = pts[cut - 1], B = pts[cut], f = (D - A.t) / (B.t - A.t || 1);
    pts.length = cut;
    end = A.v.map((x, i) => x + (B.v[i] - x) * f);
    if (D - A.t > 1e-9) pts.push({ t: D, v: end });
  }
  const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`;
  const rows = pts.map((q) => `${pct(q.t)}{transform:${fmt(q.v)}}`);
  rows.unshift(`0%{transform:${fmt(start)}}`);
  rows.push(`100%{transform:${fmt(end)}}`);
  return { css: `@keyframes ${name}{${rows.join('')}}`, origin: turn ? `${r(c[0])},${r(c[1])}` : undefined, turn };
}

/**
 * Points at or after the reel's end all land on 100 %, where the last one would win and the switch before it would
 * become a fade over the whole reel (`show x 5s` in a 5 s reel); keep what lies before the end and end on the value
 * the shape has at the end. Numeric values only; others are returned as they are.
 */
function clipEnd(pts, D) {
  if (pts.length < 2 || pts[pts.length - 1][0] < D - 1e-9 || pts.some(([, v]) => typeof v !== 'number')) return pts;
  const before = pts.filter(([t]) => t < D - 1e-9);
  return [...before, [D, +chainAt(pts, D).toFixed(6)]];
}

/** Absolute-timeline keyframes; values hold before the first and after the last point. */
function kf(name, prop, pts, D, ease) {
  pts = clipEnd(pts, D);
  const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`;
  const tf = ease && ease !== 'linear' ? `;animation-timing-function:${ease}` : '';
  const rows = [`0%{${prop}:${pts[0][1]}}`];
  pts.forEach(([t, v], i) => rows.push(`${pct(t)}{${prop}:${v}${i === 0 ? tf : ''}}`));
  rows.push(`100%{${prop}:${pts[pts.length - 1][1]}}`);
  return `@keyframes ${name}{${rows.join('')}}`;
}

/**
 * `repeat=n`: the span [t0, t1] plays n times back to back, each from v0 (a jump back that lasts D/50000 s, at least
 * 1 ms, so it is its own keyframe); after the last it holds v1 (D-121). `swing=n` (back = true): the cycles alternate,
 * v0→v1, v1→v0, …, with no jump; after the last it holds where that cycle ends (D-122).
 */
function repeatKf(name, prop, t0, t1, v0, v1, n, D, ease, back = false) {
  const L = t1 - t0, eps = Math.max(0.001, D / 50000), tf = ease && ease !== 'linear' ? `;animation-timing-function:${ease}` : '';
  const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`, rows = [`0%{${prop}:${v0}}`];
  if (back) {
    for (let i = 0; i < n; i++) rows.push(`${pct(t0 + i * L)}{${prop}:${i % 2 ? v1 : v0}${tf}}`);
    const end = n % 2 ? v1 : v0;
    rows.push(`${pct(t0 + n * L)}{${prop}:${end}}`, `100%{${prop}:${end}}`);
    return `@keyframes ${name}{${rows.join('')}}`;
  }
  for (let i = 0; i < n; i++) {
    const s = t0 + i * L;
    if (i) rows.push(`${pct(s)}{${prop}:${v1}}`);
    rows.push(`${pct(i ? s + eps : s)}{${prop}:${v0}${tf}}`);
  }
  rows.push(`${pct(t0 + n * L)}{${prop}:${v1}}`, `100%{${prop}:${v1}}`);
  return `@keyframes ${name}{${rows.join('')}}`;
}

/**
 * `steps=n [every=T]`: the span's change happens n times and adds up, cycle k from t0 + k·T (T defaults to the span's
 * length); `at(k)` is the value after k steps, held between steps and after the last (D-123).
 */
function stepKf(name, prop, t0, t1, T, n, at, D, ease) {
  const L = t1 - t0, tf = ease && ease !== 'linear' ? `;animation-timing-function:${ease}` : '';
  const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`, rows = [`0%{${prop}:${at(0)}}`];
  for (let k = 0; k < n; k++) {
    rows.push(`${pct(t0 + k * T)}{${prop}:${at(k)}${tf}}`);
    if (k === n - 1 || T > L) rows.push(`${pct(t0 + k * T + L)}{${prop}:${at(k + 1)}}`);
  }
  rows.push(`100%{${prop}:${at(n)}}`);
  return `@keyframes ${name}{${rows.join('')}}`;
}

// Lenient forms models often write (phase-3/01 eval): one time = an instant change; one value = from 1 (normal) to it.
const when = (s, ln) => (String(s).includes('..') ? span(s, ln) : ((t) => [t, t + 0.001])(num(s, ln, 'time')));
const level = (s, ln) => (s === undefined ? [0, 1] : String(s).includes('..') ? span(s, ln) : [1, num(s, ln)]);
const levelOf = level;

function motionCss(m, name, D, obj = {}, byId = {}) {
  const { args: a, kw, ln } = m, ease = EASE[kw.ease ?? (m.kind === 'move' || m.kind === 'scale' ? 'out' : 'linear')];
  if (!ease) throw new Error(`line ${ln}: unknown ease "${kw.ease}"${didYouMean(kw.ease, Object.keys(EASE))} (${Object.keys(EASE).join(', ')})`);
  const at = () => num(a[0], ln, 'time');
  if ([kw.repeat, kw.swing, kw.steps].filter((v) => v !== undefined).length > 1) throw new Error(`line ${ln}: use one of repeat=, swing= or steps= (swing=4 goes there and back twice, steps=4 adds up four times)`);
  if (kw.every !== undefined && kw.steps === undefined) throw new Error(`line ${ln}: every= goes with steps=, e.g. steps=5 every=1s`);
  let ns = 1;
  if (kw.steps !== undefined) {
    ns = num(kw.steps, ln, 'steps');
    if (!(ns >= 1 && ns <= 500 && ns === Math.floor(ns))) throw new Error(`line ${ln}: steps= is how many times the change happens and adds up, a whole number from 1 to 500, e.g. steps=5`);
    if (m.kind !== 'move' && m.kind !== 'spin' && m.kind !== 'follow') throw new Error(`line ${ln}: steps= adds up a move or a spin; on a ${m.kind} use repeat= or swing=`);
  }
  // steps=n every=T: a move or spin whose change happens n times and adds up (D-123)
  const sk = (nm, prop, t0, t1, at, d, e) => {
    const L = t1 - t0, T = kw.every === undefined ? L : num(kw.every, ln, 'duration');
    if (!(T >= L)) throw new Error(`line ${ln}: every= is the time from one step's start to the next, at least the span (${+L.toFixed(3)}s)`);
    return stepKf(nm, prop, t0, t1, T, ns, at, d, e);
  };
  const back = kw.swing !== undefined, key = back ? 'swing' : 'repeat', n = kw[key] === undefined ? 1 : num(kw[key], ln, key);
  if (!(n >= 1 && n <= 500 && n === Math.floor(n))) throw new Error(back ? `line ${ln}: swing= is how many times the span plays, there and back in turn, a whole number from 1 to 500, e.g. swing=4` : `line ${ln}: repeat= is how many times the span plays, a whole number from 1 to 500, e.g. repeat=3`);
  // one span, or the span n times back to back (repeat=, D-121), or there and back in turn (swing=, D-122)
  const rk = (nm, prop, pts, d, e) => (n > 1 ? repeatKf(nm, prop, pts[0][0], pts[1][0], pts[0][1], pts[1][1], n, d, e, back) : kf(nm, prop, pts, d, e));
  switch (m.kind) {
    case 'follow': {
      if (m._chain && n > 1) throw new Error(`line ${ln}: repeat= and swing= on follow need it to be the only follow on "${m.id}", without from= or to=`);
      const segs = (m._chain ?? [m]).map((x) => {
        const k = x.kw, road = byId[k.path];
        if (k.path === undefined) throw new Error(`line ${x.ln}: follow needs path=, the id of a path to move along, e.g. follow ${x.id} 0s..2s path=road`);
        if (!road) throw new Error(`line ${x.ln}: follow: no shape "${k.path}"${didYouMean(k.path, Object.keys(byId))}`);
        if (road.kind !== 'path') throw new Error(`line ${x.ln}: follow: "${k.path}" is a ${road.kind}; path= names a path`);
        if (k.steps !== undefined) throw new Error(`line ${x.ln}: steps= adds up a move or a spin; on a follow use repeat= or swing=`);
        const e = EASE[k.ease ?? 'linear'];
        if (!e) throw new Error(`line ${x.ln}: unknown ease "${k.ease}"${didYouMean(k.ease, Object.keys(EASE))} (${Object.keys(EASE).join(', ')})`);
        return { m: x, road, ease: e };
      });
      const f = followKf(name, segs, obj, D, n, back);
      return { wrap: true, css: f.css, origin: f.origin, follow: segs[0].road.args[0], turn: f.turn, legs: segs.length };
    }
    case 'move': {
      const [t0, t1] = span(a[0], ln), [fx, fy] = pair(kw.from ?? '0,0', ln), [tx, ty] = pair(kw.to ?? '0,0', ln);
      if (kw.steps !== undefined) return { wrap: true, css: sk(name, 'transform', t0, t1, (k) => `translate(${+(fx + k * (tx - fx)).toFixed(3)}px,${+(fy + k * (ty - fy)).toFixed(3)}px)`, D, ease) };
      return { wrap: true, css: rk(name, 'transform', [[t0, `translate(${fx}px,${fy}px)`], [t1, `translate(${tx}px,${ty}px)`]], D, ease) };
    }
    case 'fade': { const [t0, t1] = when(a[0], ln), [o0, o1] = level(a[1], ln); return { wrap: true, css: rk(name, 'opacity', [[t0, o0], [t1, o1]], D, ease) }; }
    case 'scale': {
      const [t0, t1] = when(a[0], ln), [s0, s1] = level(a[1], ln);
      const axis = kw.axis ?? obj.kw?._axis, f = (s) => (axis === 'x' ? `scale(${s},1)` : axis === 'y' ? `scale(1,${s})` : `scale(${s})`);
      return { wrap: true, origin: kw.origin ?? obj.kw?._origin, css: rk(name, 'transform', [[t0, f(s0)], [t1, f(s1)]], D, ease) };
    }
    case 'spin': { const [t0, t1] = span(a[0], ln), deg = num(a[1] ?? 360, ln); if (kw.steps !== undefined) return { wrap: true, origin: kw.origin, css: sk(name, 'transform', t0, t1, (k) => `rotate(${+(k * deg).toFixed(3)}deg)`, D, ease) }; return { wrap: true, origin: kw.origin, css: rk(name, 'transform', [[t0, 'rotate(0deg)'], [t1, `rotate(${deg}deg)`]], D, ease) }; }
    case 'color': {
      const t = String(a[0]).includes('..') ? span(a[0], ln) : [at(), at() + 0.2];
      const prop = kw.prop === 'stroke' ? 'stroke' : 'fill', own = obj.kw && obj.kw[prop];
      const c = String(a[1] ?? '').includes('>') || !own ? String(a[1] ?? '').split('>') : [own, String(a[1])]; // one color: from the shape's own
      if (c.length !== 2 || !c[1]) throw new Error(`line ${ln}: color needs "#from>#to"${own ? '' : ` (or give "${m.id}" a ${prop}= to start from)`}`);
      return { wrap: false, css: kf(name, prop, [[t[0], c[0]], [t[1], c[1]]], D, ease) };
    }
    case 'pulse': {
      const [t0, t1] = span(a[0], ln), p = num(kw.period ?? 1, ln), lo = kw.min ?? 0.2, pts = [];
      if (!(p >= 0.05)) throw new Error(`line ${ln}: pulse period must be at least 0.05s, e.g. period=0.8s`);
      // at rest (full) before and after the span; whole dips to min and back, the period stretched to fit the span
      const n = Math.max(1, Math.round((t1 - t0) / p)), q = (t1 - t0) / n;
      if (t1 > t0) for (let k = 0; k < n; k++) pts.push(...(k ? [] : [[t0, 1]]), [t0 + q * (k + 0.5), lo], [t0 + q * (k + 1), 1]);
      if (!pts.length) throw new Error(`line ${ln}: pulse needs a span that lasts, e.g. ${t0}s..${+(t0 + 2).toFixed(3)}s`);
      return { wrap: true, css: kf(name, 'opacity', pts, D) };
    }
    case 'draw': {
      // dash 1, gap 2: before the span the dash sits wholly before the path start, so no cap shows as a dot
      const [t0, t1] = span(a[0], ln);
      return { wrap: false, draw: true, css: kf(name, 'stroke-dashoffset', [[t0, 1], [t1, 0]], D, ease).replace('{0%{stroke-dashoffset:1}', '{0%{stroke-dashoffset:1.5}') };
    }
    case 'show': case 'hide': {
      const t = at(), [v0, v1] = m.kind === 'show' ? [0, 1] : [1, 0];
      return { wrap: true, css: kf(name, 'opacity', [[t, v0], [t + 0.001, v1]], D) };
    }
  }
}

/**
 * The fade, show and hide lines of each id as one opacity timeline in time order (D-048): a line starts from the value
 * before it unless it names one (`fade a 1s..2s 0..1`), a different value is a jump at its start, and op=0 on the
 * shape means "hidden until the first line". A part's own window is not part of it (it stays a separate gate).
 * Returns id -> { pts: [[t, value, ease?], ...], first: index of its first motion, n: lines, op0 }.
 */
function opacityChains(ast, warnings) {
  const lists = {}, out = {}, byId = Object.fromEntries(ast.objects.map((o) => [o.id, o]));
  ast.motions.forEach((m, i) => { if ((m.kind === 'fade' || m.kind === 'show' || m.kind === 'hide') && !m.part) (lists[m.id] ||= []).push([m, i]); });
  for (const [id, list] of Object.entries(lists)) {
    const o = byId[id], op0 = !!o && o.kw.op !== undefined && +o.kw.op <= 0.02;
    const rows = list.map(([m, i]) => {
      const { args: a, ln, kw } = m, fade = m.kind === 'fade';
      const [t0, t1] = fade ? when(a[0], ln) : ((t) => [t, t + 0.001])(num(a[0], ln, 'time'));
      const ease = fade ? EASE[kw.ease ?? 'linear'] : 'linear';
      if (!ease) throw new Error(`line ${ln}: unknown ease "${kw.ease}"${didYouMean(kw.ease, Object.keys(EASE))} (${Object.keys(EASE).join(', ')})`);
      // a fade with one value, show and hide go from wherever the shape is; a fade with "a..b" (or none: 0..1) names its start
      const named = fade && (a[1] === undefined || String(a[1]).includes('..'));
      const [v0, v1] = fade ? level(a[1], ln) : m.kind === 'show' ? [0, 1] : [1, 0];
      return { m, i, t0, t1, v0, v1, named, ease };
    }).sort((x, y) => x.t0 - y.t0 || (x.t1 - x.t0 > 0.002) - (y.t1 - y.t0 > 0.002) || x.i - y.i); // at one time, switches first
    const pts = [];
    let cur = op0 ? 0 : null, end = -Infinity, endLn = 0;
    for (const r of rows) {
      let { t0, t1 } = r;
      if (t0 < end - 1e-6) {
        // a line right after an instant one (show x 1s, fade x 1s..2s) is not an overlap; it just starts 1 ms later
        if (t0 < end - 0.005) warnings.push(`line ${r.m.ln}: this ${r.m.kind} starts at ${t0}s while line ${endLn} is still fading "${id}" until ${end}s; start it later`);
        t1 = Math.max(t1, end + 0.001) + (end - t0); t0 = end;
      }
      const from = r.named ? r.v0 : cur ?? (r.m.kind === 'show' ? 0 : 1);
      if (cur !== null && Math.abs(from - cur) > 1e-9) pts.push([t0, cur], [t0 + 0.001, from, r.ease], [Math.max(t1, t0 + 0.002), r.v1]);
      else pts.push([t0, from, r.ease], [t1, r.v1]);
      cur = r.v1; end = pts[pts.length - 1][0]; endLn = r.m.ln;
    }
    out[id] = { pts, first: rows[0].i, n: rows.length, op0 };
  }
  return out;
}
/** Value of a chain's points at time t (straight lines between points; easing is ignored here). */
const chainAt = (pts, t) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) if (t <= pts[k][0]) { const [a, va] = pts[k - 1], [b, vb] = pts[k]; return b - a < 1e-9 ? vb : va + ((vb - va) * (t - a)) / (b - a); }
  return pts[pts.length - 1][1];
};

/** Points of several `color` motions on one id and property: each starts from the color before it unless it names one. */
function colorChain(list, obj, warnings) {
  const prop = list[0].kw.prop === 'stroke' ? 'stroke' : 'fill', pts = [];
  let prev = obj && obj.kw ? obj.kw[prop] : undefined, end = -Infinity, endLn = 0;
  for (const m of [...list].sort((a, b) => num(String(a.args[0]).split('..')[0], a.ln, 'time') - num(String(b.args[0]).split('..')[0], b.ln, 'time'))) {
    const { args: a, ln } = m, t = String(a[0]).includes('..') ? span(a[0], ln) : [num(a[0], ln, 'time'), num(a[0], ln, 'time') + 0.2];
    const c = String(a[1] ?? '').includes('>') || !prev ? String(a[1] ?? '').split('>') : [prev, String(a[1])];
    if (c.length !== 2 || !c[1]) throw new Error(`line ${ln}: color needs "#from>#to"${prev ? '' : ` (or give "${m.id}" a ${prop}= to start from)`}`);
    const ease = EASE[m.kw.ease ?? 'linear'];
    if (!ease) throw new Error(`line ${ln}: unknown ease "${m.kw.ease}"${didYouMean(m.kw.ease, Object.keys(EASE))} (${Object.keys(EASE).join(', ')})`);
    if (t[0] < end - 1e-6) warnings.push(`line ${ln}: this color starts at ${t[0]}s while line ${endLn} is still changing "${m.id}" until ${end}s; start it later`);
    pts.push([Math.max(t[0], end), c[0], ease], [Math.max(t[1], end), c[1]]);
    prev = c[1]; end = Math.max(t[1], end); endLn = ln;
  }
  return { prop, pts };
}

/** Keyframes through several points; a point with an ease eases the segment that starts there. */
function chainCss(name, prop, pts, D) {
  pts = clipEnd(pts, D);
  const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`;
  const rows = [`0%{${prop}:${pts[0][1]}}`, ...pts.map(([t, v, e]) => `${pct(t)}{${prop}:${v}${e && e !== 'linear' ? `;animation-timing-function:${e}` : ''}}`), `100%{${prop}:${pts[pts.length - 1][1]}}`];
  return `@keyframes ${name}{${rows.join('')}}`;
}

/** Split subtitle words into lines that fit `max` px (about 0.47 em a character), balanced in length. */
function wrapWords(words, fs, max) {
  const len = (ws) => ws.join(' ').length * fs * 0.47, n = Math.max(1, Math.ceil(len(words) / max));
  if (n === 1) return [words];
  const lines = [], per = words.join(' ').length / n;
  let cur = [];
  for (const w of words) {
    if (cur.length && lines.length < n - 1 && (cur.join(' ').length + 1 + w.length / 2) > per) { lines.push(cur); cur = []; }
    cur.push(w);
  }
  return [...lines, cur];
}

/** Start time of each word (and the end), spreading t0..t1 by syllables plus a little per word and after punctuation. */
function wordTimes(words, t0, t1) {
  const wt = words.map((w) => Math.max(1, (w.toLowerCase().match(/[aeiouyäöüıéèàáíóú]+/g) || []).length) + 0.4 + (/[,.;:!?]$/.test(w) ? 0.6 : 0));
  const sum = wt.reduce((a, b) => a + b, 0), out = [t0];
  wt.forEach((v) => out.push(out.at(-1) + ((t1 - t0) * v) / sum));
  return out;
}

/** Browser speech language for a voice name: "piper:en_US-x" -> "en-US". */
const langOf = (v) => (v.startsWith('piper:') ? (v.slice(6).split('-')[0] || 'en').replace('_', '-') : v);

/**
 * `type id t0..t1 [cursor]`: reveal a text or code object character by character. One clip rect per
 * line grows in character steps (CSS steps()), so the cost is one keyframe per line, not per character.
 */
function typeMotion(m, o, name, D) {
  const { args: a, kw, ln } = m;
  if (o.kind !== 'text' && o.kind !== 'code') throw new Error(`line ${ln}: type needs a text or code object, "${o.id}" is a ${o.kind}`);
  const [t0, t1] = span(a[0], ln), g = textLines(o), n = g.lines.map((l) => Math.max(1, l.length)), N = n.reduce((p, v) => p + v, 0);
  const css = [], rects = [], cur = [];
  let t = t0;
  g.lines.forEach((l, i) => {
    const te = t + ((t1 - t0) * n[i]) / N, top = +(g.y[i] - g.size * 1.1).toFixed(1), w = +(n[i] * g.cw + 2 + 2 * g.pad).toFixed(1), x0 = +(g.x[i] - g.pad).toFixed(1);
    css.push(kf(`${name}_${i}`, 'width', [[t, '0px'], [te, `${w}px`]], D, `steps(${n[i]},end)`));
    rects.push(`<rect class="a" x="${x0}" y="${top}" width="0" height="${+(g.size * 1.5).toFixed(1)}" style="animation-name:${name}_${i}"/>`);
    cur.push([t, te, g.x[i], top + g.size * 0.25, n[i], w - 2 - 2 * g.pad]);
    t = te;
  });
  let cursor = '';
  if (a.includes('cursor') || kw.cursor !== undefined) {
    // translate() in character steps along each line; visible while typing and 0.6 s after
    const pct = (v) => `${Math.max(0, Math.min(100, (100 * v) / D)).toFixed(3)}%`, rows = [];
    cur.forEach(([s0, s1, x, y, k, w]) => rows.push(`${pct(s0)}{transform:translate(${x}px,${y}px);animation-timing-function:steps(${k},end)}`, `${pct(s1 - 1e-4)}{transform:translate(${x + w}px,${y}px);animation-timing-function:steps(1,end)}`));
    css.push(`@keyframes ${name}_c{0%{transform:translate(${cur[0][2]}px,${cur[0][3]}px)}${rows.join('')}100%{transform:translate(${cur.at(-1)[2] + cur.at(-1)[5]}px,${cur.at(-1)[3]}px)}}`);
    css.push(kf(`${name}_o`, 'opacity', [[t0 - 0.001, 0], [t0, 1], [t1 + 0.6, 1], [t1 + 0.601, 0]], D));
    cursor = `<g class="a" style="animation-name:${name}_o"><rect class="a" width="${+(g.size * 0.12).toFixed(1)}" height="${+(g.size * 1.1).toFixed(1)}" fill="${esc(kw.cursor && kw.cursor !== 'cursor' ? kw.cursor : o.kw.fill ?? (o.kind === 'code' ? '#d6deeb' : '#ffffff'))}" style="animation-name:${name}_c"/></g>`;
  }
  return { ln, name, css, svg: `<clipPath id="${name}">${rects.join('')}</clipPath>`, cursor };
}

/**
 * `count id t0..t1 a..b [step=s]`: the number in a text counts from a to b. Every value is a line of one text, stacked
 * under a clip as tall as one line, and one steps() keyframe moves the stack a line at a time, so a counter costs one
 * text and one animation however many values it shows. The text's own words around its number stay ("0%" -> "40%").
 */
const COUNT_MAX = 400;
function countMotion(m, o, name, D, notes) {
  const { args: a, kw, ln } = m;
  if (o.kind !== 'text') throw new Error(`line ${ln}: count needs a text object, "${o.id}" is a ${o.kind}`);
  const raw = String(o.args[1] ?? ''), hit = /(?<![\w-])-?\d+(?:\.\d+)?|\d+(?:\.\d+)?/.exec(raw); // a minus after a letter is a dash ("T-3")
  if (!hit) throw new Error(`line ${ln}: count needs a number in the text of "${o.id}", e.g. text ${o.id} 320,180 "0%"`);
  if (a[1] === undefined || !String(a[1]).includes('..')) throw new Error(`line ${ln}: count needs a time span and a range, e.g. count ${o.id} 1s..4s 0..100`);
  const [t0, t1] = String(a[0]).includes('..') ? span(a[0], ln) : [num(a[0], ln, 'time'), num(a[0], ln, 'time')];
  const [v0, v1] = String(a[1]).split('..').map((v) => num(v, ln));
  const dec = (v) => (String(v).split('.')[1] || '').length, places = Math.max(dec(String(a[1]).split('..')[0]), dec(String(a[1]).split('..')[1]), kw.step !== undefined ? dec(kw.step) : 0);
  let step = kw.step !== undefined ? Math.abs(num(kw.step, ln)) : 10 ** -places;
  if (!(step > 0)) throw new Error(`line ${ln}: step= must be above 0`);
  if (Math.abs(v1 - v0) / step > COUNT_MAX) {
    const k = Math.ceil(Math.abs(v1 - v0) / step / COUNT_MAX);
    notes.push(`line ${ln}: counting ${v0}..${v1} by ${step} is over ${COUNT_MAX} values, so it counts by ${+(step * k).toFixed(places)}`);
    step *= k;
  }
  const n = Math.floor(Math.abs(v1 - v0) / step + 1e-9), sgn = v1 >= v0 ? 1 : -1, values = [];
  for (let i = 0; i <= n; i++) values.push(v0 + sgn * i * step);
  if (Math.abs(values.at(-1) - v1) > 1e-9) values.push(v1);
  const words = values.map((v) => raw.slice(0, hit.index) + (+v.toFixed(places)).toFixed(places) + raw.slice(hit.index + hit[0].length));
  const size = +(o.kw.size ?? 16), gap = +(size * 1.6).toFixed(1), k = values.length - 1;
  const css = k ? [kf(name, 'transform', [[t0, 'translate(0px,0px)'], [Math.max(t1, t0 + 0.001), `translate(0px,${-k * gap}px)`]], D, `steps(${k},end)`)] : [];
  const [X, Y] = pair(o.args[0], o.ln);
  // pop: each value (the first at t0 too) scales in from 0 at its turn, as `scale 0..1 ease=back` would (D-061)
  let pop = null;
  if (a.slice(2).includes('pop') || kw.pop !== undefined) {
    const t1b = Math.max(t1, t0 + 0.001), at = [t0, ...Array.from({ length: k }, (_, j) => t0 + ((j + 1) * (t1b - t0)) / k)];
    const d = k ? Math.min(0.3, (0.6 * (t1b - t0)) / k) : 0.3, pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`;
    const rows = ['0%{transform:scale(1)}', ...at.flatMap((t) => [`${pct(t - 0.001)}{transform:scale(1)}`, `${pct(t)}{transform:scale(0);animation-timing-function:${EASE.back}}`, `${pct(t + d)}{transform:scale(1)}`]), '100%{transform:scale(1)}'];
    const w = Math.max(...words.map((x) => x.length)) * size * 0.58, cx = X + ({ start: w / 2, end: -w / 2 }[o.kw.anchor] ?? 0);
    pop = { name: `${name}p`, css: `@keyframes ${name}p{${rows.join('')}}`, origin: `${+cx.toFixed(1)}px ${+(Y - size * 0.35).toFixed(1)}px` };
    css.push(pop.css);
  }
  const clip = `<clipPath id="${name}"><rect x="-10000" y="${+(Y - size * 1.1).toFixed(1)}" width="20000" height="${+(size * 1.5).toFixed(1)}"/></clipPath>`;
  return { ln, name, css, clip, words, gap, x: X, pop };
}

/**
 * `words id 8s..24s "new moon,crescent,full"`: the text shows each word in turn, as `count` shows numbers: the first
 * from before the span, each next one rolling up in (0.2 s) at its turn, the last at the span's end (D-117).
 */
function wordsMotion(m, o, name, D) {
  const { args: a, ln } = m;
  if (o.kind !== 'text') throw new Error(`line ${ln}: words needs a text object, "${o.id}" is a ${o.kind}`);
  const when = String(a[0] ?? ''), cue = !when.includes('..') && /^[\d.]/.test(when);
  if (!when.includes('..') && !cue) throw new Error(`line ${ln}: words needs a time span or its change times, and a list, e.g. words ${o.id} 1s..4s "one,two,three" or words ${o.id} 2s,3.5s "one,two,three"`);
  const words = String(a[1] ?? '').split(',').map((w) => w.trim());
  if (words.length < 2 || words.some((w) => !w)) throw new Error(`line ${ln}: words needs two or more words with commas, e.g. words ${o.id} ${when} "one,two,three"`);
  const k = words.length - 1;
  // change times: given (`2s,3.5s`: one per word after the first) or evenly over the span, the last at its end
  let at, t0;
  if (cue) {
    at = when.split(',').map((x) => num(x, ln, 'time'));
    if (at.length !== k) throw new Error(`line ${ln}: words has ${words.length} words, so it needs ${k} change times (one per word after the first), not ${at.length}`);
    at.forEach((t, j) => { if (j && !(t > at[j - 1])) throw new Error(`line ${ln}: words change times must go forward: ${at[j - 1]}s then ${t}s`); });
    t0 = Math.max(0, at[0] - 0.2);
  } else {
    let t1;
    [t0, t1] = span(when, ln);
    at = Array.from({ length: k }, (_, j) => t0 + ((j + 1) * (t1 - t0)) / k);
  }
  const size = +(o.kw.size ?? 16), gap = +(size * 1.6).toFixed(1), pts = [[t0, 'translate(0px,0px)']];
  // each change rolls in over 0.2 s (at most half the time since the one before) and ends on its time
  for (let j = 1; j <= k; j++) {
    const d = Math.min(0.2, (at[j - 1] - (j > 1 ? at[j - 2] : t0)) / (cue && j === 1 ? 1 : 2));
    pts.push([Math.max(at[j - 1] - d, t0), `translate(0px,${-(j - 1) * gap}px)`], [at[j - 1], `translate(0px,${-j * gap}px)`]);
  }
  const [X, Y] = pair(o.args[0], o.ln);
  const clip = `<clipPath id="${name}"><rect x="-10000" y="${+(Y - size * 1.1).toFixed(1)}" width="20000" height="${+(size * 1.5).toFixed(1)}"/></clipPath>`;
  return { ln, name, css: [kf(name, 'transform', pts, D)], clip, words, gap, x: X, pop: null };
}

/** Every voice is brought to this level in the mix (RMS of its frames above −50 dBFS; bench/LOUDNESS.md, D-077). */
export const VOICE_DB = -19;
/** Gain of sfx, tone, notes and drums tracks in a scene with a voice: they were 3–4 dB louder than the voice (D-077). */
export const UNDER_VOICE = 0.5;
/** Gain that brings a voice track to VOICE_DB, with its peak kept at or below −1 dBFS. */
function voiceGain(xml, sr) {
  const t = xml.replace(/ at="[^"]*"/, ' at="0s"'), F = +/ frames="(\d+)"/.exec(t)[1];
  const m = xmlToModel(`<audio-code sr="${sr}" hop="${HOP}" samples="${(F + 1) * HOP}">\n${t}\n</audio-code>`);
  m.tracks[0].vol = 0.25; // never reaches the 0.98 normaliser; times 4 below
  const y = decodeModel(m).map((v) => v * 4), level = activeLevel(y, Math.round(sr * 0.023));
  if (level == null) return 1;
  let peak = 0;
  for (const v of y) peak = Math.max(peak, Math.abs(v));
  return Math.min(Math.pow(10, (VOICE_DB - level) / 20), Math.pow(10, -1 / 20) / peak);
}

async function soundPcm(s, opts, warnings, sr) {
  if (!['say', 'clip'].includes(s.kind)) return atRate(sr, () => synthPcm(s));
  const { args: a, kw, ln } = s;
  if (s.kind === 'say') {
    const pcm = opts.voice ? await opts.voice(a[0], { voice: kw.voice ?? opts.defaultVoice ?? 'en-us', rate: kw.rate ?? 150, sr }) : null;
    if (!pcm) warnings.push(`line ${ln}: no voice engine; subtitle timed by estimate, voice left to the player`);
    // peaks that would clip at VOICE_DB come down first, so every voice can reach it (bench/VOICE-PEAKS.md, D-078)
    return pcm && limitPeaks(pcm, sr, VOICE_DB);
  }
  if (!opts.clip) throw new Error(`line ${ln}: clip needs a file loader (CLI or playground drop)`);
  return opts.clip(a[0], { sr });
}

/** tone, sfx, drums and notes lines at full level (vol= is the track's gain in the mix); synchronous, so atRate holds for the whole render. */
function synthPcm(s) {
  try { return synthLine(s); } catch (e) { throw /^line \d+/.test(e.message) ? e : new Error(`line ${s.ln}: ${e.message}`); }
}

/**
 * A drums line that repeats for more than 8 s is written as lines of about 4 s each (whole bars, so the parts are
 * equal and become same= references, and the first sound waits for one part, not the whole line; D-100). The hits are
 * the same: drums() adds them up, so the parts add up to the whole line. A part's start is written to the microsecond
 * (`fine`), so the bars do not drift by the millisecond rounding of a track's at.
 */
export function inParts(s) {
  if (s.kind !== 'drums' || s.until == null) return [s];
  const bpm = +(s.kw.bpm ?? 120), len = String(s.args[0]).replace(/\s+/g, '').length * 30 / bpm;
  if (!(bpm >= 20 && bpm <= 400) || !(len > 0)) return [s]; // synthLine reports it
  const reps = Math.max(1, Math.floor((s.until - s.at) / len + 1e-9));
  if (reps * len <= 8) return [s];
  const k = Math.max(1, Math.round(4 / len));
  return Array.from({ length: Math.ceil(reps / k) }, (_, j) => {
    const at = +(s.at + j * k * len).toFixed(6);
    return { ...s, at, until: at + Math.min(k, reps - j * k) * len, fine: true };
  });
}

/** A positive length in seconds (tone length, notes step), at most a minute. */
const length = (v, ln, what) => { const x = num(v, ln, what); if (!(x > 0 && x <= 60)) throw new Error(`line ${ln}: ${what} must be above 0 and at most 60s, e.g. 0.2s`); return x; };

function synthLine(s) {
  const { args: a, kw, ln } = s;
  switch (s.kind) {
    case 'sfx': return sfx(a[0]);
    case 'tone': return chord(a[0], length(a[1] ?? 0.3, ln, 'tone length'), kw.wave ?? 'sine', 0.45);
    case 'drums': {
      const bpm = num(kw.bpm ?? 120, ln, 'bpm');
      if (!(bpm >= 20 && bpm <= 400)) throw new Error(`line ${ln}: bpm must be from 20 to 400, e.g. bpm=120`);
      const step = 30 / bpm, len = String(a[0]).replace(/\s+/g, '').length * step;
      return drums(a[0], step, s.until == null ? 1 : Math.max(1, Math.floor((s.until - s.at) / len + 1e-9)));
    }
    case 'notes': return notes(String(a[0]).split(','), length(a[1] ?? 0.2, ln, 'note step'), kw.wave ?? 'tri', 0.4);
  }
}

/**
 * Compile .reel source to an SVG string.
 * opts.sr: sample rate of the sound (default SR = 22050, 16000 for audio=small); synths, track times and <audio-code sr> follow it
 * opts.voice(text, {voice, rate, sr}) -> Float32Array at sr Hz, or null
 * opts.clip(name, {sr}) -> Float32Array at sr Hz
 * opts.image(name) -> data URI string for `image` lines
 * opts.preview: autoplaying loop without sound or script (for <img> embeds)
 * opts.reuse: Map of "text|voice" -> track XML from an earlier build
 * opts.lang: language to build (default the scene's lang=, "en"); opts.voiceFor(lang) -> voice name
 * opts.defaultVoice: voice name for `say` lines without voice= (default "en-us"; e.g. "piper:en_US-ljspeech-medium")
 */
/**
 * One language of a multilingual scene: `reel … langs=tr,de` plus `tr="…" de="…"` on say, sub, text and
 * code lines. Lines without a translation keep the base text; say lines get the language's voice.
 */
function localize(ast, lang, voiceFor) {
  const S = ast.scene;
  if (lang === S.lang) return;
  if (!S.langs.includes(lang)) throw new Error(`line ${S.ln}: language "${lang}" is not in langs=${S.langs.join(',') || '(none)'}`);
  for (const o of ast.objects) if ((o.kind === 'text' || o.kind === 'code') && o.kw[lang] !== undefined) o.args[1] = o.kw[lang];
  for (const t of ast.subs) if (t.kw[lang] !== undefined) t.text = t.kw[lang];
  for (const s of ast.sounds) if (s.kind === 'say') {
    if (s.kw[lang] !== undefined) s.args[0] = s.kw[lang];
    if (s.kw.voice === undefined) s.kw.voice = voiceFor ? voiceFor(lang) : lang;
  }
}

/** A voice that ends at most this many seconds after the reel lengthens it (D-042); further is a warning. */
export const LATE_VOICE = 1.5;
/** The same for a last voice written `say +…`: it was asked to wait its turn, so the reel waits longer (D-060). */
export const LATE_CHAIN = 5;

/**
 * Compile a scene. When the last voice runs up to LATE_VOICE s (LATE_CHAIN s for `say +…`) past the end, the length on the reel line (or the last
 * part line of an `auto` reel) is raised to the voice end + 0.3 s and the scene is compiled again, reusing its voices.
 */
/**
 * The same SVG without its page-unique prefix (D-093): what a hand-written file would say. Used where names are
 * compared or counted (tests, the token benchmark), never for output.
 */
export function unprefixed(svg) {
  const P = (/^<svg [^>]* id="(r[0-9a-z]+)"/.exec(svg) || [])[1];
  if (!P) return svg;
  return svg.replace(` id="${P}"`, '').replaceAll(`${P}_title`, 'tinyreel.title').replaceAll(`${P}_desc`, 'tinyreel.desc').replaceAll(`#${P} .`, '.').replaceAll(P, '');
}

/** FNV-1a over a string's UTF-16 units (deterministic, no dependency). */
function fnvHash(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return h; }

/**
 * Prefix the names one video defines for the whole page when pasted inline: @keyframes and the animation-name lists
 * that use them, ids that url(#…) or href="#…" point to, and the .a/.w rules (scoped to the root's id). Shape ids
 * that nothing refers to stay as written.
 */
function scopeNames(visual, P) {
  const style = (t, f) => t.replace(/<style>([\s\S]*?)<\/style>/g, (m, css) => `<style>${f(css)}</style>`);
  const kf = new Set([...visual.matchAll(/@keyframes ([\w-]+)\{/g)].map((m) => m[1]));
  const ids = new Set([...visual.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  const refs = new Set([...visual.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)].map((m) => m[1] ?? m[2]).filter((x) => ids.has(x)));
  let v = style(visual, (css) => css.replace(/@keyframes ([\w-]+)\{/g, (m, n) => `@keyframes ${P}${n}{`).replace(/(^|[{}]\s*)\.([aw])\{/g, (m, b, c) => `${b}#${P} .${c}{`));
  v = v.replace(/animation-name:([^;"}]+)/g, (m, l) => `animation-name:${l.split(',').map((n) => (kf.has(n.trim()) ? P + n.trim() : n)).join(',')}`);
  if (refs.size) v = v.replace(/ id="([^"]+)"/g, (m, n) => (refs.has(n) ? ` id="${P}${n}"` : m)).replace(/url\(#([^)]+)\)/g, (m, n) => (refs.has(n) ? `url(#${P}${n})` : m)).replace(/href="#([^"]+)"/g, (m, n) => (refs.has(n) ? `href="#${P}${n}"` : m));
  return v;
}

export async function compile(src, opts = {}) {
  const r = await compileOnce(src, opts), x = r.late;
  delete r.late;
  if (!x || x.end - x.D > x.cap + 1e-9) return r;
  const D2 = Math.ceil((x.end + 0.3) * 10) / 10, lines = src.split('\n'), i = x.ln - 1;
  const len = x.part ? +(x.part.len + D2 - x.D).toFixed(2) : D2;
  const tok = lines[i].trim().split(/\s+/)[x.part ? 1 : 2];
  lines[i] = lines[i].replace(tok, `${len}s`);
  const reuse = new Map([...(opts.reuse ?? []), ...voiceCache(r.svg)]);
  const r2 = await compileOnce(lines.join('\n'), { ...opts, reuse });
  delete r2.late;
  r2.stats.sourceBytes = src.length;
  r2.notes.push(`line ${x.voiceLn}: voice ends at ${x.end.toFixed(2)}s, after the reel (${x.D}s), so ${x.part ? `part "${x.part.name}" is now ${len}s and ` : ''}the reel is now ${D2}s`);
  return r2;
}


/**
 * Moves on one id add up (each holds its end). A later move whose from= is exactly where the moves before left the
 * shape (not 0,0), and that starts after they end, was written as places, not steps: read it as the step it means
 * and say so (D-138). Moves with repeat=, swing= or steps= are left alone.
 */
function moveChains(ast, notes) {
  const ofId = {}, r = (x) => +x.toFixed(3);
  for (const m of ast.motions) if (m.kind === 'move' && m.kw.repeat === undefined && m.kw.swing === undefined && m.kw.steps === undefined) (ofId[m.id] ||= []).push(m);
  for (const list of Object.values(ofId)) {
    if (list.length < 2) continue;
    let acc = [0, 0], end = -Infinity;
    try {
      const at = list.map((m) => [m, ...String(m.args[0]).split('..').map((x) => num(x, m.ln, 'time'))]).sort((p, q) => p[1] - q[1] || p[0].ln - q[0].ln);
      for (const [m, t0, t1] of at) {
        const to = pair(m.kw.to ?? '0,0', m.ln);
        if (m.kw.from !== undefined && (acc[0] || acc[1]) && t0 >= end - 1e-6) {
          const from = pair(m.kw.from, m.ln);
          if (Math.abs(from[0] - acc[0]) < 1e-6 && Math.abs(from[1] - acc[1]) < 1e-6) {
            const step = `${r(to[0] - acc[0])},${r(to[1] - acc[1])}`;
            notes.push(`line ${m.ln}: moves on "${m.id}" add up and it is already at ${r(acc[0])},${r(acc[1])}, so from=${m.kw.from} to=${m.kw.to ?? '0,0'} is read as places: a step of to=${step}`);
            m.kw.from = '0,0';
            m.kw.to = step;
            to[0] -= acc[0];
            to[1] -= acc[1];
          }
        }
        acc = [acc[0] + to[0], acc[1] + to[1]];
        end = Math.max(end, t1 ?? t0);
      }
    } catch {
      // a bad time or pair is reported where the move is compiled
    }
  }
}
async function compileOnce(src, opts = {}) {
  const ast = parse(src), { scene: S } = ast, D = S.dur, warnings = [...ast.warnings];
  localize(ast, opts.lang ?? S.lang, opts.voiceFor);
  const css = [], wraps = {}, shapeAnims = {}, drawIds = new Set(), drawNames = {}, follows = [];
  const byId = Object.fromEntries(ast.objects.map((o) => [o.id, o])), parents = new Set(ast.objects.map((o) => o.kw.in).filter(Boolean)), typed = {}, counted = {}, colored = {};
  // several colors on one id and property become one animation, in time order (D-044)
  for (const m of ast.motions) if (m.kind === 'color') (colored[`${m.id}|${m.kw.prop === 'stroke' ? 'stroke' : 'fill'}`] ||= []).push(m);
  const chained = new Map();
  for (const list of Object.values(colored)) if (list.length > 1) {
    const segs = colorChain(list, byId[list[0].id], warnings);
    list.forEach((m, i) => chained.set(m, i === 0 ? segs : null));
  }
  const notes = [...(ast.notes ?? [])];
  moveChains(ast, notes);
  // fade, show and hide lines on one id are one opacity timeline (D-048); op=0 on the shape means "hidden until the
  // first of them" (or until a pulse), not a factor that keeps it hidden for the whole reel (D-047)
  const chains = opacityChains(ast, warnings);
  for (const o of ast.objects) if (o.kw.op !== undefined && +o.kw.op <= 0.02) {
    const c = chains[o.id], m = c ? ast.motions[c.first] : ast.motions.find((x) => x.id === o.id && x.kind === 'pulse');
    if (m) { notes.push(`line ${o.ln}: "${o.id}" has op=${o.kw.op}, so it is hidden until line ${m.ln} (${m.kind} at ${parseFloat(m.args[0])}s) brings it in`); delete o.kw.op; }
  }
  offFrame(ast, S, warnings, notes);
  relativeChildren(ast, S, warnings);
  unreadWords(ast, warnings);
  const shown = showing(ast, chains);
  if (emptyPoster(ast, S, warnings, notes, shown)) neverSeen(ast, S, warnings, shown, chains);
  besideIcon(ast, S, notes, shown);
  coverText(ast, S, warnings, shown);
  // several follow lines on one shape, or from=/to=, are one timeline of legs (D-127)
  const followsOf = {};
  for (const m of ast.motions) if (m.kind === 'follow') (followsOf[m.id] ||= []).push(m);
  for (const list of Object.values(followsOf)) if (list.length > 1 || list.some((m) => m.kw.from !== undefined || m.kw.to !== undefined)) {
    list.sort((p, q) => num(String(p.args[0]).split('..')[0], p.ln, 'time') - num(String(q.args[0]).split('..')[0], q.ln, 'time') || p.ln - q.ln);
    list.forEach((m, k) => (k ? (m._skip = true) : (m._chain = list)));
  }
  ast.motions.forEach((m, i) => {
    const name = `k${i}`;
    if (m._skip) return;
    if (m.kind === 'count' || m.kind === 'words') {
      if (counted[m.id]) throw new Error(`line ${m.ln}: "${m.id}" is already counted by line ${counted[m.id].ln}`);
      if (!byId[m.id]) throw new Error(`line ${m.ln}: unknown id "${m.id}"`);
      counted[m.id] = (m.kind === 'count' ? countMotion : wordsMotion)(m, byId[m.id], name, D, notes);
      css.push(...counted[m.id].css);
      return;
    }
    if (m.kind === 'type') {
      if (typed[m.id]) throw new Error(`line ${m.ln}: "${m.id}" is already typed by line ${typed[m.id].ln}`);
      typed[m.id] = typeMotion(m, byId[m.id], name, D);
      css.push(...typed[m.id].css);
      return;
    }
    const c = (m.kind === 'fade' || m.kind === 'show' || m.kind === 'hide') && !m.part ? chains[m.id] : null;
    if (c && (c.n > 1 || c.op0) && (m.kw.repeat ?? m.kw.swing) !== undefined) throw new Error(`line ${m.ln}: ${m.kw.repeat !== undefined ? 'repeat' : 'swing'}= on a fade needs it to be the only fade, show or hide on "${m.id}" (and no op=0 on it)`);
    if (c && (c.n > 1 || c.op0)) {
      if (c.first === i) css.push(chainCss(name, 'opacity', c.pts, D)), (wraps[m.id] ||= []).push({ name });
      return;
    }
    if (chained.has(m)) {
      const segs = chained.get(m);
      if (segs) (shapeAnims[m.id] ||= []).push(name), css.push(chainCss(name, segs.prop, segs.pts, D));
      return;
    }
    const r = motionCss(m, name, D, byId[m.id], byId);
    css.push(r.css);
    if (r.follow) follows.push({ name, d: r.follow, turn: r.turn, legs: r.legs });
    // a spin on a shape with children turns about the shape itself, not the box around it and its children (a harbour
    // on the Earth's edge made it wobble, phase 158); a scale keeps the box: a cloud of a rect and circles grows as one
    const own = !r.origin && m.kind === 'spin' && parents.has(m.id) && byId[m.id]?.kind !== 'text' ? centreOf(byId[m.id]) : null;
    if (r.wrap) (wraps[m.id] ||= []).push({ name, origin: r.origin ?? (own ? `${+own[0].toFixed(2)},${+own[1].toFixed(2)}` : undefined) });
    else (shapeAnims[m.id] ||= []).push(name);
    if (r.draw) drawIds.add(m.id), (drawNames[m.id] ||= []).push(name);
  });

  // a motion whose span ends after the reel is cut off before it is done (phase 151); repeat=, swing= and steps=
  // past the end are left alone: a loop that runs to the end is what models mean by them
  for (const m of ast.motions) {
    const a = String(m.args[0] ?? '');
    if (!/^[\d.]+s?(\.\.[\d.]+s?|(,[\d.]+s?)+)$/.test(a)) continue;
    const end = Math.max(...a.split(/\.\.|,/).map(parseFloat));
    if (end > D + 0.05) warnings.push(`line ${m.ln}: ${m.kind} "${m.id}" ends at ${+end.toFixed(2)}s, past the end of the ${D}s reel, so it is cut off; make the reel ${+(Math.ceil(end * 10) / 10).toFixed(1)}s or longer${ast.parts.length ? ' (or the last part longer)' : ''}, or end it sooner`);
  }

  // sound tracks + subtitles
  const tracks = [], subs = ast.subs.map((s) => ({ ...s }));
  let soundBytes = 0;
  const dv = opts.defaultVoice ?? 'en-us', voices = [];
  if (!PRESETS[S.audio]) throw new Error(`line ${S.ln}: unknown audio="${S.audio}"${didYouMean(S.audio, Object.keys(PRESETS))} (${Object.keys(PRESETS).join(', ')})`);
  const sr = opts.sr ?? (S.audio === 'small' ? SR_SMALL : SR); // small keeps 16 kHz: fewer frames a second
  if (!Number.isInteger(sr) || sr < 8000 || sr > 48000) throw new Error(`sample rate ${sr}: use a whole number of Hz from 8000 to 48000`);
  const enc = S.audio === 'speech' ? '' : S.audio; // non-default presets are named on the track, so reuse never mixes them
  const voiced = ast.sounds.some((s) => s.kind === 'say');
  for (const s of opts.wholeLines ? ast.sounds : ast.sounds.flatMap(inParts)) {
    if (s.after !== undefined) { const p = voices.at(-1); s.at = +(Math.max(p ? p.t1 : 0, s.at) + s.after).toFixed(3); }
    const vname = s.kw.voice ?? dv;
    const key = s.kind === 'say' ? `${s.args[0]}|${vname}|${s.kw.rate ?? 150}${enc && `|${enc}`}${sr !== SR ? `|${sr}` : ''}` : null;
    const reused = key && opts.reuse && opts.reuse.get(key);
    let dur, xml;
    const attrs = { id: `s${tracks.length}`, kind: s.kind === 'say' ? 'voice' : s.kind, at: `${s.fine && Math.abs(s.at - +s.at.toFixed(3)) > 1e-9 ? s.at.toFixed(6) : s.at.toFixed(3)}s` };
    if (s.kind === 'say') Object.assign(attrs, { text: s.args[0], voice: vname, rate: s.kw.rate ?? 150 });
    if (enc) attrs.enc = enc;
    if (reused) {
      xml = reused.replace(/ at="[^"]*"/, ` at="${s.at.toFixed(3)}s"`);
      dur = (+/frames="(\d+)"/.exec(reused)[1] * HOP) / sr;
    } else {
      const pcm = await soundPcm(s, opts, warnings, sr);
      if (pcm) {
        // noise level every frame for voices, tones, notes, sfx and drums: set every 4 frames it carries speech into the pauses (bench/VOICE-FIDELITY.md)
        // frames that hold an attack are coded short in every kind (codeaudio v0.2; D-075, D-076)
        // opts.lint: warnings and timing only; the track keeps its length but no sound (the MDCT is most of the build time)
        const tr = opts.lint ? { frames: Math.floor((pcm.length + HOP) / HOP) + 1, groups: [], bands: [] }
          : encodeTrack(pcm, { preset: S.audio, ...(['sfx', 'drums', 'say'].includes(s.kind) ? { knot: 1 } : {}), ...(['say', 'tone', 'notes'].includes(s.kind) && S.audio !== 'small' ? VOICE : {}), ...(['sfx', 'drums'].includes(s.kind) && S.audio !== 'small' ? HITS : {}), ...opts.encode });
        xml = trackToXml(tr, attrs, sr);
        dur = (tr.frames * HOP) / sr; // same as a reused track, so rebuilds are byte-identical
      } else {
        xml = trackToXml({ frames: 0, groups: [], bands: [] }, { ...attrs, lang: langOf(vname) });
        dur = estimateSpeech(s.args[0]);
      }
    }
    // vol= is the track's gain in the mix (the PCM is encoded at full level); a voice is also brought to VOICE_DB, and
    // in a scene with a voice, effects and music sit under it
    if (/ frames="[1-9]/.test(xml)) {
      let g = s.kw.vol !== undefined ? num(s.kw.vol, s.ln) : 1;
      if (s.kind === 'say' && !opts.lint) g *= voiceGain(xml, sr);
      if (voiced && ['sfx', 'tone', 'notes', 'drums'].includes(s.kind)) g *= UNDER_VOICE;
      xml = xml.replace(/^<track\b[^>]*>/, (t) => t.replace(/ vol="[^"]*"/, '').replace(/ frames="/, g === 1 ? ' frames="' : ` vol="${+g.toFixed(3)}" frames="`));
    }
    tracks.push(xml);
    soundBytes += xml.length;
    const shown = s.kind === 'say' && s.kw.nosub === undefined && !('nosub' in s.kw) && !s.args.includes('nosub');
    if (s.kind === 'say') voices.push({ ln: s.ln, t0: s.at, t1: s.at + dur, track: tracks.length - 1, sub: shown ? subs.length : -1 });
    if (shown) subs.push({ t0: s.at, t1: s.at + dur, text: s.args[0] });
  }

  // voices must not talk over each other or past the end
  // a voice that starts up to 0.5 s early is moved to just after the one before it (a note, not a warning)
  voices.sort((a, b) => a.t0 - b.t0).forEach((v, i) => {
    const p = voices[i - 1];
    if (p && v.t0 < p.t1 - 0.05 && p.t1 - v.t0 <= 0.5) {
      const t0 = Math.round((p.t1 + 0.15) * 100) / 100, d = t0 - v.t0;
      notes.push(`line ${v.ln}: voice moved from ${v.t0.toFixed(2)}s to ${t0.toFixed(2)}s, after line ${p.ln}`);
      tracks[v.track] = tracks[v.track].replace(/ at="[^"]*"/, ` at="${t0.toFixed(3)}s"`);
      if (v.sub >= 0) subs[v.sub] = { ...subs[v.sub], t0, t1: subs[v.sub].t1 + d };
      v.t0 = t0; v.t1 += d;
    }
    if (p && v.t0 < p.t1 - 0.05) warnings.push(`line ${v.ln}: voice starts at ${v.t0.toFixed(2)}s while line ${p.ln} speaks until ${p.t1.toFixed(2)}s; move it to ${(p.t1 + 0.2).toFixed(1)}s or later (or write say +0.2s)`);
    if (v.t1 > D + 0.05) warnings.push(`line ${v.ln}: voice ends at ${v.t1.toFixed(2)}s, after the reel (${D}s)`);
  });
  const last = voices.reduce((a, v) => (!a || v.t1 > a.t1 ? v : a), null);
  const chainEnd = last && ast.sounds.find((x) => x.ln === last.ln)?.after !== undefined;
  const late = last && last.t1 > D + 0.05 && !opts.noLengthen ? { end: last.t1, D, cap: chainEnd ? LATE_CHAIN : LATE_VOICE, voiceLn: last.ln, ln: ast.parts.length ? ast.parts.at(-1).ln : S.ln, part: ast.parts.length ? { len: ast.parts.at(-1).len, name: ast.parts.at(-1).name } : null } : null;
  if (late && late.end - D <= late.cap + 1e-9) warnings.splice(0, warnings.length, ...warnings.filter((w) => !/after the reel/.test(w)));

  // images: embedded as data URIs (opts.image(name) -> "data:image/png;base64,…")
  for (const o of ast.objects) if (o.kind === 'image') {
    if (!opts.image) throw new Error(`line ${o.ln}: image needs a file loader (CLI)`);
    o.href = await opts.image(o.args[2] ?? '');
    if (o.href.length > 50 * 1024) warnings.push(`line ${o.ln}: image "${o.args[2]}" adds ${Math.round(o.href.length / 1024)} KB; consider a smaller file`);
  }

  // 3D shots (tools/shot3d.mjs): a strip of frames moved one frame height per 1/fps, from at= on (loop repeats to the end)
  for (const o of ast.objects) if (o.kind === 'shot') {
    if (!opts.shot) throw new Error(`line ${o.ln}: shot needs a file loader (CLI)`);
    const txt = await opts.shot(o.args[2] ?? ''), vb = /viewBox="([^"]+)"/.exec(txt), fps = +(/data-fps="([\d.]+)"/.exec(txt) || [])[1];
    if (!vb || !fps) throw new Error(`line ${o.ln}: "${o.args[2]}" is not a shot file (make one with tools/shot3d.mjs)`);
    const [, , w, h] = vb[1].split(/\s+/).map(Number), frames = txt.split('<g class="f">').slice(1).map((f) => f.slice(0, f.lastIndexOf('</g>')));
    const n = frames.length, t0 = num(o.kw.at ?? 0, o.ln, 'time'), len = n / fps, name = `shot_${o.id}`;
    const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`, rows = [`0%{transform:translate(0px,0px)}`];
    for (let s0 = t0; s0 < D - 1e-6; s0 += len) {
      const s1 = Math.min(s0 + len - 1 / fps, D), k = Math.max(1, Math.round((s1 - s0) * fps));
      rows.push(`${pct(s0)}{transform:translate(0px,0px);animation-timing-function:steps(${k},end)}`, `${pct(s1)}{transform:translate(0px,${-k * h}px);animation-timing-function:steps(1,end)}`);
      if (o.kw.loop === undefined && !o.args.includes('loop')) break;
      if (s0 + len < D - 1e-6) rows.push(`${pct(s0 + len - 1e-4)}{transform:translate(0px,${-k * h}px);animation-timing-function:steps(1,end)}`);
    }
    css.push(`@keyframes ${name}{${rows.join('')}}`);
    o.shot = { w, h, fps, frames, name, bg: (/data-bg="([^"]+)"/.exec(txt) || [])[1] };
    if (txt.length > 400 * 1024) warnings.push(`line ${o.ln}: shot "${o.args[2]}" adds ${Math.round(txt.length / 1024)} KB; try fewer fps, a shorter --dur or a smaller --size`);
  }

  // object tree
  const kids = {};
  for (const o of ast.objects) if (o.kw.in) (kids[o.kw.in] ||= []).push(o);
  const render = (o) => {
    const extra = [];
    let maskSvg = '';
    // a dashed shape cannot also be drawn by its own dash array: a solid copy in a mask is drawn and shows the dashes
    const dashDraw = drawIds.has(o.id) && o.kw.dash, own = (shapeAnims[o.id] || []).filter((n) => !dashDraw || !drawNames[o.id].includes(n));
    if (own.length) extra.push(`class="a" style="animation-name:${own.join(',')}"`);
    if (drawIds.has(o.id) && !dashDraw) extra.push('pathLength="1" stroke-dasharray="1 2"');
    if (dashDraw) {
      const w = (+o.kw.width || 1) + 2, copy = { ...o, kw: { ...o.kw, dash: undefined, op: undefined, stroke: '#fff', fill: 'none', width: w } };
      maskSvg = `<mask id="dm_${o.id}" maskUnits="userSpaceOnUse" x="-10000" y="-10000" width="20000" height="20000">${shape(copy, `class="a" style="animation-name:${drawNames[o.id].join(',')}" pathLength="1" stroke-dasharray="1 2"`)}</mask>`;
      extra.push(`mask="url(#dm_${o.id})"`);
    }
    const ty = typed[o.id];
    if (ty) extra.push(`clip-path="url(#${ty.name})"`);
    if (ty && counted[o.id]) throw new Error(`line ${counted[o.id].ln}: "${o.id}" is typed and counted; use one`);
    let body = shape(o, extra.join(' '));
    const co = counted[o.id];
    if (co) {
      const lines = co.words.map((w, i) => `<tspan x="${co.x}"${i ? ` dy="${co.gap}"` : ''}>${esc(w)}</tspan>`).join('');
      body = body.replace(/>[^<]*<\/text>$/, `>${lines}</text>`);
      body = `${co.clip}<g clip-path="url(#${co.name})"><g${co.css.length && co.css[0].startsWith(`@keyframes ${co.name}{`) ? ` class="a" style="animation-name:${co.name}"` : ''}>${body}</g></g>`;
      if (co.pop) body = `<g class="a" style="transform-box:view-box;transform-origin:${co.pop.origin};animation-name:${co.pop.name}">${body}</g>`;
    }
    let inner = maskSvg + (ty ? ty.svg : '') + body + (ty ? ty.cursor : '') + (kids[o.id] || []).map(render).join('');
    for (const w of (wraps[o.id] || []).slice().reverse()) {
      const org = w.origin ? `transform-box:view-box;transform-origin:${w.origin.replace(',', 'px ')}px;` : 'transform-box:fill-box;transform-origin:center;';
      inner = `<g class="a" style="${org}animation-name:${w.name}">${inner}</g>`;
    }
    return `<g id="${o.id}">${inner}</g>`;
  };
  const body = ast.objects.filter((o) => !o.kw.in).map(render);
  // a subtitle that would still show when the next one starts ends there (overlapping voices are warned about above)
  const order = subs.map((s, i) => i).sort((a, b) => subs[a].t0 - subs[b].t0 || a - b);
  order.forEach((k, n) => { const nx = subs[order[n + 1]]; if (nx && nx.t0 > subs[k].t0 && subs[k].t1 > nx.t0 - 0.15) subs[k] = { ...subs[k], t1: Math.max(subs[k].t0 + 0.2, nx.t0 - 0.15) }; });
  if (S.words && subs.length) css.push('.w{animation-timing-function:step-end}');
  const fs = Math.round(S.h / 20), ink = S.sub === 'dark' ? '#11151c' : '#fff', lit = S.sub === 'dark' ? '#c2410c' : '#ffd166';
  subs.forEach((s, i) => {
    css.push(kf(`u${i}`, 'opacity', [[s.t0, 0], [s.t0 + 0.12, 1], [s.t1, 1], [s.t1 + 0.15, 0]], D));
    const words = String(s.text).split(/\s+/).filter(Boolean), lines = wrapWords(words, fs, S.w - 16);
    let inner = esc(s.text);
    if (S.words || lines.length > 1) {
      // sub=words: each word lights up for its share of the line, by syllables (no aligner)
      const at = S.words ? wordTimes(words, s.t0, s.t1) : null;
      let k = 0;
      inner = lines.map((ln, li) => `<tspan x="${S.w / 2}"${li ? ' dy="1.2em"' : ''}>${ln.map((w) => {
        const j = k++;
        if (!at) return esc(w);
        const p = (t) => `${+Math.max(0, Math.min(100, (100 * t) / D)).toFixed(2)}%`;
        css.push(`@keyframes u${i}w${j}{0%,${p(at[j + 1])}{fill:${ink}}${p(at[j])}{fill:${lit}}}`); // held by .w (step-end)
        return `<tspan class="a w" style="animation-name:u${i}w${j}">${esc(w)}</tspan>`;
      }).join(' ')}</tspan>`).join('');
    }
    const y = +(S.h - 22 - (lines.length - 1) * fs * 1.2).toFixed(1);
    body.push(`<g class="a sub" style="animation-name:u${i}"><text x="${S.w / 2}" y="${y}" text-anchor="middle" font-size="${fs}" fill="${ink}" stroke="${S.sub === 'dark' ? '#fff' : '#000'}" stroke-opacity=".6" stroke-width="4" paint-order="stroke" data-t="${s.t0.toFixed(2)}..${s.t1.toFixed(2)}">${inner}</text></g>`);
  });

  const base = opts.preview
    ? `.a{animation-duration:${D}s;animation-timing-function:linear;animation-fill-mode:both;animation-iteration-count:infinite}\n@media (prefers-reduced-motion:reduce){.a{animation-play-state:paused;animation-delay:-${+(S.poster ?? D / 2).toFixed(3)}s}}`
    // paused at the poster frame, so an <img> of the player build (no script) shows the poster, not an empty 0 s;
    // the player takes the delay off and seeks itself
    : `.a{animation-duration:${D}s;animation-timing-function:linear;animation-fill-mode:both;animation-play-state:paused;animation-delay:-${+(S.poster ?? D / 2).toFixed(3)}s}`;
  const audio = !opts.preview && tracks.length
    // tracks in start order (ties keep the scene's order): a player reading a file that is still loading knows every
    // track up to a time once one starting after it has arrived (D-096)
    ? `<audio-code sr="${sr}" hop="${HOP}" samples="${Math.round(D * sr)}">\n${sameOnce(tracks.map((x, i) => [parseFloat(/ at="([^"]*)"/.exec(x)[1]), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2])).join('\n')}\n</audio-code>` : '';
  const script = opts.preview ? '' : `<script><![CDATA[\n${runtimeSource()}\n]]></script>`;
  let visual = `<style>${base}\n${css.join('\n')}</style>\n<rect width="${S.w}" height="${S.h}" fill="${esc(S.bg)}"/>\n${body.join('\n')}`;
  // a name and the voice script for screen readers: reel title=, else the first text line; ids no scene id can take
  const name = S.title ?? ast.objects.find((o) => o.kind === 'text' && String(o.args[1] ?? '').trim())?.args[1] ?? 'tinyreel scene';
  const said = ast.sounds.filter((s) => s.kind === 'say' && s.at !== undefined).sort((x, y) => x.at - y.at || x.ln - y.ln).map((s) => String(s.args[0]).trim()).join(' ');
  // Names that would collide when several videos are pasted into one HTML page (keyframes, referenced ids, the .a/.w
  // rules) get a prefix from a hash of this video's picture: the same scene gives the same bytes (D-093).
  const P = `r${(fnvHash(visual + name + said) >>> 0).toString(36).slice(0, 5)}`;
  visual = scopeNames(visual, P);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S.w} ${S.h}" width="${S.w}" height="${S.h}" font-family="${esc(S.font)}" data-duration="${D}"${S.poster !== null ? ` data-poster="${S.poster}"` : ''}${ast.parts.length ? ` data-parts="${esc(ast.parts.map((q) => `${+(+q.t0).toFixed(3)} ${String(q.name).replace(/[|\s]+/g, '-')}`).join('|'))}"` : ''} id="${P}" role="img" aria-labelledby="${P}_title${said ? ` ${P}_desc` : ''}">
<title id="${P}_title">${esc(String(name).replace(/\s+/g, ' ').trim())}</title>${said ? `<desc id="${P}_desc">${esc(said)}</desc>` : ''}
<!-- made with tinyreel: https://github.com/muskec06/tinyreel -->
${visual}
${script}
${audio}
</svg>
`;
  // Compiler warnings give absolute times: name the part so a model can map them back to its local times.
  const partOf = (ln) => ast.parts.findLast((p) => p.ln <= ln);
  for (let i = ast.warnings.length; i < warnings.length; i++) {
    const p = partOf(+(/^line (\d+):/.exec(warnings[i]) || [])[1]);
    if (p && !warnings[i].includes('part "')) warnings[i] += ` (in part "${p.name}", which starts at ${p.t0}s)`;
  }
  return {
    svg, warnings, notes, late,
    // follow keyframes and their path, so tools/bench.mjs can count what a hand-written offset-path would cost
    follows,
    // voice times as the author wrote them (inside a part, from the part's start) and on the reel's clock (abs)
    voices: voices.map(({ ln, t0, t1 }) => { const p = partOf(ln), o = p ? p.t0 : 0; return { ln, t0: +(t0 - o).toFixed(2), t1: +(t1 - o).toFixed(2), ...(p ? { part: p.name } : {}), abs: [+t0.toFixed(2), +t1.toFixed(2)] }; }),
    stats: { bytes: svg.length, visualBytes: visual.length, audioBytes: audio.length, runtimeBytes: script.length, tracks: tracks.length, duration: D, sourceBytes: src.length },
  };
}

/** One line with every voice's real start and end (after nudges) when a voice warning needs it, else ''. */
export function voiceTimes(r) {
  if (!r.voices?.length || !r.warnings.some((w) => /: voice (starts|ends) /.test(w))) return '';
  return `voice times: ${r.voices.map((v) => `line ${v.ln} ${v.t0.toFixed(2)}–${v.t1.toFixed(2)} s${v.part ? ` in "${v.part}"` : ''}`).join(' · ')}`;
}

/** Voice name of the first voiced track in an earlier build, e.g. "piper:en_US-ljspeech-medium". */
export const builtVoice = (svg) => (/<track\b[^>]*kind="voice"[^>]*voice="([^"]+)"[^>]*frames="[1-9]/.exec(svg) || [])[1] || null;

/**
 * A track whose coded data and attributes (all but id and at) equal an earlier track's is written as a reference,
 * <track … same="id"></track>, with no data (codeaudio v0.3; a loop's repeats are written once, D-097).
 */
export function sameOnce(xmls) {
  const first = new Map();
  return xmls.map((x) => {
    const head = /^<track\b[^>]*>/.exec(x)[0], key = head.replace(/ (id|at)="[^"]*"/g, '') + x.slice(head.length);
    if (!/ frames="[1-9]/.test(head)) return x;
    const id = / id="([^"]*)"/.exec(head)[1], k = first.get(key);
    if (!k) { first.set(key, id); return x; }
    return `${head.slice(0, -1)} same="${k}"></track>`;
  });
}

/**
 * What a compiled file costs to load: tracks written once by same= and the bytes that saved, and the bytes a viewer
 * waits for before the first sound can play (the player starts once a track at 15 s or later has arrived, D-096).
 */
export function loadStats(svg) {
  const whole = new Map(); let repeats = 0, saved = 0, firstSound = svg.length;
  for (const m of svg.matchAll(/<track\b[^>]*>[\s\S]*?<\/track>/g)) {
    const x = m[0], a = (k) => (new RegExp(` ${k}="([^"]*)"`).exec(x) || [])[1];
    if (a('same') && whole.has(a('same'))) { repeats++; saved += whole.get(a('same')) - x.length; } else whole.set(a('id'), x.length);
    if (firstSound === svg.length && parseFloat(a('at')) >= 15) firstSound = m.index + x.indexOf('>') + 1;
  }
  return { repeats, saved: Math.max(0, saved), firstSound: whole.size ? firstSound : null };
}

/** Collect "text|voice|rate" -> track XML from an earlier build, for reuse. */
export function voiceCache(svg) {
  const m = new Map(), sr = +(/<audio-code sr="(\d+)"/.exec(svg) || [0, SR])[1]; // a track at another rate is reused only at that rate
  for (const [xml] of svg.matchAll(/<track\b[^>]*kind="voice"[^>]*>[\s\S]*?<\/track>/g)) {
    const a = (k) => (new RegExp(` ${k}="([^"]*)"`).exec(xml) || [])[1];
    if (+a('frames') > 0 && !a('same')) m.set(`${a('text').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&')}|${a('voice')}|${a('rate')}${a('enc') ? `|${a('enc')}` : ''}${sr !== SR ? `|${sr}` : ''}`, xml);
  }
  return m;
}
