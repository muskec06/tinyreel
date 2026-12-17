# Phase 18 handoffs

### phase-18/01-eval-v8 — done (efd817c)
- What exists: evals/responses/*@v8 (80 answers), bench/EVAL.md and bench/WARNINGS.md rewritten, evals/NOTES.md "v8".
- Result: 77/80 compile, 73 clean (v7 78/72); 427 tokens a scene. No regression from the trimmed prompt; no answer used `trend=` (no brief asks for one).
- Run: a full four-model run takes > 30 min (Qwen thinks long): start it in the background and rerun the same command for the rest. Next step will use: tools/models-page.mjs `TAG`, tools/readme-numbers.mjs `clean()`.
- Left: none.
