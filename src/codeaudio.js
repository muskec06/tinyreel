// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// codeaudio: sound as editable text. Each track is a list of MDCT frames
// (512-sample hop: 23 ms at 22,050 Hz, 32 ms at 16 kHz). Strong coefficients are written as
// signed q9 integers against a per-frame gain; the rest of the energy is a
// per-band noise envelope. See spec/CODEAUDIO.md.
//
// decodeModel() and domToModel() are serialised with Function#toString into
// every compiled SVG, so they must stay self-contained (no outer references).

/** Default build rate (D-071); files carry their own rate in <audio-code sr>, older ones 16000. */
export const SR = 22050;
/** The rate of audio=small scenes and of files built before 0.56. */
export const SR_SMALL = 16000;
export const HOP = 512;
export const BANDS = [0, 4, 8, 16, 24, 32, 48, 64, 96, 128, 256, 512];
const GROUP = 16, KNOT = 4, QMAX = 9;

// DCT-IV of N points (v -> out, out[k] = sum v[n] cos(pi/N (n+1/2)(k+1/2))) through an N/2-point complex FFT:
// pre-twiddle, radix-2 FFT, post-twiddle. The same construction as the decoder's inverse (decodeModel), which is
// embedded and so keeps its own copy.
const plans = {};
function dct4(v, N, out) {
  let p = plans[N];
  if (!p) {
    const H = N / 2, bits = Math.round(Math.log2(H)), pre = new Float64Array(N), post = new Float64Array(N), tw = new Float64Array(H), rev = new Uint16Array(H);
    for (let k = 0; k < H; k++) { pre[2 * k] = Math.cos((-Math.PI * k) / N); pre[2 * k + 1] = Math.sin((-Math.PI * k) / N); post[2 * k] = Math.cos((-Math.PI * (k + 0.25)) / N); post[2 * k + 1] = Math.sin((-Math.PI * (k + 0.25)) / N); }
    for (let j = 0; j < H / 2; j++) { tw[2 * j] = Math.cos((-2 * Math.PI * j) / H); tw[2 * j + 1] = Math.sin((-2 * Math.PI * j) / H); }
    for (let i = 0; i < H; i++) { let r = 0; for (let b = 0; b < bits; b++) r = (r << 1) | ((i >> b) & 1); rev[i] = r; }
    p = plans[N] = { H, pre, post, tw, rev, re: new Float64Array(H), im: new Float64Array(H) };
  }
  const { H, pre, post, tw, rev, re, im } = p;
  for (let k = 0; k < H; k++) { const a = v[2 * k], b = v[N - 1 - 2 * k], c = pre[2 * k], s = pre[2 * k + 1], r = rev[k]; re[r] = a * c - b * s; im[r] = a * s + b * c; }
  for (let len = 2; len <= H; len <<= 1) {
    const half = len >> 1, step = H / len;
    for (let i = 0; i < H; i += len) for (let j = 0; j < half; j++) {
      const wr = tw[2 * j * step], wi = tw[2 * j * step + 1], a = i + j, b = a + half, tr = re[b] * wr - im[b] * wi, ti = re[b] * wi + im[b] * wr;
      re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
    }
  }
  for (let n = 0; n < H; n++) { const c = post[2 * n], s = post[2 * n + 1]; out[2 * n] = re[n] * c - im[n] * s; out[N - 1 - 2 * n] = -(re[n] * s + im[n] * c); }
  return out;
}

/** MDCT of 2N samples of x from offset o under window w (N coefficients): fold to N samples, then a DCT-IV. */
function mdctAt(x, o, w, N) {
  const v = new Float64Array(N), h = N / 2, z = (n) => (x[o + n] || 0) * w[n];
  for (let n = 0; n < h; n++) {
    v[n] = -z(3 * h - 1 - n) - z(3 * h + n);
    v[h + n] = z(n) - z(N - 1 - n);
  }
  return dct4(v, N, new Float64Array(N));
}

/** Sine window of 2M samples. */
function sineWin(M) {
  const win = new Float64Array(2 * M);
  for (let n = 0; n < 2 * M; n++) win[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * M));
  return win;
}

