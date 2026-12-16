# phase-2/04a — eval harness (offline)

## Goal
Measure how well models write tinyreel: valid scenes, warnings, tokens, by model and prompt.

## Do
- evals/prompts.jsonl (20 short briefs) and `tools/eval.mjs --model <id>`: send SYSTEM_PROMPT + brief, run
  `check`, build, count tokens, record errors and warnings; results to bench/EVAL.md.
- Offline mode with saved responses so CI can re-score without an API.
- Split: live API calls moved to 04b (needs the owner's choice of API, models and spend limit).

## Done when
- Scorer tested; saved responses re-score in `npm test` (CI).

## Out of scope
Fine-tuning.
