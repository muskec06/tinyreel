# Phase 16 handoffs

### phase-16/01-edit-eval — done (183cd09)
- What exists: tools/edit-eval.mjs (`scoreEdit`, `scoreAll`, `lineDiff`, `--self`, `--live`, `--write`, `--check`), evals/edits.jsonl (12 cases, regex/voice checks), evals/edits/ (4 models), bench/EDIT.md, evals/EDIT-NOTES.md.
- Result: 48/48 landed, median 2 lines rewritten, 1 new warning (Gemini voice overlap). Spend $0.25; README total $8.99 (readme-numbers counts evals/edits).
- Decision: D-050 whole-reel answers, no diff form. Next step will use: bench/EDIT.md, `scoreAll()`, tools/models-page.mjs (stills pattern), tools/readme-numbers.mjs.
- Left: none.

### phase-16/02-edit-showcase — done (87969db)
- What exists: docs/EDITS.md (tools/edits-page.mjs `--write/--check/--stills`, 60 stills on Pages in media/edits/), tools/poster-stills.mjs (shared with models-page), README edit paragraph + heading "Editing changes a line or two" (was "one-line"), checked by readme-numbers.
- Seen in stills: Haiku's Q5 edit left the old arrow pointing at Q4; GPT's dark page hides the dark phone frame. The checks do not catch layout follow-ups like these.
- Left: none.

### phase-16/03-phase16-gate — done (b95e21d)
- What exists: report docs/reports/2026-12-17-phase-16.md, 0.17.0, phase-17 step files (edit judge, follow-up fix if one cause dominates, gate).
- Next step will use: tools/agent-judge.mjs (vision call, cost), tools/poster-stills.mjs, tools/edit-eval.mjs `scoreAll()`, evals/edits/.
- Left: none.
