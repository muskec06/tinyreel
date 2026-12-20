# phase-184/01 — Agents edit neural-net

## Do
- Freeze examples/neural-net.reel in evals/edit-bases/ and add two cases to evals/edits.jsonl with regex checks: one local (the network picks dog: dog's fill and percent win, cat loses, the voice says dog) and one structural (a fifth hidden unit: a new circle, its fill, and lines from all three inputs and to both outputs).
- `node tools/edit-eval.mjs --self`, then the four models live (`--max-usd 0.3`), `--write`, edits page, README edit line and launch numbers from the tools, EDIT-NOTES.

## Out of scope
Language or guide changes.
