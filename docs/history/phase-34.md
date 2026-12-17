# Phase-34 handoffs

### phase-34/01-long-v13 — done (343accf)
- What exists: long briefs with today's prompt (`--set long --tag v13`, $0.32): valid 15 of 24, clean 13 (phase 6: 19, 17); all answers use parts; Qwen empty in 4 of 6. evals/NOTES.md "Long videos, v13"; spend $13.40.
- Next step will use: the 7 failures there (each a different one-line slip) and the cause counts over all 1,218 saved answers.
- Run: `node tools/eval.mjs --write`. Left: none.

### phase-34/02-long-causes — done, no fix (e9b47ab)
- What exists: the long v13 failures sorted (evals/NOTES.md): 7 different one-line slips, none above 3 in all 1,218 saved answers; Qwen's empty answers are its thinking cap (D-064). No compiler change.
- Next step will use: phase-34 numbers for the report. Left: none.

### phase-34/03-phase34-gate — done (f8df4bb)
- What exists: report docs/reports/2026-12-17-phase-34.md, 0.35.0, phase-35 step files (send each failing or warned v13 answer back once, count fixes, put the number where people read it, gate).
- Next step will use: `live()` request code and `extractReel` in tools/eval.mjs, evals/responses*/<model>@v13/. Left: none.
