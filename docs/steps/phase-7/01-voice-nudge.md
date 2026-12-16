# phase-7/01 — Small voice overlaps fixed by the compiler

## Goal
The last warnings models leave are voice lines that start 0.1–0.5 s too early. Fix those without a rebuild turn.

## Do
- A `say` that starts less than 0.5 s before the previous voice ends moves to just after it (its subtitle too); report it as a note, not a warning. Larger overlaps stay warnings.
- Old files without overlaps byte-identical; test; re-score evals (no new spend).

## Out of scope
Moving motions along with the voice.
