# Phase-24 handoffs

### phase-24/01-counter-count — done (0ae2f3f)
- What exists: tools/counter-count.mjs (`counters()`, `scan()`, `agentScan()`), evals/COUNTER-NOTES.md.
- Result: 74 of 821 answers fake a counter; one counting line would save 3.18 % of answer tokens (bar: 1 %); 10 answers stack numbers that show at once, none warned.
- Next step will use: src/parse.js MOTIONS, src/compile.js text output and motionCss, decodeModel/domToModel for the format, ai/SYSTEM_PROMPT.md (1,298 tokens). Open: stacked texts at one place are not a covered-text warning. Left: none.

### phase-24/02-count-motion — done (960acb3)
- What exists: `count id t0..t1 a..b [step=]` (`countMotion()` in src/compile.js: values as stacked tspans under a one-line clip, one steps() keyframe), prompt row (1,297 tokens), LANGUAGE.md section, playground help, data-story "+100%", test, D-058.
- Result: one line replaces 74 answers' stacks of texts (3.2 % of answer tokens).
- Next step will use: phase report; a later eval (live) would show whether models use `count`. Open: stacked texts at one place still not warned. Left: none.

### phase-24/03-phase24-gate — done (915a8bf)
- What exists: report docs/reports/2026-12-17-phase-24.md, 0.25.0, phase-25 step files (eval v10, stacked-text warning, gate); launch texts carry the refreshed bench numbers.
- Next step will use: tools/eval.mjs (`--live --tag v10`), tools/counter-count.mjs, tools/models-page.mjs `TAG`. Left: none.
