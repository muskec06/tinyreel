# phase-2/04 — LLM eval harness

## Goal
Measure how well models write tinyreel: valid scenes, warnings, tokens, by model and prompt.

## Do
- evals/prompts.jsonl (20 short briefs) and `tools/eval.mjs --model <id>`: send SYSTEM_PROMPT + brief, run
  `check`, build, count tokens, record errors and warnings; results to bench/EVAL.md.
- Offline mode with saved responses so CI can re-score without an API.
- **Stop and ask the owner first:** which APIs/models and what spend limit (cost and external service decision).

## Done when
- At least one model scored with the owner's approval; saved responses re-score in CI.

## Out of scope
Fine-tuning.
