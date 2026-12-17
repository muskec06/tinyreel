# Phase 19 handoffs

### phase-19/01-overlap-count — done (ca1b97f)
- What exists: tools/overlap-count.mjs (browser, `--min`, `--json`; boxes per line, typed text after typing), evals/OVERLAP-NOTES.md.
- Result: 140 pairs in 62/752 scenes, none in examples; 17 of 20 sampled pairs are mistakes (icons at a row's left on centred text, number badges on titles, crossfading labels).
- Decision: measured in the browser rather than estimated, so it is ground truth for a compiler estimate. Next step will use: the JSON (`--json`) to compare a compiler-side warning against it; src/compile.js `textLines`.
- Left: none.
