# Phase-155 handoffs

### phase-155/01-long-v20 — done (93dacfe)
- What exists: evals/responses-long/*@v20 (24 answers, $0.26), bench/EVAL.md and WARNINGS.md rewritten; README long line + counts (1,902 answers, $19.32); evals/NOTES.md "Long videos, v20".
- Result: valid 17/24, clean 10 (v13 15/13). Main cause: Haiku wrote whole-reel times inside parts (4 of 6).
- Next step will use: the gate; phase 156 should accept (with a note) part times written for the whole reel. Left: none.

### phase-155/02-phase155-gate — done (435dc8a)
- What exists: report docs/reports/2026-12-19-phase-155.md, 0.156.0, phase-156 step files (whole-reel times inside parts read with a note; gate).
- Next step will use: src/parse.js parts (`local`, `shift`), test/parse.test.js, tools/eval.mjs --write. Left: none.
