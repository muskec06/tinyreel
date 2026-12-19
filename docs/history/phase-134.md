# Phase-134 handoffs

### phase-134/01-guide-room — partial (1904d5e)
- What exists: v18 measured live ($0.50; recorded total $17.19): guide with `words` + stacked bars at 1,299 tokens gave 72 of 80 clean short answers (v16 75), so the guide is back to v16 (D-118); two new briefs `--set turns`: stacked bars 3 of 4 models, `words` 2 of 4, 8 compile, 6 clean.
- The misses do not touch trimmed lines (overlapping voices, never-visible shapes, one Qwen answer at the token cap): likely noise around 72–75, as v13–v17 ranged 68–75.
- Left: the two features are still not in the guide. Decision for the gate: a different trim, or a repeat of v16 to measure the noise first.
- Next step will use: phase-134/02 gate (0.135.0).

### phase-134/02-phase134-gate — done (6cf42e4)
- What exists: report docs/reports/2026-12-18-phase-134.md, 0.135.0, phase-135 step files (the v16 guide run again to measure the noise, then decide on v18; gate).
- Next step will use: tools/eval.mjs --live (tag v16b), the v18 guide text (phase-134/01 diff: `git show 1904d5e~1` and the session's v18 prompt), evals/NOTES.md, bench/EVAL.md. Left: none.
