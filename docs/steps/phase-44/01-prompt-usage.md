# phase-44/01 — What the prompt says that answers do not need

ai/SYSTEM_PROMPT.md is 1,298 of its 1,300 tokens: any new language line has no room.

## Do
- tools/prompt-usage.mjs: for each prompt line (or keyword it teaches), how many saved v11 + v13 answers use it and how many of those warn or fail on it. No spend.
- A draft trim (ai/SYSTEM_PROMPT.trim.md, not yet the prompt) that removes ≥ 60 tokens of unused or never-missed text; write the table to bench/PROMPT-USAGE.md.

## Out of scope
Live evals (02), language changes.
