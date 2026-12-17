# Phase 17 handoffs

### phase-17/01-edit-judge — done (301251f)
- What exists: tools/edit-judge.mjs (Sonnet 5.5, 4 frames, `follow` 1–5 + cause), evals/edits/*/<id>.judge.json, judge columns and causes in bench/EDIT.md (edit-eval `scoreAll()` reads them), notes by hand in evals/EDIT-NOTES.md.
- Result: 32/48 score 5, 8 ≤ 3: data-q5 arrow by fixed points (4, all models), flow-voice case contradicts its scene (3, my case), stale "three languages" (1).
- Next step will use: the data-q5 answers, src/compile.js chart layout. Open: flow-voice request could be reworded (would need new answers).
- Left: none.

### phase-17/02-follow-fix — done (98318d4)
- What exists: chart `trend=` (src/parse.js `chartParts`, D-051), draw on dashed shapes via mask (src/compile.js `render`, D-052), tools/svg-check.mjs (`repeatedAttribute`, check.sh, CI), frozen edit bases evals/edit-bases/, cases trend-q5/trend-orange, prompt 1,299 tokens.
- Result: trend-q5 judged 5,5,5,5 (data-q5 was 2,2,2,3). 18 saved scenes that never opened now do. Spend $9.36.
- Next step will use: bench/EDIT.md, evals/EDIT-NOTES.md for the report. Left: none.

### phase-17/03-phase17-gate — done (b932432)
- What exists: report docs/reports/2026-12-17-phase-17.md, 0.18.0, phase-18 step files (eval v8, pages on v8, gate).
- Next step will use: tools/eval.mjs `--live --tag v8`, tools/warning-counts.mjs, tools/svg-check.mjs, tools/models-page.mjs `TAG`.
- Left: none.
