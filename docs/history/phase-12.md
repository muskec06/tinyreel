# Phase 12 handoffs (older)

### phase-12/01-color-chain — done (4b8dd5f)
- What exists: `color` lines on one id+property chain into one keyframe animation (D-044); overlap warning "still changing"; prompt line shortened (1,299 tokens).
- Next step will use: bench/WARNINGS.md (second-color 6 → 0). Run: `node tools/warning-counts.mjs --show second-color`.
- Open: none. Left: none.

### phase-12/02-poster-pick — done (733a9d8)
- What exists: emptyPoster picks the poster when none is set (D-045), names a better time when poster= is set, and warns "nothing is visible at any time".
- Found: 45 of 485 answers write `hide x 0s … show x 1s` on one id; show/hide multiply (one opacity wrapper each), so x never shows. New step 02b makes them a state.
- Run: `node tools/warning-counts.mjs --show empty-poster` · Left: none.
