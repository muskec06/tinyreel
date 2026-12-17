// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// The subtitles of a compiled SVG as WebVTT, for an MP4 made from it. Read from the SVG, not the scene, so each cue
// has the times the build gave it (the real voice length when a voice engine ran).

const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const stamp = (t) => {
  const ms = Math.round(t * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`;
};

/** WebVTT text of every subtitle in a compiled SVG, in time order; just the header when it has none. */
export function toVtt(svg) {
  const cues = [];
  for (const m of svg.matchAll(/<g class="a sub"[^>]*><text [^>]*data-t="([\d.]+)\.\.([\d.]+)"[^>]*>([\s\S]*?)<\/text><\/g>/g)) {
    // each line of a subtitle is a tspan with its own x; words inside it (sub=words) are tspans without one
    const lines = m[3].split(/<tspan x="[^"]*"(?: dy="[^"]*")?>/).map((l) => unesc(l.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()).filter(Boolean);
    // a cue cannot hold a blank line or "-->"
    if (lines.length) cues.push({ t0: +m[1], t1: +m[2], text: lines.join('\n').replace(/-->/g, '->') });
  }
  cues.sort((a, b) => a.t0 - b.t0 || a.t1 - b.t1);
  return `WEBVTT\n${cues.map((c, i) => `\n${i + 1}\n${stamp(c.t0)} --> ${stamp(c.t1)}\n${c.text}\n`).join('')}`;
}

/** WebVTT chapters of a compiled SVG made in parts (one cue per part: its name, from its start to the next); null without parts. */
export function toChapters(svg) {
  const parts = /<svg\b[^>]*\sdata-parts="([^"]*)"/.exec(svg), D = +(/<svg\b[^>]*\sdata-duration="([\d.]+)"/.exec(svg) || [0, 0])[1];
  if (!parts) return null;
  const list = unesc(parts[1]).split('|').map((p) => { const i = p.indexOf(' '); return { t0: parseFloat(p.slice(0, i)), name: p.slice(i + 1) }; });
  return `WEBVTT\n${list.map((c, i) => `\n${i + 1}\n${stamp(c.t0)} --> ${stamp(i + 1 < list.length ? list[i + 1].t0 : D)}\n${c.name}\n`).join('')}`;
}
