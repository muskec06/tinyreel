# phase-161/01 — Words the compiler skips

Phase 160: `move moon 1.5s..5s 0,84` made no motion and no warning. A word on a line that nothing reads is a silent bug for the author.

## Do
- Find, per motion kind, how many positional arguments it reads (motionCss and the special cases: count, words, type, follow, draw, pulse, color, show/hide). Add a warning for extra positional words: `line N: move reads a span and from=/to=; "0,84" is not read: did you mean to=0,84?` (a did-you-mean where one is obvious: move x,y → to=, scale a single number is already read, spin degrees already read).
- Count first over saved answers (evals/responses*/): how many lines would warn, by kind; put the numbers in the handoff and in evals/NOTES.md. Gallery must not warn.
- Tests; `node tools/eval.mjs --write`, `node tools/warning-counts.mjs --write` (a kind `unread-word`); README counts (`tools/readme-numbers.mjs --check`); DECISIONS.

## Out of scope
Reading the extra words as anything (a warning only); guide changes.
