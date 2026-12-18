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
  // The player comes before the sound data in the file (D-096), so while the file loads <audio-code> may be missing
  // or still growing: AC() finds it, fin() says it is complete (the parser has passed its end) or the page has loaded.
  let ac = null, sr = 0;
  const AC = () => { if (!ac && (ac = root.querySelector('audio-code'))) sr = +ac.getAttribute('sr'); return ac; };
  const fin = () => document.readyState !== 'loading' || !!(AC() && ac.nextSibling);
  const later = (c, f) => (c() ? f() : setTimeout(() => later(c, f), 100));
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
  let t = poster, playing = false, hover = false, ctx = null, srcs = [], t0 = 0, pcm = null, hurt = 0, raf = 0, timers = [], held = 0;
  const showKnob = () => { const on = !playing || hover; knob.style.transition = on ? 'opacity .2s' : 'opacity .4s .8s'; knob.style.opacity = on ? '1' : '0'; };
  let still = 0;
  root.addEventListener('pointermove', () => { hover = true; showKnob(); clearTimeout(still); still = setTimeout(() => { hover = false; showKnob(); }, 1500); });
  root.addEventListener('pointerleave', () => { hover = false; showKnob(); });
  const anims = () => root.getAnimations({ subtree: true }).filter((a) => !ui.contains(a.effect && a.effect.target));
  // the shapes' animations, each with the span (ms) in which it changes: its keyframes cover the whole video, and before
  // the first change and after the last it shows the same thing, so moving from time `shown` to t sets only those whose
  // span meets the stretch between (phase 118: a long scene has hundreds of them, and setting all cost every frame)
  let list = null, shown = null;
  const span = (a) => {
    const c = a.effect.getComputedTiming(), k = a.effect.getKeyframes(), n = k.length - 1;
    if (c.iterations !== 1 || n < 1) return [a, c.delay, c.delay + c.activeDuration];
    const v = (x) => JSON.stringify(Object.entries(x).filter(([q]) => !/^(offset|computedOffset|easing|composite)$/.test(q)));
    let i = 0, j = n;
    while (i < n && v(k[i + 1]) === v(k[0])) i++;
    while (j > 0 && v(k[j - 1]) === v(k[n])) j--;
    return [a, c.delay + k[i].computedOffset * c.duration, c.delay + k[j].computedOffset * c.duration];
  };
  const show = (to) => {
    list = list || anims().map((a) => (a.pause(), span(a)));
    const lo = Math.min(shown ?? -Infinity, to) * 1000, hi = Math.max(shown ?? Infinity, to) * 1000;
    for (const [a, s, e] of list) if (s <= hi && e >= lo) a.currentTime = to * 1000;
    shown = to;
  };
  const seek = (s) => { t = Math.max(0, Math.min(D, s)); show(t); draw(); };
  const draw = () => { bar.setAttribute('width', (W * t) / D); label.textContent = `${held ? '…' : playing ? '❚❚' : '▶'}  ${t.toFixed(1)} / ${D.toFixed(1)}s${hurt ? '  · sound damaged' : ''}`; };
  // damaged sound data: the picture and motion still play, silent, and the bar says so
  const decode = () => { if (pcm === null && AC() && fin()) try { pcm = decodeModel(domToModel(ac)); } catch (e) { pcm = 0; hurt = 1; } return pcm && { sr: +ac.getAttribute('sr'), pcm }; };
  // a long scene takes seconds to decode: a worker does it (the decoder's own source), so the page keeps answering.
  // It decodes 15 s parts first (the tracks that sound there: the same samples as the whole mix there, as tracks are
  // decoded on their own and summed in order), one after another while playing, then the whole mix once the file is
  // in. Tracks are written in start order, so while the file loads a part is asked for only when a track starting
  // after it has arrived. Where a worker cannot be made, it is decoded here as before.
  let w = null, work = 0, got = [], wait = [], plays = 0, big = () => {};
  const asked = new Set(), wake = () => wait.splice(0).forEach((f) => f());
  const num = (x, q) => parseFloat(x.getAttribute(q)) || 0, all = () => [...AC().querySelectorAll('track')];
  const worker = () => {
    if (w || work) return w;
    try {
      // the worker gets the <audio-code> as text (one string is cheap to send) and reads it through a small stand-in
      // for the DOM calls domToModel makes (getAttribute, querySelectorAll by tag)
      const PS = 'h=>{const r={k:[]},s=[r];for(const m of h.matchAll(/<(\\/?)([\\w-]+)([^>]*?)(\\/?)>/g)){if(m[1]){s.pop();continue}const n={t:m[2].toLowerCase(),a:{},k:[]};for(const x of m[3].matchAll(/([\\w:-]+)="([^"]*)"/g))n.a[x[1]]=x[2];s[s.length-1].k.push(n);if(!m[4])s.push(n)}return r.k[0]}';
      const ES = 'n=>({getAttribute:x=>n.a[x]??null,querySelectorAll:q=>{const o=[],w=m=>{for(const c of m.k){if(c.t===q)o.push(E(c));w(c)}};w(n);return o}})';
      // the job, run in the worker: $d (read and decode a text) and postMessage are the worker's own
      const job = ({ p, f, u, h }) => { const y = p ? $d(p, [f, u]).slice(f, u) : $d(h); postMessage(p ? { y, f, u } : { y }, [y.buffer]); };
      const u = URL.createObjectURL(new Blob([`const P=${PS},E=${ES},$d=(h,r)=>(${decodeModel})((${domToModel})(E(P(h))),r);onmessage=(e)=>{try{(${job})(e.data)}catch(x){postMessage({})}}`], { type: 'text/javascript' }));
      // parts and the whole mix have a worker each, so a seek's part never waits behind the whole decode (phase 115);
      // once the whole mix is in, the parts are dropped (phase 116)
      let wh = null;
      const end = (d) => { for (const x of [w, wh]) if (x) x.terminate(); w = wh = null; if (d && d.y) pcm = d.y; work = 2; got = []; wake(); };
      const fail = (e) => { e.preventDefault(); end(); };
      w = new Worker(u);
      w.onmessage = (e) => { if (e.data.f !== undefined) { got.push(e.data); wake(); } else end(); };
      w.onerror = fail;
      work = 1;
      // the whole mix is asked for after the part this click asks for (a timer: the part is posted first), and only once
      // the video plays: a warm-up before any play decodes just the first part (phase 120)
      big = () => { big = () => {}; setTimeout(() => later(fin, () => { if (w) { wh = new Worker(u); wh.onmessage = (e) => end(e.data); wh.onerror = fail; wh.postMessage({ h: ac.outerHTML }); } })); };
      if (playing) big();
    } catch (e) { work = 2; }
    return w;
  };
  // ask for the part of L s from sample f (once the tracks it needs are in); none when the whole mix is as near.
  // A play's first part is 1 s and each next one twice as long, up to 15 s: the click waits only for a short decode, and
  // each part is decoded while the one before plays (phases 117, 119)
  const askPart = (f, L = 15) => {
    if (asked.has(f) || pcm !== null || work === 2) return;
    const t = f / sr, n = num(ac, 'samples'), hop = num(ac, 'hop');
    if (!fin() && !all().some((x) => num(x, 'at') >= t + L)) { if (!asked.has(-f - 1)) { asked.add(-f - 1); later(() => fin() || all().some((x) => num(x, 'at') >= t + L), () => { asked.delete(-f - 1); askPart(f, L); }); } return; }
    asked.add(f);
    // with the earlier tracks whose data they share (same="id"; those sound outside the part, so add nothing there)
    const a = all(), on = a.filter((x) => num(x, 'at') < t + L && num(x, 'at') + (num(x, 'frames') * hop) / sr >= t), ids = on.map((x) => x.getAttribute('same'));
    const use = a.filter((x) => on.includes(x) || ids.includes(x.getAttribute('id')));
    if ((fin() && (use.length === a.length || n <= 15 * sr)) || !worker()) return;
    // the tag is written from localName so the player's source never holds the tag a reader looks for
    w.postMessage({ p: `<${ac.localName} sr="${sr}" hop="${hop}" samples="${n}">${use.map((x) => x.outerHTML).join('')}</${ac.localName}>`, f, u: Math.min(n, f + L * sr) });
  };
  // the sound for play position t: a part that covers t, else the whole mix (decoded here if the worker failed);
  // null when the file has no sound; a wait for a play that was stopped or moved since ends here, asking nothing more
  const soundAt = (t, run) => new Promise((ok) => {
    const look = () => {
      if (run !== plays) return;
      if (!AC()) return fin() ? ok(null) : later(() => AC() || fin(), look);
      if (pcm !== null || (work === 2 && fin())) return ok(decode());
      if (work === 2) return later(fin, look);
      const s = Math.floor(t * sr), p = got.find((q) => q.f <= s && s + sr / 2 < q.u);
      if (p) return ok({ sr, pcm: p.y, f: p.f });
      askPart(s, 1);
      if (!work && fin()) worker();
      wait.push(look);
    };
    look();
  });
  const whole = () => new Promise((ok) => { const look = () => (pcm !== null || (work === 2 && fin()) ? ok(decode()) : wait.push(look)); look(); });
  const pending = () => (AC() ? all().filter((x) => x.getAttribute('frames') === '0' && x.getAttribute('text')) : []);
  // lines with no sound of their own are spoken by the browser; while the file loads, more arrive with each part
  const told = new Set();
  const speak = (run) => {
    const now = ctx ? ctx.currentTime - t0 : performance.now() / 1000 - t0;
    for (const p of pending()) {
      const at = num(p, 'at') - now;
      if (run === plays && at >= 0 && !told.has(p) && window.speechSynthesis) { told.add(p); timers.push(setTimeout(() => { const u = new SpeechSynthesisUtterance(p.getAttribute('text')); u.lang = p.getAttribute('lang') || 'en-US'; speechSynthesis.speak(u); }, at * 1000)); }
    }
  };
  function tick() {
    t = ctx ? ctx.currentTime - t0 : performance.now() / 1000 - t0;
    if (t >= D) { stop(); seek(D); return; }
    show(t);
    draw();
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    plays++; playing = false; cancelAnimationFrame(raf);
    for (const x of srcs) try { x.stop(); } catch (e) { /* already ended */ }
    srcs = []; held = 0;
    timers.forEach(clearTimeout); timers = []; told.clear();
    if (window.speechSynthesis) speechSynthesis.cancel();
    showKnob(); draw(); say('paused');
  }
  async function play() {
    if (playing) return;
    if (t >= D - 0.05 || t === poster) t = 0;
    playing = true; hover = false; showKnob();
    big();
    // the AudioContext is made inside the click (browsers allow sound only then), the samples come from a worker
    const run = ++plays;
    if ((AC() || !fin()) && window.AudioContext) ctx = ctx || new AudioContext();
    held = 1; draw();
    const audio = await soundAt(t, run);
    if (run !== plays) return;
    held = 0;
    let buf = null;
    if (audio && ctx) {
      await ctx.resume();
      if (run !== plays) return;
      try { buf = ctx.createBuffer(1, audio.pcm.length, audio.sr); buf.copyToChannel(audio.pcm, 0); } catch (e) { buf = null; hurt = 1; }
    }
    const put = (y, when, off) => { const b = ctx.createBuffer(1, y.length, sr), x = ctx.createBufferSource(); b.copyToChannel(y, 0); x.buffer = b; x.connect(ctx.destination); x.start(when, off); srcs.push(x); return x; };
    if (buf) {
      const x = ctx.createBufferSource(); x.buffer = buf; x.connect(ctx.destination); t0 = ctx.currentTime - t; srcs.push(x);
      x.start(0, Math.max(0, t - (audio.f || 0) / audio.sr)); // t from a part's first sample can be 1e-15 below it
      // playing parts: the next one is asked for once it is due within a minute and starts on the sample where this one
      // ends; if it is late, the player waits for it from there ("…")
      const next = (f, L) => {
        if (f >= num(ac, 'samples') || run !== plays || pcm !== null || work === 2) return;
        const due = t0 + f / sr - ctx.currentTime - 60;
        if (due > 0) return timers.push(setTimeout(() => next(f, L), due * 1000));
        askPart(f, L);
        const look = () => {
          if (run !== plays || pcm !== null || work === 2) return;
          const q = got.find((p) => p.f === f);
          if (!q) return wait.push(look);
          const when = t0 + f / sr;
          if (when < ctx.currentTime + 0.02) { stop(); seek(f / sr); return play(); }
          put(q.y, when, 0); speak(run); next(q.u, Math.min(15, 2 * L));
        };
        look();
      };
      if (audio.f !== undefined) { next(audio.f + audio.pcm.length, Math.min(15, (2 * audio.pcm.length) / sr)); whole().then((all) => {
        // when the whole mix is ready, it takes over at the same sample, 0.1 s ahead on the clock
        if (run !== plays || !all) return;
        const when = ctx.currentTime + 0.1, old = srcs.splice(0);
        for (const o of old) o.stop(when);
        put(all.pcm, when, when - t0);
      }); }
    }
    else { ctx = null; t0 = performance.now() / 1000 - t; }
    speak(run);
    draw(); say('playing'); raf = requestAnimationFrame(tick);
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
  // warm before the click: when the pointer reaches the video or it gets focus, the worker starts and decodes the part
  // a click would play first; and once the file is in, the video is on screen and the page is idle (a tap on a phone
  // has no hover; phase 120). Only a long sound is decoded in a worker, so a short one does no work here
  const warm = () => { if (AC() && pcm === null && !work) askPart(Math.floor((t >= D - 0.05 || t === poster ? 0 : t) * sr), 1); };
  root.addEventListener('pointerenter', warm, { once: true });
  root.addEventListener('focus', warm, { once: true });
  if (window.IntersectionObserver) later(fin, () => { const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); if (window.requestIdleCallback) requestIdleCallback(warm, { timeout: 2000 }); else setTimeout(warm, 1000); } }); o.observe(root); });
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
