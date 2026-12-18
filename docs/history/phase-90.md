# Phase-90 handoffs

### phase-90/01-edit-pairs — done (d3dd93b)
- What exists: tools/edit-eval.mjs `--edits` (pairsMessage, applyAnswer via `applyEdits`), 56 answers in evals/edits-pairs ($0.20), bench/EDIT.md "Pairs instead of the whole scene" section; readme-numbers counts evals/edits-pairs (spend $15.22).
- Result: tokens Haiku −54 %, Qwen −33 %, Gemini −24 %, all 14 landed; GPT 2 of 14 applied (follows "Output only .reel code").
- Decision: D-086, chat edits keep the whole scene; no docs change; SYSTEM_PROMPT unchanged.
- Next step will use: phase-90/02 gate. Left: none.
