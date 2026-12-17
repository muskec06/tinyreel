# Phase-44 handoffs

### phase-44/01-prompt-usage — done (5568c13)
- What exists: tools/prompt-usage.mjs → bench/PROMPT-USAGE.md (184 v11+v13 answers; unused: image, say nosub; ≤ 3: sub, poly, drums). Draft ai/SYSTEM_PROMPT.trim.md: same text, tables as lists, 1,298 → 1,234 tokens.
- Decision: D-066, no feature cut (low use follows the briefs).
- Next step will use: tools/eval.mjs reads ai/SYSTEM_PROMPT.md: swap the trim in for v14 (or add a --prompt option), cap $0.60, keep if ≥ 72/80 clean. Left: none.

### phase-44/02-eval-v14 — done (130c11d)
- What exists: answers in evals/responses/*@v14 ($0.41; spend $14.04). v14 = the trim (tables as lists, 1,234 tokens): 71/80 clean (Haiku 19, Gemini 16, GPT 18, Qwen 18) vs v13 74 → not kept; ai/SYSTEM_PROMPT.md unchanged (1,298).
- Decision: D-067. README eval line, NOTES "v14", bench/PROMPT-USAGE.md, Tried and rejected updated; README all-answer counts now over 1,251 answers.
- Next step will use: the phase-44 gate. Open: room for a new language line still has to come from cutting a feature. Left: none.

### phase-44/03-phase44-gate — done (29e8ca3)
- What exists: report docs/reports/2026-12-17-phase-44.md, 0.45.0, phase-45 step files (embed the player without comments and indentation; its size checked in README; gate).
- Next step will use: src/runtime.js `runtimeSource()`, test/player.test.js, `tinyreel stats` (player KB). Left: none.
