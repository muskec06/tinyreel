# phase-125/01 — Rows whose boxes move

In v16 (phase 124) all four models used `row` for a fixed row of numbers, but none for bubble sort or a queue, where boxes swap or leave: they wrote each box as a `rect` and a `text`. The guide's row line does not say that `row-3` can move on its own.

## Do
- Reword the guide's row line so it shows a box moving on its own (for example `move r-3 1s..2s to=40,0`), within 1,300 tokens (trim something not about timing: phase 124 found timing phrases matter).
- Run the three row briefs (`--set row --tag v17`) and the 20 short briefs (`--tag v17`) with the four models of v16, temperature 0, 16,000 tokens, `--max-usd 1.5` in all.
- Keep the wording if more bubble-sort and queue answers use `row` than in v16 (0 of 7) and short clean stays at 72 of 80 or more; else go back to v16's guide. DECISIONS, evals/NOTES.md, bench/EVAL.md, README numbers.

## Out of scope
New language features.
