# Phase-75 handoffs

### phase-75/01-reach — done (5ea466d)
- What exists: tools/reach.mjs (`answers`, `unknownWords`, `reach`) and bench/REACH.md over 1,446 saved answers from 8 models.
- Found: unknown keys are rare and each from one model (`spin=`, `delay=`, `suffix=`, `x=`, `y=`, `by=`); the top failure is `duplicate id` (5 answers, 2 models), then x,y pairs and unknown icons.
- Decision: D-080, add nothing; `duplicate id` names the first line and a new name. Run: `node tools/reach.mjs --write`.
- Next step will use: D-080 (nothing to add) for the phase 76 plan. Left: none.

### phase-75/02-phase75-gate — done (8d47a9d)
- What exists: report docs/reports/2026-12-17-phase-75.md, 0.76.0, phase-76 step files (one-click fix; gate).
- Next step will use: `didYouMean` (src/near.js), `problems()` in playground/index.html, the `check` command in bin/tinyreel.js, `typos` in tools/fuzz.mjs. Left: none.
