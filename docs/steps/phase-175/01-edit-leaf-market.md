# phase-175/01 — Agents edit photosynthesis and supply-demand

## Do
- Two cases in evals/edits.jsonl with bases frozen in evals/edit-bases/ (copies of examples/photosynthesis.reel and examples/supply-demand.reel), checks that fail on the unedited base (`node tools/edit-eval.mjs --self`). Supply-demand: "Make demand fall instead, so the price drops to four dollars." (the demand line moves left, a $4 label, the voice says four). Photosynthesis: "Add a third carbon dioxide molecule." (three CO2 labels, the new dot moves into the leaf and fades with the others).
- Live with the four models (`--live --max-usd 1`), `--write`, README edit numbers (`tools/readme-numbers.mjs --check`), docs/EDITS.md regenerated; misses to evals/EDIT-NOTES.md.

## Out of scope
Language changes; changing examples/ themselves.
