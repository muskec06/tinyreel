# Phase-29 handoffs

### phase-29/01-covers-causes — done (a2a40b3)
- What exists: tools/covers-causes.mjs (covers warnings by cause), evals/OVERLAP-NOTES.md "What is left": 70 warnings in 42 answers; largest group icon on centred text inside one moving parent (22 in 19).
- Next step will use: `besideIcon()` in src/compile.js: let the fix through when icon and text move only with the same parents (21 of 25 stay inside).
- Run: `node tools/covers-causes.mjs [--list icon-centred-in-moving-parent]`. Left: none.
