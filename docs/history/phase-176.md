# Phase-176 handoffs

### phase-176/01-keep-form — done (e7cb253)
- What exists: `edit-eval --dir`; evals/trials/phase-176 (two guide wordings, GPT edits + short set, Haiku control); spend counts trials ($21.19).
- Result: "Edits keep reel, parts, ids." fixed GPT's splitting (11 → 0, landed 24 → 27–28 of 30) but short scenes fell 72 → 61–66 clean; Haiku control on the old guide 20/20 → wording reverted (D-140).
- Open: OpenRouter credit ran out (402) during the control; live evals wait for the owner to add credit.
- Next step will use: the trial README's idea — put the keep-form rule in the edit request (MCP edit tool, edit eval message), not the system prompt.
- Run: `node tools/edit-eval.mjs --live --model … --dir evals/trials/<x>`
