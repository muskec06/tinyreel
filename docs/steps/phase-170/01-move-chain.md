# phase-170/01 — Moves that add up

`move` lines on one id combine (LANGUAGE.md: "other motions combine"), and a move holds its `from=` before its span. A chain written as places, `move d 1s..2s to=100,0` then `move d 2s..3s from=100,0 to=100,80`, puts d at 200,0 when the second starts. A scratch count in phase 169 found this shape (a move whose `from=` equals the last move's `to=`, not 0,0) in 106 of 1,878 saved answers, for example shakes (`from=-10,0 to=10,0` steps) and loops around a circuit.

## Do
- Count it properly (a warning-counts kind or a one-off script) and look at a few answers as stills to see the damage.
- Decide between (a) a warning on the later move, naming where it really starts and the step it probably meant, and (b) chaining moves on one id that do not overlap in time, each from where the last left the shape (like `fade`). Measure both: answers changed, gallery scenes changed (examples that already write steps, such as dns, must keep their look or be rewritten), tests. Write the choice in DECISIONS.
- Tests; LANGUAGE.md (move); ai/SYSTEM_PROMPT.md only if needed and it stays under 1,300 tokens; rescore (`tools/eval.mjs --write`, `tools/warning-counts.mjs --write`, edit eval); README counts (`tools/readme-numbers.mjs --check`).

## Out of scope
follow, spin and scale chains.
