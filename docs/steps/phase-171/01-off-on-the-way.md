# phase-171/01 — Off the frame on the way

Phase 170 found answers whose shapes left the frame in the middle of their moves and still counted as clean: the off-frame check (offFrame in src/compile.js) looks only where shapes rest after all their moves.

## Do
- For each shape with moves (its own and its parents' through `in=`), take its offset at each move's start and end (moves add up, D-138 applied) and find a moment where it is wholly outside the frame while it shows, between moments where it is inside.
- Count it on saved answers and the gallery (a warning-counts kind), look at a few as stills. A slide in from beyond the edge or out past it (starts or ends outside) is meant: no warning.
- If the count is worth it: a warning naming the line, the time and the place ("leaves the frame at 3s (760,40) and comes back"); tests; LANGUAGE.md if it says what is warned; rescore (`tools/eval.mjs --write`, `tools/warning-counts.mjs --write`); README counts (`tools/readme-numbers.mjs --check`); DECISIONS.

## Out of scope
follow paths, spin and scale.
