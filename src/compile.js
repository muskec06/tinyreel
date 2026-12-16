// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// .reel -> one self-contained SVG: shapes, CSS keyframes on one absolute
// timeline, subtitles, <audio-code> sound tracks and the player runtime.

import { parse, num, pair, span } from './parse.js';
import { SR, HOP, encodeTrack, trackToXml } from './codeaudio.js';
import { sfx, tone, notes, noteHz } from './synth.js';
import { runtimeSource } from './runtime.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const EASE = { linear: 'linear', in: 'cubic-bezier(.55,0,.9,.3)', out: 'cubic-bezier(.2,.8,.2,1)', inout: 'cubic-bezier(.65,0,.35,1)', back: 'cubic-bezier(.34,1.56,.64,1)' };
/** Rough speaking time when no voice engine is available. */
export const estimateSpeech = (text) => 0.3 + text.split(/\s+/).length * 0.36;

function paint(kw) {
  const a = [];
  const map = { fill: 'fill', stroke: 'stroke', width: 'stroke-width', op: 'opacity', cap: 'stroke-linecap', join: 'stroke-linejoin' };
  for (const [k, attr] of Object.entries(map)) if (kw[k] !== undefined) a.push(`${attr}="${esc(kw[k])}"`);
  if (kw.dash) a.push(`stroke-dasharray="${esc(kw.dash.replace(/,/g, ' '))}"`);
  return a.join(' ');
}

