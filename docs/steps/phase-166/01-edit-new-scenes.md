# phase-166/01 — Agents edit refraction and lever

Shows that a one-sentence change to a finished scene is a small edit for an agent.

## Do
- Two cases in evals/edits.jsonl with bases frozen in evals/edit-bases/ (copies of examples/refraction.reel and examples/lever.reel): pick requests a viewer would really make, with `must` checks that fail on the unedited base (`node tools/edit-eval.mjs --self`). Refraction: glass instead of water (n = 1.5, the ray in it about 28°, the photon slower); lever: a change to the balance (for example the light weight at 3 m, the beam tipping the other way).
- Live with the four models (`--live --max-usd 1`), `--write`, README edit numbers (`tools/readme-numbers.mjs --check`), docs/EDITS.md regenerated; misses to evals/EDIT-NOTES.md.

## Out of scope
Language changes; changing examples/ themselves.
