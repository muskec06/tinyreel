# Phase-133 handoffs

### phase-133/01-words-take-turns — done (ab15361)
- What exists: `words id 8s..24s "a,b,c"` (D-117): one text shows each word in turn, a 0.2 s roll at each turn, the last at the span end; shares count's clipped stack (one count or words per text); compile test; LANGUAGE.md `### words` with still.
- moon-phases rewritten: 9 label texts and 16 fades → 1 text and 1 line; 1,347 → 1,129 tokens (bench 1,318 → 1,100); stills 26 match.
- Not in the guide (1,298 tokens): models see it in LANGUAGE.md only. Bench total 12,461 vs 74,077 (5.9×).
- Next step will use: phase-133/02 gate (0.134.0).

### phase-133/02-phase133-gate — done (5639e8e)
- What exists: report docs/reports/2026-12-18-phase-133.md, 0.134.0, phase-134 step files (fit words and stacked bars into the guide, measured live; gate).
- Next step will use: ai/SYSTEM_PROMPT.md, tools/eval.mjs --live (tag v18), evals/prompts-*.jsonl, evals/NOTES.md, bench/EVAL.md. Left: none.
