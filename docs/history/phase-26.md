# Phase-26 handoffs

### phase-26/01-overlap-causes — done (9884892)
- What exists: tools/overlap-causes.mjs (`causes()`), evals/VOICE-NOTES.md.
- Result: 115 overlaps in 76 answers; 100 % absolute times (`say +` never overlaps), 97 % left less than 0.4 s a word (median 70 % of it); a motion starts with the late voice in 34 %.
- Next step will use: ai/SYSTEM_PROMPT.md (1,297 tokens; style line and example), tools/eval.mjs v11 (cap $0.5). Left: none.

### phase-26/02-overlap-fix — done (d2dd7e2)
- What exists: prompt style line + two-voice example with `say +0.3s` (1,298 tokens), `LATE_CHAIN` 5 s for a last `say +…` voice (src/compile.js), parse error for backward spans, pulse span error, tests, D-060, eval v11 (80), MODELS.md on v11.
- Result: `say +` 0 → 13 answers, overlapping answers 5 → 3, clean 65 → 69 of 80. Spend $0.46.
- Next step will use: evals/NOTES.md v10/v11 for the report. Left: none.

### phase-26/03-phase26-gate — done (cb1387f)
- What exists: report docs/reports/2026-12-17-phase-26.md, 0.27.0, phase-27 step files (countdown digits, `count … pop` only if it pays, gate).
- Next step will use: tools/counter-count.mjs `counters()` groups, src/compile.js `countMotion()`. Left: none.
