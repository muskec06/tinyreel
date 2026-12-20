# phase-186/01 — Agents edit gradient descent

## Do
- Freeze examples/gradient-descent.reel in evals/edit-bases/ and add two cases to evals/edits.jsonl with regex checks: one local (the loss readout ends at 0.4: the last `words` item) and one along the chain (two more small steps so the yellow ball stops at 50 %: eight `follow` lines, the last `to=50%`).
- `node tools/edit-eval.mjs --self`, then the four models live (`--max-usd 0.3`), `--write`, edits page, README edit line and launch numbers from the tools, EDIT-NOTES.

## Out of scope
Language or guide changes.
