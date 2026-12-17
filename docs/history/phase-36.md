# Phase-36 handoffs

### phase-36/01-covers-baseline — done (0e2190a)
- What exists: tools/repair-eval.mjs `--covers N --label L` (answers in evals/repair/covers/); today's message fixes 12 of 12 covered-text answers in one round, content kept, $0.055. evals/NOTES.md "Covered text, repaired".
- Next step will use: that 12 of 12 is the ceiling, so a message that names a place cannot fix more on these.
- Run: `node tools/repair-eval.mjs --covers 12 --label today`. Left: none.

### phase-36/02-covers-where — skipped (e1cd1a6)
- Why: 01 found today's message already fixes 12 of 12 covered-text answers in one round; a message that names a place cannot do better on them, and adds tokens to every warning.
- Decision: D-065. Next step will use: the phase-36 numbers for the report. Left: none.

### phase-36/03-phase36-gate — done (443c70c)
- What exists: report docs/reports/2026-12-17-phase-36.md, 0.37.0, phase-37 step files (the write-check-fix loop as one number; MODELS page on v13 with repairs shown; gate).
- Next step will use: `evalRows()` and the 'repair' entry in tools/readme-numbers.mjs, evals/repair/short/, tools/models-page.mjs. Left: none.
