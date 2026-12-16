# phase-2/04b — live model eval

## Goal
Score real models with tools/eval.mjs and publish bench/EVAL.md.

## Do
- **Stop and ask the owner first:** which APIs/models and what spend limit (cost and external service decision).
- Add a small client in tools/eval.mjs (`--model <id> --live`): send ai/SYSTEM_PROMPT.md + each brief,
  save the raw answer to evals/responses/<model>/<id>.txt, stop at the spend limit.
- Zero-cost fallback: the owner pastes `node tools/eval.mjs --brief <id>` into any chat model and saves the answers.
- `node tools/eval.mjs --write` → bench/EVAL.md; one README line with the numbers.

## Done when
- At least one model scored with the owner's approval; saved answers re-score in `npm test`.

## Out of scope
Fine-tuning; prompt changes (note ideas in STATUS for a later step).
