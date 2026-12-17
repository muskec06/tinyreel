# Phase-40 handoffs

### phase-40/01-vtt — done (cecec01)
- What exists: src/vtt.js `toVtt(svg)` (no dependencies, exported from src/index.js) reads `<g class="a sub">` cues (`data-t`, one line per outer tspan, words joined) and writes WebVTT; `tinyreel vtt <in.svg> [-o out.vtt]`. Test with two voices, a two-line cue and a scene with no subtitles.
- Next step will use: `toVtt` in tools/render.mjs beside the MP4.
- Run: `node bin/tinyreel.js vtt docs/gallery/hello.svg`. Left: none.

### phase-40/02-render-vtt — done (f9bf7bd)
- What exists: tools/render.mjs writes `<name>.vtt` (toVtt) beside an MP4 when the SVG has subtitles; tools/media.mjs calls render, so Pages media get `media/<name>.vtt` with no change. Checked locally: hello.mp4 + hello.vtt. README render line and AGENTS.md step 6 name it.
- Next step will use: the phase-40 commits for the report. Left: none.

### phase-40/03-phase40-gate — done (a7c15bf)
- What exists: report docs/reports/2026-12-17-phase-40.md, 0.41.0, phase-41 step files (MCP render reports the .vtt, build names the title; docs; gate).
- Next step will use: `tinyreel_render` / `tinyreel_build` handlers and `renderMp4()` in bin/tinyreel-mcp.js, test/mcp.test.js. Left: none.
