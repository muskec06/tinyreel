# Phase-36 handoffs

### phase-36/01-covers-baseline — done (0e2190a)
- What exists: tools/repair-eval.mjs `--covers N --label L` (answers in evals/repair/covers/); today's message fixes 12 of 12 covered-text answers in one round, content kept, $0.055. evals/NOTES.md "Covered text, repaired".
- Next step will use: that 12 of 12 is the ceiling, so a message that names a place cannot fix more on these.
- Run: `node tools/repair-eval.mjs --covers 12 --label today`. Left: none.
