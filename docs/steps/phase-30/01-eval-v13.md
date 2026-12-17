# phase-30/01 — Eval v13: the same prompt again

## Do
- `node tools/eval.mjs --live --model anthropic/claude-haiku-5.5,openai/gpt-6.2-sol,google/gemini-3.8-flash,qwen/qwen3.8-flash --tag v13 --max-usd 0.6 --max-tokens 16000`, then `node tools/eval.mjs --write`. The prompt stays at v11's text.
- evals/NOTES.md "v13": clean per model next to v11 recompiled today (72 of 80); the gap between two runs of one prompt is the noise any prompt change must beat. Spend into README via readme-numbers.

## Out of scope
Prompt and compiler changes (02).
