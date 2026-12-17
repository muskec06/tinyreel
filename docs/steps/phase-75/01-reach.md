# phase-75/01 — What models reach for

Phase 74 found answers with `spin=`, `delay=`, `suffix=`, `x=`, `y=`: words models expect that tinyreel does not have. A count over every saved answer shows which ones are common enough to add, and which only need a better message.

## Do
- tools/reach.mjs: every saved model answer under evals/ (all runs; the reel block via `extractReel`). Per answer: parse with lint; collect unknown commands (the first word of a failing line), unknown `key=` names, values that are not one of their words, and the error kind (`errorKind` from tools/fuzz.mjs). Count per model and overall, one example line each. bench/REACH.md (`--write`).
- DECISIONS D-080: for each item seen in answers of two or more models, one of: add (name the later step), a better message (do it here if it is one line), or nothing, with the reason.
- A test for anything changed.

## Out of scope
Adding commands or keys (a later step if D-080 says so); new eval runs.
