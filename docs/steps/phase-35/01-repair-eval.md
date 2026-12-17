# phase-35/01 — One round of repair

## Do
- tools/repair-eval.mjs: for every saved v13 answer (evals/responses and evals/responses-long, four models) that does not compile or has warnings, send the same model the system prompt, the brief, its own answer and the compiler's messages (error, or warnings as `tinyreel check` prints them), once; save to `<model>@v13-fix/` with usage. Empty answers (no reel line) are skipped and counted apart.
- `--write` prints and saves bench/REPAIR.md: answers tried, now valid, now clean, cost. Cap $0.40.

## Out of scope
More than one round; prompt changes.
