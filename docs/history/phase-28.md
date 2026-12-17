# Phase-28 handoffs

### phase-28/01-icon-text-count — done (8f60c92)
- What exists: tools/reanchor-count.mjs (`reanchor()`, `count()`), evals/OVERLAP-NOTES.md "Re-anchor".
- Result: 106 icon-on-centred-text warnings in 58 answers; re-anchoring clears all, 105 with no new warning, 102 inside the parent (96 %); 8 of 10 stills plainly intended, 2 not on screen at the poster.
- Next step will use: `coverText()` (collect pairs), `offFrame()` note pattern (D-040). Left: none.

### phase-28/02-icon-text-fix — done (ca0a86a)
- What exists: compile.js `besideIcon()`: an icon on a centred text moves the text beside it (start after / end before) with a note; skipped when either moves or it would leave frame/parent. covers-text answers 78 → 42.
- Next step will use: bench/WARNINGS.md, evals/OVERLAP-NOTES.md "Re-anchor" for the phase-28 report.
- Run: `node --test test/compile.test.js` · `node tools/warning-counts.mjs --check`
- Decision: D-062. Gallery and stills unchanged.
- Open: texts laid over texts stay a warning. Left: none.

### phase-28/03-phase28-gate — done (721a31e)
- What exists: report docs/reports/2026-12-17-phase-28.md, 0.29.0, phase-29 step files (sort the covers-text answers left by cause, fix the largest group only if right, gate).
- Next step will use: `coverText(..., found)` in src/compile.js, tools/reanchor-count.mjs and tools/overlap-causes.mjs patterns, `answers()` in tools/warning-counts.mjs. Left: none.
