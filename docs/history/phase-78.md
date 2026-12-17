# Phase-78 handoffs

### phase-78/01-build-time — done (72a2be4)
- What exists: tools/build-time.mjs (`nodeTimes`, `median`; Chromium page build; `--no-browser`), bench/BUILD-TIME.md.
- Result: rebuilds 13–116 ms in Node, 15–116 ms in Chromium (slowest passwords); lint ≤ 28 ms; playground debounce 450 ms.
- Decision: no per-stage timing option in `compile`: the slowest build is a quarter of the debounce, so a split would not change what to do (02 records D-081).
- Run: `node tools/build-time.mjs --write`. Left: none.

### phase-78/02-speed-up — done (8c3ec28)
- What exists: D-081 (no speed-up; builds ≤ 116 ms against a 450 ms debounce). No code change.
- Next step will use: bench/BUILD-TIME.md numbers for the gate report. Left: none.

### phase-78/03-phase78-gate — done (28cc12e)
- What exists: report docs/reports/2026-12-17-phase-78.md, 0.79.0, phase-79 step files (every word documented; gate).
- Next step will use: `COMMANDS`, `KEYS` (src/parse.js), docs/LANGUAGE.md sections, tools/language-stills.mjs. Left: none.
