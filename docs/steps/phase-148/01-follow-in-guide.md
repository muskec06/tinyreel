# phase-148/01 — Follow in the guide

`follow` (D-125–D-127) is in LANGUAGE.md only; models read ai/SYSTEM_PROMPT.md (1,299 tokens).

## Do
- A motion row for `follow id 0s..2s path=road` (with `turn` and `to=40%` named), paid for by trimmed wording; no rule dropped; under 1,300 tokens (test asserts the row).
- Two briefs in evals/prompts-turns.jsonl that call for motion along a curve (for example a ball thrown in an arc, a car on a winding road).
- Live eval: v20 on the 80 short briefs and the turns set; v19 again (v19b) on the short briefs, so D-124's rule has the lower of v19's two runs. Cap `--max-usd 4` each, `--max-tokens 16000`. Keep v20 if it is at or above that; else revert and record.
- Count answers that use `follow`; clean or not. bench/EVAL.md, warning counts, README numbers, evals/NOTES.md, DECISIONS either way.

## Out of scope
Language changes.
