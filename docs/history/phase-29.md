# Phase-29 handoffs

### phase-29/01-covers-causes — done (a2a40b3)
- What exists: tools/covers-causes.mjs (covers warnings by cause), evals/OVERLAP-NOTES.md "What is left": 70 warnings in 42 answers; largest group icon on centred text inside one moving parent (22 in 19).
- Next step will use: `besideIcon()` in src/compile.js: let the fix through when icon and text move only with the same parents (21 of 25 stay inside).
- Run: `node tools/covers-causes.mjs [--list icon-centred-in-moving-parent]`. Left: none.

### phase-29/02-covers-fix — done (eb42487)
- What exists: `besideIcon()` lets the fix through when icon and text move only with the same parents (`movers()`); covers-text answers 42 → 25, covers warnings 70 → 50.
- Next step will use: tools/covers-causes.mjs counts for the phase-29 report.
- Run: `node tools/covers-causes.mjs` · `node --test test/compile.test.js`
- Decision: D-063. Open: stacked texts (16 warnings, 3 answers) and touching rows inside moving cards (12, 4) stay warnings. Left: none.

### phase-29/03-phase29-gate — done (a85f63d)
- What exists: report docs/reports/2026-12-17-phase-29.md, 0.30.0, phase-30 step files (eval v13 with the v11 prompt, sort what it gets wrong, gate).
- Next step will use: tools/eval.mjs (--live, --write), evals/NOTES.md, tools/readme-numbers.mjs and tools/models-page.mjs (TAG). Left: none.
