# Phase 16 handoffs

### phase-16/01-edit-eval — done (183cd09)
- What exists: tools/edit-eval.mjs (`scoreEdit`, `scoreAll`, `lineDiff`, `--self`, `--live`, `--write`, `--check`), evals/edits.jsonl (12 cases, regex/voice checks), evals/edits/ (4 models), bench/EDIT.md, evals/EDIT-NOTES.md.
- Result: 48/48 landed, median 2 lines rewritten, 1 new warning (Gemini voice overlap). Spend $0.25; README total $8.99 (readme-numbers counts evals/edits).
- Decision: D-050 whole-reel answers, no diff form. Next step will use: bench/EDIT.md, `scoreAll()`, tools/models-page.mjs (stills pattern), tools/readme-numbers.mjs.
- Left: none.
