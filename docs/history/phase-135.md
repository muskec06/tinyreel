# Phase-135 handoffs

### phase-135/01-eval-noise — done (56242bb)
- What exists: v16b = the v16 guide again ($0.39; recorded total $17.58): 68 of 80 clean (Haiku 17, Gemini 16, GPT 19, Qwen 16) against 75 first time, so one guide spans 7 answers.
- The guide is now v18 (1,299 tokens; `words`, stacked bars; text checked against the v18 answers' prompt hash cfbee84f2379) (D-119, replaces D-118).
- Rule for later guide changes: kept when clean short answers are at or above the lower of two runs of the guide they replace (68 now).
- Next step will use: phase-135/02 gate (0.136.0).

### phase-135/02-phase135-gate — done (2230b76)
- What exists: report docs/reports/2026-12-19-phase-135.md, 0.136.0, phase-136 step files (a water-cycle science explainer; gate).
- Next step will use: `icon`, `path`, `draw`, `words`, `scale`, `color` in docs/LANGUAGE.md; examples/moon-phases.reel as a model; Piper voices; tools/stills-check.mjs. Left: none.
