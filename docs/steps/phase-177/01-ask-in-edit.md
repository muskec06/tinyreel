# phase-177/01 — Keep the form, asked in the edit

Phase 176 (D-140): "Edits keep reel, parts, ids." in the system prompt stopped GPT-6.2 Sol from splitting part-less scenes into parts (11 to 0 of 29) but cost the short set 6 to 11 clean answers of 80. The rule belongs where only edits see it.

## Do
- tools/edit-eval.mjs `userMessage` (and `pairsMessage`) end with one sentence: change only what is asked; keep the reel line, parts and ids. The same sentence in the `tinyreel_build` description in bin/tinyreel-mcp.js where it speaks of changing a built scene. A test that both carry it.
- Rerun GPT-6.2 Sol on every edit case with `--dir evals/trials/phase-177` (cap `--max-usd 0.5`). This needs OpenRouter credit: if a call returns 402, stop and ask the owner.
- Keep the sentence if GPT lands at least 26 of 30 with no part splits; then rerun the four models into evals/edits (the saved answers move to evals/trials/phase-177/before), README edit numbers from the tools, DECISIONS. Otherwise revert and note why.

## Out of scope
ai/SYSTEM_PROMPT.md.
