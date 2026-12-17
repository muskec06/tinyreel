# phase-18/01 — Eval v8

## Goal
Phase 17 changed the prompt (chart `trend=`; three table cells cut to stay under 1,300 tokens) and fixed dashed `draw`. Check on fresh answers that nothing got worse.

## Do
- `NODE_USE_ENV_PROXY=1 node tools/eval.mjs --live --model anthropic/claude-haiku-5.5,openai/gpt-6.2-sol,google/gemini-3.8-flash,qwen/qwen3.8-flash --tag v8 --max-usd 1 --max-tokens 16000`, then `--write`; tools/warning-counts.mjs, tools/svg-check.mjs.
- evals/NOTES.md "v8": clean answers vs v7 (72 of 80), tokens per scene, how many use `trend=` or `path`/`poly` (the cells that lost their words), and any answer the browser cannot open.

## Out of scope
Prompt changes (note ideas only), the page (02).
