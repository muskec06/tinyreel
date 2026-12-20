# phase-188/01 — Agents edit binary count

## Do
- Freeze examples/binary-count.reel in evals/edit-bases/ and add two cases to evals/edits.jsonl with regex checks: one local (lit bits green instead of yellow: the lamp stroke and fill, no #ffd166 left on g lamps) and one along the chain (stop at 12 instead of 15: the decimal `words` list ends at 12, no show/hide or click after the twelfth count, the last voice says twelve).
- `node tools/edit-eval.mjs --self`, then the four models live (`--max-usd 0.3`), `--write`, edits page, README edit line and launch numbers from the tools, EDIT-NOTES.

## Out of scope
Language or guide changes.
