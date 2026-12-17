# phase-36/01 — How often one round fixes a covered text today

## Do
- tools/repair-eval.mjs `--covers N`: the N newest saved answers (evals/responses, four rerun models) whose only warnings are covered texts, sent back once with today's messages; saved under evals/repair/covers/<model>@<label>/. Count: covers warning gone, no new warning, still compiles.
- Run with N = 12, label `today`, cap $0.15; evals/NOTES.md "Covered text, repaired".

## Out of scope
Changing the warning (02).
