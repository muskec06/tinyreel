# phase-19/01 — Shapes on top of words, counted

## Goal
The v8 stills show icons laid over text (an ✕ on "Invalid password", a logo on "PYTHON") and nothing warns. Before a warning, count how often it happens and how often a text on a shape is meant (a label on a button is fine).

## Do
- tools/overlap-count.mjs: for each saved answer, the boxes of `text`, `code` and `icon` (estimated like the off-frame warning in src/compile.js, `textLines`) and when each is visible (`showing()` levels); list pairs where an icon or text box covers part of another text box while both are visible. Not a pair: text inside a shape it is drawn on (a rect or circle behind it).
- Look at stills of 20 found pairs (tools/poster-stills.mjs at the overlap time) and mark each meant / mistake by hand; evals/OVERLAP-NOTES.md with the counts.

## Out of scope
The warning (02), prompt changes.
