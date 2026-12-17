# Phase 18 handoffs

### phase-18/01-eval-v8 — done (efd817c)
- What exists: evals/responses/*@v8 (80 answers), bench/EVAL.md and bench/WARNINGS.md rewritten, evals/NOTES.md "v8".
- Result: 77/80 compile, 73 clean (v7 78/72); 427 tokens a scene. No regression from the trimmed prompt; no answer used `trend=` (no brief asks for one).
- Run: a full four-model run takes > 30 min (Qwen thinks long): start it in the background and rerun the same command for the rest. Next step will use: tools/models-page.mjs `TAG`, tools/readme-numbers.mjs `clean()`.
- Left: none.

### phase-18/02-newest-run — done (d2dd48f)
- What exists: tools/models-page.mjs `TAG = 'v8'`, docs/MODELS.md on v8 (77 stills, looked at a sample), README "71 (v6), 72 (v7) and 73 (v8)" checked by readme-numbers.
- Seen in stills: icons laid over text in a few answers (an ✕ on "Invalid password", a logo on "PYTHON"); no warning covers overlapping shapes and text.
- Left: none.

### phase-18/03-phase18-gate — done (d4fd634)
- What exists: report docs/reports/2026-12-17-phase-18.md, 0.19.0, phase-19 step files (overlap count, warning if right, gate).
- Next step will use: src/compile.js `textLines`, `showing()` and the off-frame warning; tools/poster-stills.mjs; evals/responses*/.
- Left: none.
