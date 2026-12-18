# phase-124/01 — Today's guide, measured live

Phase 123 added a `row` line to ai/SYSTEM_PROMPT.md and shortened seven phrases to stay under 1,300 tokens (D-110), unmeasured. The last full runs: v13 74 of 80 clean, v14 71 (D-067).

## Do
- If no brief in evals/prompts.jsonl asks for boxes in a row (an array, a queue), add one short brief (the briefs grow to 21; compare on the first 20).
- `node tools/eval.mjs --live --model <the four models of v13> --tag v15` with the settings of v13/v14 (max tokens, thinking), `--max-usd 2`; the recorded spend must stay readable (readme-numbers).
- Re-score v13 and v14 with today's checks; report clean of 80, mean .reel tokens per model, and whether the array brief used `row`.
- Clean below 72 of 80: find the answers that broke, map them to a trimmed phrase, restore it (trim something else) and run once more; else keep the guide. DECISIONS either way; bench/EVAL.md and README numbers.

## Out of scope
New language features; other models.
