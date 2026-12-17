# Phase-37 handoffs

### phase-37/01-loop-number — done (84b83e0)
- What exists: `loop()` in tools/repair-eval.mjs and a "The loop" table in bench/REPAIR.md: short v13 74 → 78 of 80 clean after one repair (2 empty), long 13 → 18 of 24. README and Show HN lines, checked by readme-numbers.
- Next step will use: evals/repair/short/<model>@v13/ for the MODELS page.
- Run: `node tools/repair-eval.mjs --write`. Left: none.

### phase-37/02-models-v13 — done (cee29b0)
- What exists: tools/models-page.mjs on v13; answers that one repair made clean (4) get a "fixed in one round" still and playground link; the Pages stills step renders them too (checked locally: 82 stills). README link says v13.
- Next step will use: the phase-37 commits for the report. Left: none.

### phase-37/03-phase37-gate — done (6a1943b)
- What exists: report docs/reports/2026-12-17-phase-37.md, 0.38.0, phase-38 step files (title, description and roles in the SVG; the player from the keyboard; gate).
- Next step will use: the root `<svg>` writer in src/compile.js, `reel` options in src/parse.js, voice lines (ast.sounds). Left: none.
