# phase-179/01 — Agents edit bubble sort

The bubble-sort scene is twelve step moves in time order: a good test of whether an edit keeps a chain of moves consistent.

## Do
- Freeze examples/bubble-sort.reel in evals/edit-bases/ and add two cases to evals/edits.jsonl: one local (sorted bars turn orange, not green: every `color` line ends in the new colour, no green left) and one that touches the chain (the swap counter and the click sound for a seventh element is too big; pick a change with a regex check, e.g. "start with 3,2,5,1,4" is too big too; prefer "make every swap take 0.8 s instead of 0.5 s").
- `node tools/edit-eval.mjs --self`, then the four models live (`--max-usd 0.3`), `--write`, edits page, README edit line and launch numbers from the tools, EDIT-NOTES.

## Out of scope
Language or guide changes.
