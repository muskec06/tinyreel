# Phase 19 handoffs

### phase-19/01-overlap-count — done (ca1b97f)
- What exists: tools/overlap-count.mjs (browser, `--min`, `--json`; boxes per line, typed text after typing), evals/OVERLAP-NOTES.md.
- Result: 140 pairs in 62/752 scenes, none in examples; 17 of 20 sampled pairs are mistakes (icons at a row's left on centred text, number badges on titles, crossfading labels).
- Decision: measured in the browser rather than estimated, so it is ground truth for a compiler estimate. Next step will use: the JSON (`--json`) to compare a compiler-side warning against it; src/compile.js `textLines`.
- Left: none.

### phase-19/02-overlap-warning — done (60c88cd)
- What exists: src/compile.js `coverText()` (D-053), test, warning kind covers-text in tools/warning-counts.mjs, README sentences checked by readme-numbers (long videos clean, covers-text count).
- Result: 106 of 110 warned pairs confirmed by the browser count, 76 % of browser pairs found; no example warns. Clean answers: v8 66/80, long 27/30.
- Compare script: compile each answer and match warnings to `overlap-count --json` pairs (kept in OVERLAP-NOTES.md as numbers only). Left: none.

### phase-19/03-phase19-gate — done (e2e4e77)
- What exists: report docs/reports/2026-12-17-phase-19.md, 0.20.0, phase-20 step files (agent fix runs, prompt hint if it pays, gate).
- Next step will use: tools/agent-eval.mjs `--plain` (as evals/agent-v4), bench/AGENT.md, tools/poster-stills.mjs.
- Left: none.
