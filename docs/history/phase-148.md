# Phase-148 handoffs

### phase-148/01-follow-in-guide — done (3261188)
- What exists: guide v20 (1,299 tokens) with a `follow id 0s..2s path=road turn to=40%` row, paid for by wording trims; test asserts it. Two path briefs (throw, road) in evals/prompts-turns.jsonl. D-128.
- Eval: v20 74/80 clean (v19 70) → kept; v19b skipped (could not change the result). Turns: 8/8 path answers use follow, 7 clean. Spend $0.48, total $18.84. bench/EVAL.md, warning counts, README numbers, evals/NOTES.md updated.
- Next step will use: phase-148/02 gate (0.149.0). Left: none.

### phase-148/02-phase148-gate — done (d2185b5)
- What exists: report docs/reports/2026-12-19-phase-148.md, 0.149.0, phase-149 step files (projectile showcase; gate).
- Next step will use: `follow` (LANGUAGE `### follow`), `words` on cue, examples/delivery-route.reel as a model. Left: none.
