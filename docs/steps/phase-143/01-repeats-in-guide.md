# phase-143/01 — Repeats in the guide

`repeat=`, `swing=` and `steps=` (D-121–D-123) save many lines but models only see ai/SYSTEM_PROMPT.md, which is at 1,299 tokens.

## Do
- Trim the guide's wording (no rule dropped) to fit one short line naming `repeat=n` (again from the start), `swing=n` (there and back) and `steps=n every=1s` (adds up, move/spin); stay under 1,300 tokens (test).
- Live eval: tag v19, the four models as in v18, 80 short answers, `--max-usd 4 --max-tokens 16000`. Keep it if the score is at least 68/80 (D-119); otherwise revert the guide and record the score.
- Count answers that use the new keys and whether they compile clean.
- If kept: bench/EVAL.md (`node tools/eval.mjs --write`), warning counts, README eval numbers and spend. DECISIONS either way.

## Out of scope
New language features; long-scene evals.
