# phase-25/01 — Eval v10 with the counting prompt

## Do
- `node tools/eval.mjs --live --model … --tag v10 --max-usd 0.6 --max-tokens 16000` for the four models of v9 (anthropic/claude-haiku-5.5, openai/gpt-6.2-sol, google/gemini-3.8-flash, qwen/qwen3.8-flash), then `node tools/eval.mjs --write` (never `--set long --write`).
- Count: clean answers (v9: 71 of 80), answers using `count`, faked counters left (`node tools/counter-count.mjs`), and anything that got worse where the cut phrases were (`2` = `2s`, "degrees", the intro sentence). Notes in evals/NOTES.md "v10"; README v6–v9 sentence gains v10 via tools/readme-numbers.mjs; docs/MODELS.md on v10 (`TAG` in tools/models-page.mjs).

## Out of scope
Prompt changes (a later step if v10 shows a loss).
