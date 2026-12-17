# Phase-44 handoffs

### phase-44/01-prompt-usage — done (5568c13)
- What exists: tools/prompt-usage.mjs → bench/PROMPT-USAGE.md (184 v11+v13 answers; unused: image, say nosub; ≤ 3: sub, poly, drums). Draft ai/SYSTEM_PROMPT.trim.md: same text, tables as lists, 1,298 → 1,234 tokens.
- Decision: D-066, no feature cut (low use follows the briefs).
- Next step will use: tools/eval.mjs reads ai/SYSTEM_PROMPT.md: swap the trim in for v14 (or add a --prompt option), cap $0.60, keep if ≥ 72/80 clean. Left: none.
