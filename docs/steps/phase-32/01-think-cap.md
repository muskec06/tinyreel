# phase-32/01 — Cap the thinking, rerun Qwen

## Do
- tools/eval.mjs: `--think N` adds `reasoning: { max_tokens: N }` to the OpenRouter request (no flag: as today).
- `node tools/eval.mjs --live --model qwen/qwen3.8-flash --tag v13b --think 6000 --max-usd 0.15 --max-tokens 16000`, then `node tools/eval.mjs --write`.
- evals/NOTES.md "v13b": empty answers, valid and clean against Qwen v13 (18, 18).

## Out of scope
Other models; prompt and compiler changes.
