# phase-155/01 — Long scenes on v20

The README's long-scene numbers (13 and 18 of 24 clean) come from the v13 guide. Since then the guide gained repeats, swings, steps and `follow` (v19, v20), and the compiler warns about motion past the end (D-130).

## Do
- Read tools/eval.mjs (`--set long`, tags) and the last long run's notes in evals/NOTES.md.
- Live: `node tools/eval.mjs --live --set long --model <the four> --tag v20 --max-usd 4 --max-tokens 16000`; then `--write` and `node tools/warning-counts.mjs --write`.
- README "Do models get it right?": the long numbers and the spend, from bench/EVAL.md (`tools/readme-numbers.mjs --check`). evals/NOTES.md: what fails or warns in long scenes now, by kind; whether any answer uses repeat/swing/steps/follow.

## Out of scope
Guide or language changes (note what the misses suggest).
