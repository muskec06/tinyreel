# Phase-150 handoffs

### phase-150/01-edit-motion — done (82f5de6)
- What exists: 6 motion edit cases (water-rain/river, pendulum-wide, van-wait, throw-no60, heart-100) on 5 new frozen bases; bench/EDIT.md 73/80 landed, median 2/2.
- Fix: `words` cue lists inside a `part` shift each time (parse.js `shift`), test added.
- Next step will use: bench/EDIT.md, evals/EDIT-NOTES.md "Motion edits". Run: `node tools/edit-eval.mjs --write`. Decision: D-129. Spend $19.06.
- Open: misses are reel length not raised (2), cue count, Qwen empty answers. Left: none.

### phase-150/02-phase150-gate — done (c172135)
- What exists: report docs/reports/2026-12-19-phase-150.md, 0.151.0, phase-151 step files (warning for anything past a fixed reel length; gate).
- Next step will use: src/compile.js warnings, tools/warning-counts.mjs, evals/edits.jsonl van-wait. Left: none.