function shape(o, extra) {
  const { args: a, kw, ln } = o, p = paint(kw), x = extra ? ` ${extra}` : '';
  switch (o.kind) {
    case 'rect': { const [X, Y] = pair(a[0], ln), [w, h] = pair(a[1], ln, 'x'); return `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${kw.r ?? 0}" ${p}${x}/>`; }
    case 'circle': { const [X, Y] = pair(a[0], ln); return `<circle cx="${X}" cy="${Y}" r="${num(a[1], ln)}" ${p}${x}/>`; }
    case 'ellipse': { const [X, Y] = pair(a[0], ln), [rx, ry] = pair(a[1], ln); return `<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${ry}" ${p}${x}/>`; }
    case 'line': { const [x1, y1] = pair(a[0], ln), [x2, y2] = pair(a[1], ln); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${p || 'stroke="#fff"'}${x}/>`; }
    case 'path': return `<path d="${esc(a[0])}" ${p || 'fill="none" stroke="#fff"'}${x}/>`;
    case 'poly': return `<polygon points="${esc(a[0])}" ${p}${x}/>`;
    case 'text': {
      const [X, Y] = pair(a[0], ln), anchor = { start: 'start', middle: 'middle', end: 'end' }[kw.anchor ?? 'middle'];
      const font = kw.font === 'mono' ? ' font-family="ui-monospace,Menlo,Consolas,monospace"' : '';
      return `<text x="${X}" y="${Y}" text-anchor="${anchor}" font-size="${kw.size ?? 16}" font-weight="${kw.weight ?? 400}" fill="${esc(kw.fill ?? '#ffffff')}"${font}${kw.op ? ` opacity="${kw.op}"` : ''}${x}>${esc(a[1] ?? '')}</text>`;
    }
  }
}

/** Absolute-timeline keyframes; values hold before the first and after the last point. */
function kf(name, prop, pts, D, ease) {
  const pct = (t) => `${Math.max(0, Math.min(100, (100 * t) / D)).toFixed(3)}%`;
  const tf = ease && ease !== 'linear' ? `;animation-timing-function:${ease}` : '';
  const rows = [`0%{${prop}:${pts[0][1]}}`];
  pts.forEach(([t, v], i) => rows.push(`${pct(t)}{${prop}:${v}${i === 0 ? tf : ''}}`));
  rows.push(`100%{${prop}:${pts[pts.length - 1][1]}}`);
  return `@keyframes ${name}{${rows.join('')}}`;
}

function motionCss(m, name, D) {
  const { args: a, kw, ln } = m, ease = EASE[kw.ease ?? (m.kind === 'move' || m.kind === 'scale' ? 'out' : 'linear')];
  if (!ease) throw new Error(`line ${ln}: unknown ease "${kw.ease}" (${Object.keys(EASE).join(', ')})`);
  const at = () => num(a[0], ln, 'time');
  switch (m.kind) {
    case 'move': {
      const [t0, t1] = span(a[0], ln), [fx, fy] = pair(kw.from ?? '0,0', ln), [tx, ty] = pair(kw.to ?? '0,0', ln);
      return { wrap: true, css: kf(name, 'transform', [[t0, `translate(${fx}px,${fy}px)`], [t1, `translate(${tx}px,${ty}px)`]], D, ease) };
    }
    case 'fade': { const [t0, t1] = span(a[0], ln), [o0, o1] = span(a[1] ?? '0..1', ln); return { wrap: true, css: kf(name, 'opacity', [[t0, o0], [t1, o1]], D, ease) }; }
    case 'scale': {
      const [t0, t1] = span(a[0], ln), [s0, s1] = span(a[1] ?? '0..1', ln);
      const f = (s) => (kw.axis === 'x' ? `scale(${s},1)` : kw.axis === 'y' ? `scale(1,${s})` : `scale(${s})`);
      return { wrap: true, origin: kw.origin, css: kf(name, 'transform', [[t0, f(s0)], [t1, f(s1)]], D, ease) };
    }
    case 'spin': { const [t0, t1] = span(a[0], ln), deg = num(a[1] ?? 360, ln); return { wrap: true, origin: kw.origin, css: kf(name, 'transform', [[t0, 'rotate(0deg)'], [t1, `rotate(${deg}deg)`]], D, ease) }; }
    case 'color': {
      const t = String(a[0]).includes('..') ? span(a[0], ln) : [at(), at() + 0.2];
      const c = String(a[1] ?? '').split('>');
      if (c.length !== 2) throw new Error(`line ${ln}: color needs "#from>#to"`);
      return { wrap: false, css: kf(name, kw.prop === 'stroke' ? 'stroke' : 'fill', [[t[0], c[0]], [t[1], c[1]]], D, ease) };
    }
    case 'pulse': {
      const [t0, t1] = span(a[0], ln), p = num(kw.period ?? 1, ln), lo = kw.min ?? 0.2, pts = [];
      for (let t = t0; t < t1 - 1e-6; t += p) pts.push([t, lo], [Math.min(t + p * 0.35, t1), 1], [Math.min(t + p, t1), lo]);
      return { wrap: true, css: kf(name, 'opacity', pts, D) };
    }
    case 'draw': { const [t0, t1] = span(a[0], ln); return { wrap: false, draw: true, css: kf(name, 'stroke-dashoffset', [[t0, 1], [t1, 0]], D, ease) }; }
    case 'show': case 'hide': {
      const t = at(), [v0, v1] = m.kind === 'show' ? [0, 1] : [1, 0];
      return { wrap: true, css: kf(name, 'opacity', [[t, v0], [t + 0.001, v1]], D) };
    }
  }
}

/** Browser speech language for a voice name: "piper:en_US-x" -> "en-US". */
const langOf = (v) => (v.startsWith('piper:') ? (v.slice(6).split('-')[0] || 'en').replace('_', '-') : v);

async function soundPcm(s, opts, warnings) {
  const { args: a, kw, ln } = s, vol = kw.vol !== undefined ? num(kw.vol, ln) : 1;
  const scale = (x) => { if (vol !== 1) for (let i = 0; i < x.length; i++) x[i] *= vol; return x; };
  switch (s.kind) {
    case 'say': {
      const pcm = opts.voice ? await opts.voice(a[0], { voice: kw.voice ?? opts.defaultVoice ?? 'en-us', rate: kw.rate ?? 150 }) : null;
      if (!pcm) warnings.push(`line ${ln}: no voice engine; subtitle timed by estimate, voice left to the player`);
      return pcm && scale(pcm);
    }
    case 'sfx': return scale(sfx(a[0]));
    case 'tone': return scale(tone(noteHz(a[0]), num(a[1] ?? 0.3, ln), kw.wave ?? 'sine', 0.45));
    case 'notes': return scale(notes(String(a[0]).split(','), num(a[1] ?? 0.2, ln), kw.wave ?? 'tri', 0.4));
    case 'clip': {
      if (!opts.clip) throw new Error(`line ${ln}: clip needs a file loader (CLI or playground drop)`);
      return scale(await opts.clip(a[0]));
    }
  }
}

/**
 * Compile .reel source to an SVG string.
 * opts.voice(text, {voice, rate}) -> Float32Array at 16 kHz, or null
 * opts.clip(name) -> Float32Array at 16 kHz
 * opts.preview: autoplaying loop without sound or script (for <img> embeds)
 * opts.reuse: Map of "text|voice" -> track XML from an earlier build
 * opts.defaultVoice: voice name for `say` lines without voice= (default "en-us"; e.g. "piper:en_US-ljspeech-medium")
 */
export async function compile(src, opts = {}) {
  const ast = parse(src), { scene: S } = ast, D = S.dur, warnings = [];
  const css = [], wraps = {}, shapeAnims = {}, drawIds = new Set();
  ast.motions.forEach((m, i) => {
    const name = `k${i}`, r = motionCss(m, name, D);
    css.push(r.css);
    if (r.wrap) (wraps[m.id] ||= []).push({ name, origin: r.origin });
    else (shapeAnims[m.id] ||= []).push(name);
    if (r.draw) drawIds.add(m.id);
  });

  // sound tracks + subtitles
  const tracks = [], subs = ast.subs.map((s) => ({ ...s }));
  let soundBytes = 0;
  const dv = opts.defaultVoice ?? 'en-us', voices = [];
  for (const s of ast.sounds) {
    const vname = s.kw.voice ?? dv;
    const key = s.kind === 'say' ? `${s.args[0]}|${vname}|${s.kw.rate ?? 150}` : null;
    const reused = key && opts.reuse && opts.reuse.get(key);
    let dur, xml;
    const attrs = { id: `s${tracks.length}`, kind: s.kind === 'say' ? 'voice' : s.kind, at: `${s.at.toFixed(3)}s` };
    if (s.kind === 'say') Object.assign(attrs, { text: s.args[0], voice: vname, rate: s.kw.rate ?? 150 });
    if (s.kw.vol !== undefined) attrs.vol = s.kw.vol;
    if (reused) {
      xml = reused.replace(/ at="[^"]*"/, ` at="${s.at.toFixed(3)}s"`);
      dur = (+/frames="(\d+)"/.exec(reused)[1] * HOP) / SR;
    } else {
      const pcm = await soundPcm(s, opts, warnings);
      if (pcm) {
        const tr = encodeTrack(pcm, opts.encode);
        xml = trackToXml(tr, attrs);
        dur = (tr.frames * HOP) / SR; // same as a reused track, so rebuilds are byte-identical
      } else {
        xml = trackToXml({ frames: 0, groups: [], bands: [] }, { ...attrs, lang: langOf(vname) });
        dur = estimateSpeech(s.args[0]);
      }
    }
    tracks.push(xml);
    soundBytes += xml.length;
    if (s.kind === 'say') voices.push({ ln: s.ln, t0: s.at, t1: s.at + dur });
    if (s.kind === 'say' && s.kw.nosub === undefined && !('nosub' in s.kw) && !s.args.includes('nosub')) subs.push({ t0: s.at, t1: s.at + dur, text: s.args[0] });
  }

  // voices must not talk over each other or past the end
  voices.sort((a, b) => a.t0 - b.t0).forEach((v, i) => {
    const p = voices[i - 1];
    if (p && v.t0 < p.t1 - 0.05) warnings.push(`line ${v.ln}: voice starts at ${v.t0.toFixed(2)}s while line ${p.ln} speaks until ${p.t1.toFixed(2)}s; move it to ${(p.t1 + 0.2).toFixed(1)}s or later`);
    if (v.t1 > D + 0.05) warnings.push(`line ${v.ln}: voice ends at ${v.t1.toFixed(2)}s, after the reel (${D}s)`);
  });

  // object tree
  const kids = {};
  for (const o of ast.objects) if (o.kw.in) (kids[o.kw.in] ||= []).push(o);
  const render = (o) => {
    const extra = [];
    if (shapeAnims[o.id]) extra.push(`class="a" style="animation-name:${shapeAnims[o.id].join(',')}"`);
    if (drawIds.has(o.id)) extra.push('pathLength="1" stroke-dasharray="1"');
    let inner = shape(o, extra.join(' ')) + (kids[o.id] || []).map(render).join('');
    for (const w of (wraps[o.id] || []).slice().reverse()) {
      const org = w.origin ? `transform-box:view-box;transform-origin:${w.origin.replace(',', 'px ')}px;` : 'transform-box:fill-box;transform-origin:center;';
      inner = `<g class="a" style="${org}animation-name:${w.name}">${inner}</g>`;
    }
    return `<g id="${o.id}">${inner}</g>`;
  };
  const body = ast.objects.filter((o) => !o.kw.in).map(render);
  subs.forEach((s, i) => {
    css.push(kf(`u${i}`, 'opacity', [[s.t0, 0], [s.t0 + 0.12, 1], [s.t1, 1], [s.t1 + 0.15, 0]], D));
    body.push(`<g class="a sub" style="animation-name:u${i}"><text x="${S.w / 2}" y="${S.h - 22}" text-anchor="middle" font-size="${Math.round(S.h / 20)}" fill="${S.sub === 'dark' ? '#11151c' : '#fff'}" stroke="${S.sub === 'dark' ? '#fff' : '#000'}" stroke-opacity=".6" stroke-width="4" paint-order="stroke" data-t="${s.t0.toFixed(2)}..${s.t1.toFixed(2)}">${esc(s.text)}</text></g>`);
  });

  const base = opts.preview
    ? `.a{animation-duration:${D}s;animation-timing-function:linear;animation-fill-mode:both;animation-iteration-count:infinite}`
    : `.a{animation-duration:${D}s;animation-timing-function:linear;animation-fill-mode:both;animation-play-state:paused}`;
  const audio = !opts.preview && tracks.length
    ? `<audio-code sr="${SR}" hop="${HOP}" samples="${Math.round(D * SR)}">\n${tracks.join('\n')}\n</audio-code>` : '';
  const script = opts.preview ? '' : `<script><![CDATA[\n${runtimeSource()}\n]]></script>`;
  const visual = `<style>${base}\n${css.join('\n')}</style>\n<rect width="${S.w}" height="${S.h}" fill="${esc(S.bg)}"/>\n${body.join('\n')}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S.w} ${S.h}" width="${S.w}" height="${S.h}" font-family="${esc(S.font)}" data-duration="${D}"${S.poster !== null ? ` data-poster="${S.poster}"` : ''}>
<!-- made with tinyreel: https://github.com/muskec06/tinyreel -->
${visual}
${audio}
${script}
</svg>
`;
  return {
    svg, warnings,
    stats: { bytes: svg.length, visualBytes: visual.length, audioBytes: audio.length, runtimeBytes: script.length, tracks: tracks.length, duration: D, sourceBytes: src.length },
  };
}

/** Voice name of the first voiced track in an earlier build, e.g. "piper:en_US-ljspeech-medium". */
export const builtVoice = (svg) => (/<track\b[^>]*kind="voice"[^>]*voice="([^"]+)"[^>]*frames="[1-9]/.exec(svg) || [])[1] || null;

/** Collect "text|voice|rate" -> track XML from an earlier build, for reuse. */
export function voiceCache(svg) {
  const m = new Map();
  for (const [xml] of svg.matchAll(/<track\b[^>]*kind="voice"[^>]*>[\s\S]*?<\/track>/g)) {
    const a = (k) => (new RegExp(` ${k}="([^"]*)"`).exec(xml) || [])[1];
    if (+a('frames') > 0) m.set(`${a('text').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&')}|${a('voice')}|${a('rate')}`, xml);
  }
  return m;
}
