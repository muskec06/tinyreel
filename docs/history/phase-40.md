# Phase-40 handoffs

### phase-40/01-vtt — done (cecec01)
- What exists: src/vtt.js `toVtt(svg)` (no dependencies, exported from src/index.js) reads `<g class="a sub">` cues (`data-t`, one line per outer tspan, words joined) and writes WebVTT; `tinyreel vtt <in.svg> [-o out.vtt]`. Test with two voices, a two-line cue and a scene with no subtitles.
- Next step will use: `toVtt` in tools/render.mjs beside the MP4.
- Run: `node bin/tinyreel.js vtt docs/gallery/hello.svg`. Left: none.
