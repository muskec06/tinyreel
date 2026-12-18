# Phase-90 handoffs

### phase-90/01-edit-pairs — done (d3dd93b)
- What exists: tools/edit-eval.mjs `--edits` (pairsMessage, applyAnswer via `applyEdits`), 56 answers in evals/edits-pairs ($0.20), bench/EDIT.md "Pairs instead of the whole scene" section; readme-numbers counts evals/edits-pairs (spend $15.22).
- Result: tokens Haiku −54 %, Qwen −33 %, Gemini −24 %, all 14 landed; GPT 2 of 14 applied (follows "Output only .reel code").
- Decision: D-086, chat edits keep the whole scene; no docs change; SYSTEM_PROMPT unchanged.
- Next step will use: phase-90/02 gate. Left: none.

### phase-90/02-phase90-gate — done (b156323)
- What exists: report docs/reports/2026-12-18-phase-90.md, 0.91.0, phase-91 step files (agent-edit scene shows the edits call; gate).
- Next step will use: examples/agent-edit.reel, tools/render.mjs stills, the gallery build, tools/stills-check.mjs --update. Left: none.
