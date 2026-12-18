# Phase-85 handoffs

### phase-85/01-player-min — done (37a792c)
- What exists: tools/player-min.mjs (terser 5.51.4, BSD-2-Clause, pinned dev only) → bench/PLAYER-SIZE.md and src/player.min.js; runtimeSource() embeds the minified player, leanSource() keeps the lean one.
- Result: 12,819 → 8,948 bytes (30.2 %), gzip 4,750 → 3,837 (19 %). Player tests, touch-check, stills, svg-check pass; builds deterministic.
- Decision: D-082 adopt (just over the 30 % bar). A test fails if src/player.min.js differs from a fresh minify.
- Run: after any change to src/runtime.js or src/codeaudio.js decoder: `node tools/player-min.mjs --write-src --write`, then rebuild the gallery.
- Gallery rebuilt; README and launch posts say "9 KB player".
- Next step will use: phase-85/02 gate (0.86.0, plan phase 86).

### phase-85/02-phase85-gate — done (6ba90a8)
- What exists: report docs/reports/2026-12-18-phase-85.md, 0.86.0, phase-86 step files (time to first sound; start sooner if needed; gate).
- Next step will use: src/runtime.js (when the player is ready), docs/gallery/*.svg, Playwright with a CDP session. Left: none.
