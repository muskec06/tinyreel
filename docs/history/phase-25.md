# Phase-25 handoffs

### phase-25/01-eval-v10 — done (9978770)
- What exists: evals/responses/*@v10 (80), bench/EVAL.md, evals/NOTES.md "v10", docs/MODELS.md on v10, README v10 numbers; tools/counter-count.mjs fixed (scale, parts).
- Result: clean 65 of 80 (v9 71; Gemini 18 → 12, its usual range); `count` in all 4 progress answers (2,167 → 850 tokens), countdowns still stacked. Spend $0.43.
- Correction: "10 answers show two numbers at once" (phase 24) was a tool error; it is 0, and covered-text already warns on stacked texts that show at once → 02 has no case.
- Next step will use: 02 skipped with these counts. Left: none.

### phase-25/02-stacked-warning — skipped (0494d25)
- Why: 0 answers show stacked numbers at once once scale and parts are read (01); covered-text already warns on that case. D-059.
- Left: none.
