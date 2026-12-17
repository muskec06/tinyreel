# Phase 15 handoffs

### phase-15/01-models-page — done (5cf9692)
- What exists: tools/models-page.mjs (`--write`, `--check` in check.sh and CI, `--stills` in Pages → media/models/*.jpg, 78 stills ≈ 0.9 MB), docs/MODELS.md (80 v7 answers, 78 compile, 72 clean), README link.
- Looked at 16 stills locally; they match the answers (flaws included). Left: none.

### phase-15/02-claims-check — done (22518c8)
- What exists: tools/readme-numbers.mjs (`patterns()`, `spend()`, `savedAnswers()`; `--check` in check.sh and CI) covering 18 README numbers; README fixed where stale.
- Not scripted, sourced in bench/AGENT.md and evals/NOTES.md: agent-run figures, the phase-3 prompt history, data-story 651 → 407 (git history). Rule: after an eval or compiler change, run it and fix README.
- Left: none.

### phase-15/03-phase15-gate — done (87d9862)
- What exists: report docs/reports/2026-12-17-phase-15.md, 0.16.0, phase-16 step files (edit eval, edit showcase, gate).
- Next step will use: examples/agent-edit.reel as a model case, tools/eval.mjs (OpenRouter, `--max-usd`), tools/readme-numbers.mjs.
- Decision: phase 16 measures the README edit claim (one hand-made example so far). Left: none.
