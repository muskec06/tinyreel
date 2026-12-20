# phase-181/01 — Agents edit half-life

## Do
- Freeze examples/half-life.reel in evals/edit-bases/ and add two cases to evals/edits.jsonl with regex checks: one local (decayed atoms turn red instead of grey) and one that touches several lines (a fifth half-life: the chart gets a point 0.5 or the counter ends at "0 atoms"/"half an atom" is wrong physics; prefer "make each half-life 4 seconds instead of 3.5", which moves colours, words cues, voices and the draw span together).
- `node tools/edit-eval.mjs --self`, then the four models live (`--max-usd 0.3`), `--write`, edits page, README edit line and launch numbers from the tools, EDIT-NOTES.

## Out of scope
Language or guide changes.