/** MDCT of a mono signal; returns Float64Array[] (one row of HOP coefficients per frame). */
export function mdct(x, M = HOP) {
  const win = sineWin(M);
  const pad = new Float64Array(x.length + 3 * M);
  pad.set(x, M);
  const F = Math.floor((pad.length - 2 * M) / M) + 1, out = [];
  for (let i = 0; i < F; i++) out.push(mdctAt(pad, i * M, win, M));
  return out;
}

const db = (v) => 20 * Math.log10(v + 1e-12);

/** RMS (dBFS) of x over frames of w samples whose own RMS is above −50 dBFS; null when none is. */
export function activeLevel(x, w) {
  let e = 0, n = 0;
  for (let i = 0; i + w <= x.length; i += w) {
    let s = 0;
    for (let j = i; j < i + w; j++) s += x[j] * x[j];
    if (db(Math.sqrt(s / w)) > -50) { e += s; n += w; }
  }
  return n ? db(Math.sqrt(e / n)) : null;
}

/**
 * A copy of x whose peaks would pass ceilDb once x is brought to targetDb (activeLevel) come down; the rest is
 * untouched. Look-ahead gain: the gain each sample needs, its minimum over the next 1 ms, a 1 ms ramp down before a
 * peak and a 50 ms recovery after it. Returns x itself when no peak needs it.
 */
export function limitPeaks(x, sr, targetDb, ceilDb = -1.5) {
  const level = activeLevel(x, Math.round(sr * 0.023));
  if (level == null) return x;
  const c = Math.pow(10, (ceilDb - (targetDb - level)) / 20), n = x.length, L = Math.max(1, Math.round(sr * 0.001));
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(x[i]));
  if (peak <= c) return x;
  const need = new Float64Array(n), g = new Float64Array(n);
  for (let i = 0; i < n; i++) need[i] = Math.min(1, c / (Math.abs(x[i]) + 1e-12));
  for (let i = 0; i < n; i++) { let m = need[i]; for (let j = i + 1; j <= i + L && j < n; j++) m = Math.min(m, need[j]); g[i] = m; }
  const rel = 1 - Math.exp(-1 / (0.05 * sr)), att = 1 - Math.exp(-1 / (0.001 * sr));
  for (let i = 1; i < n; i++) g[i] = Math.min(g[i], g[i - 1] + (1 - g[i - 1]) * rel);
  for (let i = n - 2; i >= 0; i--) g[i] = Math.min(g[i], g[i + 1] + (1 - g[i + 1]) * att);
  return Float32Array.from(x, (v, i) => v * g[i]);
}

/**
 * Encode mono PCM (at the track's rate, about -1..1) into a track model.
 * opts: preset (small|speech|music) or kMax (coefficients per frame), relDb (selection floor below
 * the frame peak), floorDb (silence gate).
 */
/** Encoder presets (encoder side only: every preset writes the same format). Chosen with tools/quality.mjs. */
export const PRESETS = { small: { kMax: 12, relDb: -24 }, speech: { kMax: 28, relDb: -32 }, music: { kMax: 48, relDb: -40 } };
/** say, tone and notes tracks unless audio=small (bench/VOICE-FIDELITY.md, bench/SFX-FIDELITY.md; D-070, D-073). */
export const VOICE = { kMax: 64, relDb: -45, knot: 1 };
/** sfx and drum tracks unless audio=small: short broadband hits need many coefficients to keep their peak (bench/SFX-FIDELITY.md, D-072). */
export const HITS = { kMax: 128, relDb: -50, knot: 1 };

/** Short blocks per short frame (spec: `short="8"`). */
export const SHORT = 8;

/**
 * Frames that hold an attack (pad = the input with M zeros in front, as mdct pads it): a block of m = M / S samples in
 * the frame's middle more than 10 times (10 dB) the mean square of the two blocks before it, and above 1e-6.
 */
export function attackFrames(pad, F, M = HOP, S = SHORT) {
  const m = M / S, a = (M - m) / 2, out = new Uint8Array(F + 1);
  const e = (o) => { let s = 0; for (let i = o; i < o + m; i++) s += (pad[i] || 0) ** 2; return s / m; };
  for (let f = 0; f < F; f++) {
    const o = f * M + a;
    let before = e(o - 2 * m) + e(o - m);
    for (let j = 0; j <= S; j++) { const v = e(o + j * m); if (v > 1e-6 && v > 10 * (before / 2 + 1e-6)) { out[f] = 1; break; } before = e(o + (j - 1) * m) + v; }
  }
  return out;
}

