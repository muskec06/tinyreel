# Phase-69 handoffs

### phase-69/01-chapters — done (72b8e3a)
- What exists: `data-parts="t name|…"` on the root of a scene in parts (src/compile.js); player ticks + PageUp/PageDown (src/runtime.js, aria-keyshortcuts); `toChapters` (src/vtt.js), `tinyreel vtt --chapters`, tools/render.mjs writes out.chapters.vtt beside the MP4. Docs: LANGUAGE.md parts, README keyboard sentence.
- Numbers: player 10.5 → 11.0 KB (+0.47, within the step's +0.5); README and launch posts say "11 KB player" (checked). Tests 110.
- Left: none.

### phase-69/02-phase69-gate — done (ddcf32b)
- What exists: report docs/reports/2026-12-17-phase-69.md, 0.70.0, phase-70 step files (player cost per frame: measure, fix or record; gate).
- Next step will use: src/runtime.js (`anims`, `tick`, `seek`), test/player.test.js (how Chromium is found), playwright CDP throttling. Left: none.
