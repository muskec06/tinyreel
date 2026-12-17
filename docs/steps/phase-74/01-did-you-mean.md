# phase-74/01 — Did you mean

The most frequent failing line in the fuzz is a motion on an unknown id (531 of 2,550). A typo (`fade bxo`, `rcet`, `colour=`) is the most likely real cause, and the nearest known name is the fix an agent needs.

## Do
- A small edit-distance helper in src (no dependencies; shared by parse and compile). Nearest known name when the distance is at most 2 (or the word is a prefix of exactly one name).
- Use it in: unknown command, unknown `key=` (errors or lint warnings, whichever they are today), motion on an unknown id (before the `e.g.`), unknown icon, sfx and drum names, wave and ease values. Message form: `… "bxo"; did you mean "box"?`.
- tools/fuzz.mjs: a "typo" mutation (one letter of one word swapped for a neighbour, fixed seed); bench/FUZZ.md: how many typo errors name the original word.
- Tests: one per site; no suggestion when nothing is close.

## Out of scope
Applying the fix automatically; new syntax.
