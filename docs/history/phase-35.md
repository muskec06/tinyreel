# Phase-35 handoffs

### phase-35/01-repair-eval — done (eec2867)
- What exists: tools/repair-eval.mjs (answers in evals/repair/<set>/, apart from one-pass runs), bench/REPAIR.md: 11 sent back, 11 compile, 9 clean, $0.18; 6 empty Qwen answers not sent. Spend $13.58 (readme-numbers counts repairs).
- Next step will use: bench/REPAIR.md `**all**` row for a README and Show HN line.
- Run: `node tools/repair-eval.mjs --write`. Left: none.

### phase-35/02-repair-numbers — done (527e708)
- What exists: README (after the MODELS link) and docs/launch/show-hn.md give the repair result; readme-numbers checks both from bench/REPAIR.md. evals/NOTES.md "Repair (v13)" says what the two Gemini scenes still warn about.
- Next step will use: the phase-35 commits for the report. Left: none.

### phase-35/03-phase35-gate — done (cce3846)
- What exists: report docs/reports/2026-12-17-phase-35.md, 0.36.0, phase-36 step files (repair rate of covered texts today, then a warning that names a free place, kept only if it fixes more, gate).
- Next step will use: tools/repair-eval.mjs (`feedback()`, request code), `coverText()` in src/compile.js, tools/covers-causes.mjs. Left: none.