export function encodeTrack(pcm, opts = {}) {
  const { kMax = 28, relDb = -32, floorDb = -60, knot = KNOT, short: useShort = true } = { ...(opts.preset ? PRESETS[opts.preset] : {}), ...opts };
  const M = HOP, C = mdct(pcm, M), F = C.length, S = SHORT, m = M / S, a = (M - m) / 2;
  // block switching (spec/CODEAUDIO.md): a frame that holds an attack becomes S short MDCTs; its long neighbours get
  // start and stop windows, so their rows are computed again
  const pad = new Float64Array(pcm.length + 3 * M);
  pad.set(pcm, M);
  const sh = useShort ? attackFrames(pad, F, M, S) : new Uint8Array(F + 1), win = sineWin(M), ws = sineWin(m);
  for (let i = 0; i < F; i++) {
    if (sh[i]) { const row = new Float64Array(M); for (let j = 0; j < S; j++) row.set(mdctAt(pad, i * M + a + j * m, ws, m), j * m); C[i] = row; continue; }
    if (!(i > 0 && sh[i - 1]) && !sh[i + 1]) continue;
    const w = Float64Array.from(win);
    if (i > 0 && sh[i - 1]) for (let n = 0; n < M; n++) w[n] = n < a ? 0 : n < a + m ? ws[n - a] : 1;
    if (sh[i + 1]) for (let n = 0; n < M; n++) w[M + n] = n < a ? 1 : n < a + m ? ws[m + n - a] : 0;
    C[i] = mdctAt(pad, i * M, w, M);
  }
  const blockPeak = (r, j) => db(r.subarray(j * m, (j + 1) * m).reduce((p, v) => Math.max(p, Math.abs(v)), 0));
  const peak = C.map((r) => db(r.reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
  const resid = C.map((r) => Float64Array.from(r));
  // per short frame: each block's peak (dB) and, last, the loudest
  const boff = C.map((r, i) => { if (!sh[i]) return null; const p = Array.from({ length: S }, (_, j) => Math.max(blockPeak(r, j), peak[i] - 99)); p.push(Math.max(...p)); return p; });
  const groups = [];
  for (let g0 = 0; g0 < F; g0 += GROUP) {
    const idx = [];
    for (let i = g0; i < Math.min(g0 + GROUP, F); i++) if (peak[i] > floorDb) idx.push(i);
    if (!idx.length) continue;
    const gain = Math.round(Math.max(...idx.map((i) => peak[i])));
    const grp = { frame: g0, gainDb: gain, cos: [] };
    for (const i of idx) {
      const c = C[i], off = Math.round(peak[i] - gain), A = 10 ** ((gain + off) / 20);
      // a short frame: one offset per block, each coefficient against its own block's peak
      const pk = sh[i] ? Array.from({ length: S }, (_, j) => Math.max(blockPeak(c, j), gain - 99)) : null;
      const offs = pk && pk.map((p) => Math.round(p - gain)), Ab = (b) => (offs ? 10 ** ((gain + offs[Math.floor(b / m)]) / 20) : A);
      const order = [...c.keys()].sort((a, b) => Math.abs(c[b]) - Math.abs(c[a])).slice(0, sh[i] ? 2 * kMax : kMax); // a short frame keeps twice as many: its blocks share them
      const keep = order.filter((b) => db(Math.abs(c[b])) > (pk ? pk[Math.floor(b / m)] : peak[i]) + relDb).sort((a, b) => a - b);
      const q = new Map();
      for (const b of keep) {
        const v = Math.sign(c[b]) * Math.min(QMAX, Math.round(QMAX * Math.sqrt(Math.abs(c[b]) / Ab(b))));
        if (v) q.set(b, v);
      }
      if (!q.size) continue;
      const bins = [...q.keys()], runs = [];
      let cur = [bins[0]];
      for (const b of bins.slice(1)) {
        if (b - cur[cur.length - 1] <= 2) cur.push(b);
        else { runs.push(cur); cur = [b]; }
      }
      runs.push(cur);
      grp.cos.push({ frame: i, off: offs ? offs[0] : off, ...(offs ? { short: S, offs } : {}), runs: runs.map((r) => {
        const vals = [];
        for (let b = r[0]; b <= r[r.length - 1]; b++) vals.push(q.get(b) || 0);
        return [r[0], vals];
      }) });
      for (const [b, v] of q) resid[i][b] = c[b] - Math.sign(v) * Ab(b) * (Math.abs(v) / QMAX) ** 2;
    }
    if (grp.cos.length) groups.push(grp);
  }
  const bands = [];
  for (let j = 0; j + 1 < BANDS.length; j++) {
    const lo = BANDS[j], hi = BANDS[j + 1] - 1, knots = [];
    let last = null;
    for (let i = 0; i < F; i += knot) {
      let e = 0, n = 0;
      // in a short frame: the level of the loudest block over coefficients ceil(lo / S) … floor(hi / S); the decoder
      // fills every block, each that many dB lower as its gain offset is below the loudest
      for (let f = i; f < Math.min(i + knot, F); f++) {
        if (sh[f]) { const j = boff[f].indexOf(boff[f][S]); for (let k = Math.ceil(lo / S); k <= Math.floor(hi / S); k++) { e += resid[f][j * m + k] ** 2; n++; } }
        else for (let b = lo; b <= hi; b++) { e += resid[f][b] ** 2; n++; }
      }
      const d = n ? Math.max(-90, Math.round(10 * Math.log10(e / n + 1e-12))) : last ?? -90;
      if (d !== last || i + knot >= F) { knots.push([i, d]); last = d; }
    }
    if (knots.some(([, d]) => d > -90)) bands.push({ lo, hi, knots });
  }
  return { frames: F, groups, bands };
}

const t3 = (frame, sr) => (frame * HOP / sr).toFixed(3) + 's';

/** Serialise one track model (plus attributes such as id, at, kind, text) to XML; times use the rate sr. */
export function trackToXml(tr, attrs = {}, sr = SR) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const a = Object.entries({ ...attrs, frames: tr.frames }).map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
  const out = [`<track ${a}>`];
  for (const g of tr.groups) {
    out.push(`<g at="${t3(g.frame, sr)}" gainDb="${g.gainDb}">`);
    for (const c of g.cos) {
      const bins = c.runs.map(([lo, v]) => `${lo}:${v.join(',')}`).join(' ');
      // a short frame: S short blocks, one gain offset each (spec/CODEAUDIO.md)
      out.push(c.short ? `<cosine at="${t3(c.frame, sr)}" short="${c.short}" gainOffsetDb="${c.offs.join(',')}" bins="${bins}"/>`
        : `<cosine at="${t3(c.frame, sr)}" gainOffsetDb="${c.off}" bins="${bins}"/>`);
    }
    out.push('</g>');
  }
  for (const b of tr.bands) out.push(`<band lo="${b.lo}" hi="${b.hi}" knots="${b.knots.map(([f, d]) => `${t3(f, sr)}:${d}`).join(' ')}"/>`);
  out.push('</track>');
  return out.join('\n');
}

/** Build the decoder model from an <audio-code> DOM element (browser). */
export function domToModel(el) {
  const ga = (e, n) => e.getAttribute(n) ?? e.getAttribute(n.toLowerCase());
  const sr = +ga(el, 'sr'), hop = +ga(el, 'hop'), fr = (s) => Math.round(parseFloat(s) * sr / hop);
  const els = [...el.querySelectorAll('track')], tracks = els.map((t) => ({
    at: parseFloat(ga(t, 'at') || '0'), frames: +ga(t, 'frames'), kind: ga(t, 'kind'), text: ga(t, 'text'),
    lang: ga(t, 'lang'), vol: parseFloat(ga(t, 'vol') || '1'),
    groups: [...t.querySelectorAll('g')].map((g) => ({
      gainDb: +ga(g, 'gainDb'),
      cos: [...g.querySelectorAll('cosine')].map((c) => {
        const offs = String(ga(c, 'gainOffsetDb')).split(',').map(Number), S = +(ga(c, 'short') || 0);
        return { frame: fr(ga(c, 'at')), off: offs[0], ...(S ? { short: S, offs } : {}),
          runs: String(ga(c, 'bins') || '').trim().split(/\s+/).map((r) => { const [lo, v] = r.split(':'); return [+lo, String(v || '').split(',').map(Number)]; }) };
      }),
    })),
    bands: [...t.querySelectorAll('band')].map((b) => ({
      lo: +ga(b, 'lo'), hi: +ga(b, 'hi'),
      knots: String(ga(b, 'knots') || '').trim().split(/\s+/).map((k) => { const p = k.lastIndexOf(':'); return [fr(k.slice(0, p)), +k.slice(p + 1)]; }),
    })),
  }));
  // same="id": the coded data of an earlier track (v0.3); a reference to no earlier track is damaged: silent
  const by = {};
  els.forEach((t, i) => { const r = ga(t, 'same'), o = r && by[r]; if (r) Object.assign(tracks[i], o ? { frames: o.frames, groups: o.groups, bands: o.bands } : { frames: 0 }); else if (ga(t, 'id')) by[ga(t, 'id')] = tracks[i]; });
  return { sr, hop, samples: +ga(el, 'samples'), tracks };
}

/** Build the decoder model from SVG/XML text (Node and tests). Only reads our own format. */
export function xmlToModel(xml) {
  // never inside a script (a player's source may mention the tag)
  const ac = xml.replace(/<script\b[\s\S]*?<\/script>/g, '').match(/<audio-code\b[^>]*>[\s\S]*?<\/audio-code>/);
  if (!ac) return null;
  const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const head = attrs(ac[0].match(/<audio-code\b[^>]*>/)[0]);
  const sr = +head.sr, hop = +head.hop, fr = (s) => Math.round(parseFloat(s) * sr / hop);
  const by = {};
  const tracks = [...ac[0].matchAll(/<track\b([^>]*)>([\s\S]*?)<\/track>/g)].map(([, ta, body]) => {
    const t = attrs(ta);
    // same="id": the coded data of an earlier track (v0.3); a reference to no earlier track is damaged: silent
    if (t.same) { const o = by[t.same]; return { at: parseFloat(t.at || '0'), frames: o ? o.frames : 0, kind: t.kind, text: t.text, lang: t.lang, vol: parseFloat(t.vol || '1'), groups: o ? o.groups : [], bands: o ? o.bands : [] }; }
    return by[t.id] = {
      at: parseFloat(t.at || '0'), frames: +t.frames, kind: t.kind, text: t.text, lang: t.lang, vol: parseFloat(t.vol || '1'),
      groups: [...body.matchAll(/<g\b([^>]*)>([\s\S]*?)<\/g>/g)].map(([, ga, gb]) => ({
        gainDb: +attrs(ga).gainDb,
        cos: [...gb.matchAll(/<cosine\b([^>]*)\/>/g)].map(([, ca]) => {
          const c = attrs(ca), offs = String(c.gainOffsetDb || '').split(',').map(Number), S = +(c.short || 0);
          return { frame: fr(c.at), off: offs[0], ...(S ? { short: S, offs } : {}), runs: String(c.bins || '').trim().split(/\s+/).map((r) => { const [lo, v] = r.split(':'); return [+lo, String(v || '').split(',').map(Number)]; }) };
        }),
      })),
      bands: [...body.matchAll(/<band\b([^>]*)\/>/g)].map(([, ba]) => {
        const b = attrs(ba);
        return { lo: +b.lo, hi: +b.hi, knots: String(b.knots || '').trim().split(/\s+/).map((k) => { const p = k.lastIndexOf(':'); return [fr(k.slice(0, p)), +k.slice(p + 1)]; }) };
      }),
    };
  });
  return { sr, hop, samples: +head.samples, tracks };
}

/**
 * Decode a model into one mono Float32Array mix. Self-contained: embedded in every SVG.
 * range = [from, to] in samples: only that stretch is made (byte-identical to the whole decode there): every noise
 * value is still drawn in order, but frames that do not reach the stretch skip the inverse transform (the player's parts).
 */
export function decodeModel(model, range) {
  const { sr, hop: M, samples: N } = model, R0 = range ? range[0] : 0, R1 = range ? range[1] : N;
  // damaged data: a header out of range is an error; a track that cannot fit is skipped; unreadable values are silence
  if (!(sr >= 3000 && sr <= 192000) || !(M >= 16 && M <= 8192 && (M & (M - 1)) === 0) || !(Number.isInteger(N) && N >= 0 && N <= sr * 3600)) throw new Error(`damaged sound data: sr=${sr} hop=${M} samples=${N}`);
  const win = new Float32Array(2 * M);
  // inverse MDCT of N coefficients (X from o) into y (2N, before window and 2/N): a DCT-IV of N points through an
  // N/2-point complex FFT (pre-twiddle, radix-2 FFT, post-twiddle), then unfolded by the DCT-IV's symmetries
  const plans = {};
  const imdct = (X, o, N, y) => {
    let p = plans[N];
    if (!p) {
      const H = N / 2, bits = Math.round(Math.log2(H)), pre = new Float64Array(N), post = new Float64Array(N), tw = new Float64Array(H), rev = new Uint16Array(H);
      for (let k = 0; k < H; k++) { pre[2 * k] = Math.cos((-Math.PI * k) / N); pre[2 * k + 1] = Math.sin((-Math.PI * k) / N); post[2 * k] = Math.cos((-Math.PI * (k + 0.25)) / N); post[2 * k + 1] = Math.sin((-Math.PI * (k + 0.25)) / N); }
      for (let j = 0; j < H / 2; j++) { tw[2 * j] = Math.cos((-2 * Math.PI * j) / H); tw[2 * j + 1] = Math.sin((-2 * Math.PI * j) / H); }
      for (let i = 0; i < H; i++) { let r = 0; for (let b = 0; b < bits; b++) r = (r << 1) | ((i >> b) & 1); rev[i] = r; }
      p = plans[N] = { H, pre, post, tw, rev, re: new Float64Array(H), im: new Float64Array(H), u: new Float64Array(N) };
    }
    const { H, pre, post, tw, rev, re, im, u } = p;
    for (let k = 0; k < H; k++) { const a = X[o + 2 * k], b = X[o + N - 1 - 2 * k], c = pre[2 * k], s = pre[2 * k + 1], r = rev[k]; re[r] = a * c - b * s; im[r] = a * s + b * c; }
    for (let len = 2; len <= H; len <<= 1) {
      const half = len >> 1, step = H / len;
      for (let i = 0; i < H; i += len) for (let j = 0; j < half; j++) {
        const wr = tw[2 * j * step], wi = tw[2 * j * step + 1], a = i + j, b = a + half, tr = re[b] * wr - im[b] * wi, ti = re[b] * wi + im[b] * wr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
      }
    }
    for (let n = 0; n < H; n++) { const c = post[2 * n], s = post[2 * n + 1]; u[2 * n] = re[n] * c - im[n] * s; u[N - 1 - 2 * n] = -(re[n] * s + im[n] * c); }
    for (let n = 0; n < 2 * N; n++) { const m = n + N / 2; y[n] = m < N ? u[m] : m < 2 * N ? -u[2 * N - 1 - m] : -u[m - 2 * N]; }
  };
  for (let n = 0; n < 2 * M; n++) win[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * M));
  const mix = new Float32Array(N);
  // a band's noise level in dB at frame i, linear between its knots
  const level = (ks, i) => {
    if (i <= ks[0][0]) return ks[0][1];
    if (i >= ks[ks.length - 1][0]) return ks[ks.length - 1][1];
    let k = 0; while (ks[k + 1][0] < i) k++;
    return ks[k][1] + (ks[k + 1][1] - ks[k][1]) * (i - ks[k][0]) / (ks[k + 1][0] - ks[k][0]);
  };
  let seed = 1;
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (const tr of model.tracks) {
    const F = tr.frames;
    if (!(F > 0 && Number.isInteger(F) && F * M <= N + 4 * M)) continue;
    // short[i] = S when frame i is S short blocks of M / S coefficients (bin m j + k = coefficient k of block j)
    const C = new Float32Array(F * M), main = new Uint8Array(F * M), short = new Uint8Array(F + 2), soff = [];
    for (const g of tr.groups) for (const c of g.cos) {
      const A = Math.pow(10, (g.gainDb + c.off) / 20), m = c.short ? M / c.short : M;
      if (c.short && c.frame >= 0 && c.frame < F) { short[c.frame] = c.short; soff[c.frame] = c.offs; }
      for (const [lo, vals] of c.runs) vals.forEach((q, j) => {
        const a = c.short ? Math.pow(10, (g.gainDb + c.offs[Math.floor((lo + j) / m)]) / 20) : A;
        if (q) { C[c.frame * M + lo + j] = Math.sign(q) * a * (Math.abs(q) / 9) ** 2; main[c.frame * M + lo + j] = 1; }
      });
    }
    seed = 1;
    const off = Math.round(tr.at * sr), vol = tr.vol ?? 1;
    // frame i reaches the mix at off + (i - 1) M … off + (i + 1) M; outside a range its noise draws are skipped at
    // once (the generator adds a constant per draw, so n draws are one step: the values after it are the same)
    const away = (i) => off + (i + 1) * M <= R0 || off + (i - 1) * M >= R1;
    for (const b of tr.bands) {
      const ks = b.knots;
      for (let i = 0; i < F; i++) {
        if (range && away(i)) { const S = short[i], n = S ? S * Math.max(0, Math.floor(b.hi / S) - Math.ceil(b.lo / S) + 1) : b.hi - b.lo + 1; if (!(level(ks, i) <= -89)) seed = (seed + Math.imul(n, 0x6d2b79f5)) | 0; continue; }
        const d = level(ks, i);
        if (d <= -89) continue;
        const rms = Math.pow(10, d / 20) * 0.7, S = short[i];
        // in a short frame a band covers coefficients ceil(lo / S) … floor(hi / S) of every block
        if (S) { const m = M / S, o = soff[i], top = Math.max(...o); for (let j = 0; j < S; j++) { const g = rms * Math.pow(10, (o[j] - top) / 20); for (let k = Math.ceil(b.lo / S); k <= Math.floor(b.hi / S); k++) { const r = (rnd() * 2 - 1) * 1.7320508; if (!main[i * M + j * m + k]) C[i * M + j * m + k] += r * g; } } continue; }
        for (let bin = b.lo; bin <= b.hi; bin++) { const r = (rnd() * 2 - 1) * 1.7320508; if (!main[i * M + bin]) C[i * M + bin] += r * rms; }
      }
    }
    const out = new Float32Array((F + 2) * M), fr = new Float64Array(2 * M);
    // short blocks: sine window of 2m, hop m, block j at a + m j in the frame's span (a = (M - m) / 2);
    // a long frame next to a short one is flat where the short blocks need room (start and stop windows)
    const sw = (S) => { const m = M / S, w = new Float32Array(2 * m); for (let n = 0; n < 2 * m; n++) w[n] = Math.sin((Math.PI * (n + 0.5)) / (2 * m)); return { m, a: (M - m) / 2, w }; };
    for (let i = 0; i < F; i++) {
      if (away(i)) continue;
      if (short[i]) {
        const { m, a, w } = sw(short[i]), f2 = new Float64Array(2 * m);
        for (let j = 0; j < short[i]; j++) {
          let any = false;
          for (let k = 0; k < m && !any; k++) any = C[i * M + j * m + k] !== 0;
          if (!any) continue;
          imdct(C, i * M + j * m, m, f2);
          for (let n = 0; n < 2 * m; n++) out[i * M + a + j * m + n] += w[n] * f2[n] * (2 / m);
        }
        continue;
      }
      let any = false;
      for (let k = 0; k < M && !any; k++) any = C[i * M + k] !== 0;
      if (any) imdct(C, i * M, M, fr);
      let wl = win;
      if (any && ((i > 0 && short[i - 1]) || short[i + 1])) {
        wl = Float32Array.from(win);
        if (i > 0 && short[i - 1]) { const { m, a, w } = sw(short[i - 1]); for (let n = 0; n < M; n++) wl[n] = n < a ? 0 : n < a + m ? w[n - a] : 1; }
        if (short[i + 1]) { const { m, a, w } = sw(short[i + 1]); for (let n = 0; n < M; n++) wl[M + n] = n < a ? 1 : n < a + m ? w[m + n - a] : 0; }
      }
      if (any) for (let n = 0; n < 2 * M; n++) out[i * M + n] += wl[n] * fr[n] * (2 / M);
    }
    for (let n = Math.max(0, R0 - off), e = Math.min(F * M, R1 - off); n < e; n++) { const j = off + n; if (j >= 0 && j < N) mix[j] += out[n + M] * vol; }
  }
  for (let i = Math.max(0, R0); i < Math.min(N, R1); i++) if (!Number.isFinite(mix[i])) mix[i] = 0;
  let peak = 0;
  for (let i = Math.max(0, R0); i < Math.min(N, R1); i++) peak = Math.max(peak, Math.abs(mix[i]));
  if (peak > 0.98) for (let n = 0; n < N; n++) mix[n] *= 0.98 / peak;
  return mix;
}
