# Phase-176 handoffs

### phase-176/01-keep-form — done (e7cb253)
- What exists: `edit-eval --dir`; evals/trials/phase-176 (two guide wordings, GPT edits + short set, Haiku control); spend counts trials ($21.19).
- Result: "Edits keep reel, parts, ids." fixed GPT's splitting (11 → 0, landed 24 → 27–28 of 30) but short scenes fell 72 → 61–66 clean; Haiku control on the old guide 20/20 → wording reverted (D-140).
- Open: OpenRouter credit ran out (402) during the control; live evals wait for the owner to add credit.
- Next step will use: the trial README's idea — put the keep-form rule in the edit request (MCP edit tool, edit eval message), not the system prompt.
- Run: `node tools/edit-eval.mjs --live --model … --dir evals/trials/<x>`

### phase-176/02-phase176-gate — done (c255465)
- What exists: report docs/reports/2026-12-19-phase-176.md, 0.177.0, phase-177 step files (the keep-form rule in the edit request; gate).
- Next step will use: tools/edit-eval.mjs userMessage, bin/tinyreel-mcp.js, `--dir evals/trials/phase-177`. Needs OpenRouter credit (402 at the end of 176). Left: none.
