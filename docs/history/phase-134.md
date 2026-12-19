# Phase-134 handoffs

### phase-134/01-guide-room — partial (1904d5e)
- What exists: v18 measured live ($0.50; recorded total $17.19): guide with `words` + stacked bars at 1,299 tokens gave 72 of 80 clean short answers (v16 75), so the guide is back to v16 (D-118); two new briefs `--set turns`: stacked bars 3 of 4 models, `words` 2 of 4, 8 compile, 6 clean.
- The misses do not touch trimmed lines (overlapping voices, never-visible shapes, one Qwen answer at the token cap): likely noise around 72–75, as v13–v17 ranged 68–75.
- Left: the two features are still not in the guide. Decision for the gate: a different trim, or a repeat of v16 to measure the noise first.
- Next step will use: phase-134/02 gate (0.135.0).
