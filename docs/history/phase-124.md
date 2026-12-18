# Phase-124 handoffs

### phase-124/01-guide-live — done (304720c)
- What exists: live runs v15/v16 (four models, 20 short briefs) in evals/responses, three row briefs (evals/prompts-row.jsonl, `--set row`) in evals/responses-row; evals/NOTES.md and bench/EVAL.md; README patterns and spend ($16.19, now every responses-* folder).
- Numbers: v15 (all phase-123 trims) 68 of 80 clean, 7 voice overlaps; restored "(after the one before)" on `say +0.3s`, dropped spin `[origin=x,y]` (1,298 tokens); v16 75 of 80 (v13 74, v14 71). Rows: all four used `row` for linear search, none for bubble sort or a queue. Spend this step $0.96.
- Decision: D-111 · Open: models write boxes that move as rect+text even with `row` (moving `id-3` is not shown in the guide).
- Next step will use: phase-124/02 gate (0.125.0). Left: none.

### phase-124/02-phase124-gate — done (a602cb5)
- What exists: report docs/reports/2026-12-18-phase-124.md, 0.125.0, phase-125 step files (the guide's row line shows a moving box, measured on row and short briefs; gate).
- Next step will use: ai/SYSTEM_PROMPT.md row line, tools/eval.mjs --live (--set row), evals/NOTES.md. Left: none.
