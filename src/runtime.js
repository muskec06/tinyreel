// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The player embedded in every compiled SVG. attachPlayer() is serialised with
// Function#toString, so it must stay self-contained. Audio is the master clock;
// CSS animations stay paused and are seeked every frame, so picture and sound
// cannot drift.

import { decodeModel, domToModel } from './codeaudio.js';
import { PLAYER_MIN } from './player.min.js';

export function attachPlayer(root, decodeModel, domToModel) {
  const NS = 'http://www.w3.org/2000/svg', D = parseFloat(root.getAttribute('data-duration'));
  const poster = parseFloat(root.getAttribute('data-poster') || String(D * 0.5));
  const ac = root.querySelector('audio-code');
  const el = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent.appendChild(e); return e; };
  const W = root.viewBox.baseVal.width, H = root.viewBox.baseVal.height;
  const ui = el('g', { 'data-ui': '', style: 'cursor:pointer;font:12px system-ui,sans-serif' }, root);
  const track = el('rect', { x: 0, y: H - 3, width: W, height: 3, fill: '#ffffff', 'fill-opacity': '0' }, ui);
  const bar = el('rect', { x: 0, y: H - 3, width: 0, height: 3, fill: '#ffffff', 'fill-opacity': '0.55' }, ui);
  // a scene in parts: a tick on the bar where each part starts; PageUp and PageDown jump between them
  const parts = (root.getAttribute('data-parts') || '').split('|').filter(Boolean).map((p) => parseFloat(p));
  for (const p of parts) if (p > 0) el('rect', { x: (W * p) / D - 1, y: H - 7, width: 2, height: 7, fill: '#ffffff', 'fill-opacity': '0.7' }, ui);
  // The pill sits over the subtitle row, so it fades out while playing and comes back on pause or when the pointer moves.
  const knob = el('g', {}, ui);
  const pill = el('rect', { x: 10, y: H - 34, width: 96, height: 24, rx: 12, fill: '#000', 'fill-opacity': '0.45' }, knob);
  const label = el('text', { x: 22, y: H - 18, fill: '#fff' }, knob);
  const live = el('text', { x: -999, y: -999, 'fill-opacity': 0, role: 'status', 'aria-live': 'polite' }, ui);
  const say = (w) => { live.textContent = w + (hurt ? ', sound damaged' : ''); };
  let t = poster, playing = false, hover = false, ctx = null, src = null, t0 = 0, pcm = null, hurt = 0, raf = 0, timers = [];
  const showKnob = () => { const on = !playing || hover; knob.style.transition = on ? 'opacity .2s' : 'opacity .4s .8s'; knob.style.opacity = on ? '1' : '0'; };
  let still = 0;
  root.addEventListener('pointermove', () => { hover = true; showKnob(); clearTimeout(still); still = setTimeout(() => { hover = false; showKnob(); }, 1500); });
  root.addEventListener('pointerleave', () => { hover = false; showKnob(); });
  const anims = () => root.getAnimations({ subtree: true }).filter((a) => !ui.contains(a.effect && a.effect.target));
  const seek = (s) => { t = Math.max(0, Math.min(D, s)); for (const a of anims()) { a.pause(); a.currentTime = t * 1000; } draw(); };
  const draw = () => { bar.setAttribute('width', (W * t) / D); label.textContent = `${playing ? '❚❚' : '▶'}  ${t.toFixed(1)} / ${D.toFixed(1)}s${hurt ? '  · sound damaged' : ''}`; };
  // damaged sound data: the picture and motion still play, silent, and the bar says so
  const decode = () => { if (pcm === null && ac) try { pcm = decodeModel(domToModel(ac)); } catch (e) { pcm = 0; hurt = 1; } return pcm && { sr: +ac.getAttribute('sr'), pcm }; };
  // a long scene takes seconds to decode: a worker does it (the decoder's own source), so the page keeps answering.
  // It first decodes only the tracks that sound in the 15 s after the play position and sends that part (the same
  // samples as the whole mix there: tracks are decoded on their own and summed in order), then the whole mix.
  // Where a worker cannot be made, it is decoded here as before.
  let work = null, part = null, wait = [], plays = 0;
  const sr = ac ? +ac.getAttribute('sr') : 0;
  const startWork = (from) => {
    try {
      // the worker gets the <audio-code> as text (one string is cheap to send) and reads it through a small stand-in
      // for the DOM calls domToModel makes (getAttribute, querySelectorAll by tag)
      const PS = 'h=>{const r={k:[]},s=[r];for(const m of h.matchAll(/<(\\/?)([\\w-]+)([^>]*?)(\\/?)>/g)){if(m[1]){s.pop();continue}const n={t:m[2].toLowerCase(),a:{},k:[]};for(const x of m[3].matchAll(/([\\w:-]+)="([^"]*)"/g))n.a[x[1]]=x[2];s[s.length-1].k.push(n);if(!m[4])s.push(n)}return r.k[0]}';
      const ES = 'n=>({getAttribute:x=>n.a[x]??null,querySelectorAll:q=>{const o=[],w=m=>{for(const c of m.k){if(c.t===q)o.push(E(c));w(c)}};w(n);return o}})';
      // the job, run in the worker: $d (read and decode a text) and postMessage are the worker's own
      const job = ({ p, f, u, h }) => { const y = p ? $d(p).slice(f, u) : $d(h); postMessage(p ? { y, f, u } : { y }, [y.buffer]); };
      const w = new Worker(URL.createObjectURL(new Blob([`const P=${PS},E=${ES},$d=(h)=>(${decodeModel})((${domToModel})(E(P(h))));onmessage=(e)=>{try{(${job})(e.data)}catch(x){postMessage({})}}`], { type: 'text/javascript' })));
      w.onmessage = (e) => { const d = e.data; if (d.f !== undefined) { part = d; w.postMessage({ h: ac.outerHTML }); } else { w.terminate(); if (d.y) pcm = d.y; work = 2; } wait.splice(0).forEach((f) => f()); };
      w.onerror = (e) => { e.preventDefault(); w.terminate(); work = 2; wait.splice(0).forEach((f) => f()); };
      // first the tracks that sound from `from` to 15 s later (picked here from their attributes), then everything;
      // the tag is written from localName so the player's source never holds the tag a reader looks for
      const num = (x, q) => parseFloat(x.getAttribute(q)) || 0, all = [...ac.querySelectorAll('track')], hop = num(ac, 'hop'), n = num(ac, 'samples');
      const use = all.filter((x) => num(x, 'at') < from + 15 && num(x, 'at') + (num(x, 'frames') * hop) / sr >= from);
      if (use.length < all.length && n > 15 * sr) w.postMessage({ p: `<${ac.localName} sr="${sr}" hop="${hop}" samples="${n}">${use.map((x) => x.outerHTML).join('')}</${ac.localName}>`, f: Math.max(0, Math.floor(from * sr)), u: Math.min(n, Math.ceil((from + 15) * sr)) });
      else w.postMessage({ h: ac.outerHTML });
      work = 1;
    } catch (e) { work = 2; }
  };
  // the sound for play position t: the part when it covers t, else the whole mix (decoded here if the worker failed)
  const soundAt = (t) => new Promise((ok) => {
    if (!ac) return ok(null);
    if (pcm === null && !work) startWork(t);
    const look = () => {
      if (pcm !== null || work === 2) return ok(decode());
      if (part && part.f <= t * sr && t * sr + sr < part.u) return ok({ sr, pcm: part.y, from: part.f / sr });
      wait.push(look);
    };
    look();
  });
  const whole = () => new Promise((ok) => { const look = () => (pcm !== null || work === 2 ? ok(decode()) : wait.push(look)); look(); });
  const pending = () => (ac ? [...ac.querySelectorAll('track')].filter((x) => x.getAttribute('frames') === '0' && x.getAttribute('text')) : []);
  function tick() {
    t = ctx ? ctx.currentTime - t0 : performance.now() / 1000 - t0;
    if (t >= D) { stop(); seek(D); return; }
    for (const a of anims()) a.currentTime = t * 1000;
    draw();
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    plays++; playing = false; cancelAnimationFrame(raf);
    if (src) { try { src.stop(); } catch (e) { /* already ended */ } src = null; }
    timers.forEach(clearTimeout); timers = [];
    if (window.speechSynthesis) speechSynthesis.cancel();
    showKnob(); draw(); say('paused');
  }
  async function play() {
    if (playing) return;
    if (t >= D - 0.05 || t === poster) t = 0;
    playing = true; hover = false; showKnob();
    for (const a of anims()) a.pause();
    // the AudioContext is made inside the click (browsers allow sound only then), the samples come from a worker
    const run = ++plays;
    if (ac && window.AudioContext) ctx = ctx || new AudioContext();
    const audio = await soundAt(t);
    if (run !== plays) return;
    let buf = null;
    if (audio && ctx) {
      await ctx.resume();
      if (run !== plays) return;
      try { buf = ctx.createBuffer(1, audio.pcm.length, audio.sr); buf.copyToChannel(audio.pcm, 0); } catch (e) { buf = null; hurt = 1; }
    }
    if (buf) {
      src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); t0 = ctx.currentTime - t; src.start(0, t - (audio.from || 0));
      // playing a part: when the whole mix is ready, it takes over at the same sample, 0.1 s ahead on the clock
      if (audio.from !== undefined) whole().then((all) => {
        if (run !== plays || !all) return;
        const b = ctx.createBuffer(1, all.pcm.length, all.sr), s2 = ctx.createBufferSource(), when = ctx.currentTime + 0.1;
        b.copyToChannel(all.pcm, 0); s2.buffer = b; s2.connect(ctx.destination); s2.start(when, when - t0); src.stop(when); src = s2;
      });
    }
    else { ctx = null; t0 = performance.now() / 1000 - t; }
    for (const p of pending()) {
      const at = parseFloat(p.getAttribute('at')) - t;
      if (at >= 0 && window.speechSynthesis) timers.push(setTimeout(() => { const u = new SpeechSynthesisUtterance(p.getAttribute('text')); u.lang = p.getAttribute('lang') || 'en-US'; speechSynthesis.speak(u); }, at * 1000));
    }
    say('playing'); raf = requestAnimationFrame(tick);
  }
  // the bar's strip seeks: press or touch and drag along it (about 28 screen px high, whatever the shown size)
  const hit = el('rect', { x: 0, y: H, width: W, height: 0, fill: 'transparent' }, ui);
  root.style.touchAction = 'pan-y pinch-zoom'; // a sideways touch drag is ours (the browser keeps vertical scroll and zoom)
  const size = () => { const w = root.getBoundingClientRect().width, h = Math.min(H * 0.2, (28 * W) / (w || W)); hit.setAttribute('y', H - h); hit.setAttribute('height', h); };
  size();
  if (window.ResizeObserver) new ResizeObserver(size).observe(root);
  let drag = null, over = false;
  // over the strip or dragging: the bar grows to about 8 screen px over a faint track, so the strip can be found
  const grow = () => {
    const on = over || !!drag, h = on ? Math.min(H * 0.06, (8 * W) / (root.getBoundingClientRect().width || W)) : 3;
    for (const b of [track, bar]) { b.setAttribute('y', H - h); b.setAttribute('height', h); }
    track.setAttribute('fill-opacity', on ? '0.2' : '0');
  };
  hit.addEventListener('pointerenter', () => { over = true; grow(); });
  hit.addEventListener('pointerleave', () => { over = false; grow(); });
  const at = (e) => { const r = root.getBoundingClientRect(); seek(((e.clientX - r.left) / r.width) * D); };
  hit.addEventListener('pointerdown', (e) => { drag = { was: playing }; if (playing) stop(); hit.setPointerCapture(e.pointerId); at(e); grow(); });
  hit.addEventListener('pointermove', (e) => { if (drag) at(e); });
  const end = (e) => { const d = drag; drag = null; if (e.pointerType !== 'mouse') over = false; grow(); if (d && d.was) play(); };
  hit.addEventListener('pointerup', end);
  hit.addEventListener('pointercancel', end);
  root.addEventListener('click', (e) => { if (e.target !== hit) playing ? stop() : play(); });
  // keyboard: Space or Enter plays and pauses, the arrows seek 2 s, PageUp/PageDown jump between parts; screen readers hear it is a video and its keys
  root.setAttribute('tabindex', '0');
  root.setAttribute('aria-roledescription', 'video');
  // a group (not an image) so screen readers reach the live line that says "playing" or "paused"; named by the title
  root.setAttribute('role', 'group');
  if (root.querySelector('title')) root.setAttribute('aria-labelledby', root.querySelector('title').id || '');
  if (root.querySelector('desc')) root.setAttribute('aria-describedby', root.querySelector('desc').id || '');
  root.setAttribute('aria-keyshortcuts', `Space Enter ArrowLeft ArrowRight${parts.length ? ' PageUp PageDown' : ''}`);
  root.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); playing ? stop() : play(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || (parts.length && (e.key === 'PageUp' || e.key === 'PageDown'))) {
      e.preventDefault();
      // PageUp goes to the start of this part, or of the one before when within 1 s of it
      const was = playing, to = e.key === 'PageDown' ? (parts.find((p) => p > t + 0.05) ?? D) : e.key === 'PageUp' ? parts.filter((p) => p < t - 1).pop() ?? 0 : t + (e.key === 'ArrowRight' ? 2 : -2);
      if (was) stop();
      seek(to);
      if (was) play();
    }
  });
  const api = { duration: D, seek, play, pause: stop, decode, hideUi: () => ui.setAttribute('display', 'none') };
  root.tinyreel = api; window.tinyreel = api;
  // the file's CSS holds the poster with a negative delay (for viewers without script); the clock here starts at 0
  for (const a of anims()) a.effect.updateTiming({ delay: 0 });
  requestAnimationFrame(() => seek(poster));
  return api;
}

/** A function's source without its comment-only lines and indentation (no string or template in it spans lines). */
const lean = (f) => String(f).split('\n').filter((l) => !/^\s*\/\//.test(l)).map((l) => l.trimStart()).join('\n');

/** The player as written, comments and indentation dropped (tools/player-min.mjs minifies this). */
export function leanSource() {
  return `(${lean(attachPlayer)})(document.currentScript && document.currentScript.closest('svg') || document.documentElement, ${lean(decodeModel)}, ${lean(domToModel)});`;
}

/** Source text of the <script> placed inside compiled SVGs. */
export function runtimeSource() {
  return PLAYER_MIN;
}
