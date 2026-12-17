# phase-24/01 — How often do answers fake a counting number?

## Do
- A script in tools/ that finds, in every saved answer (evals/responses, evals/agent*), groups of two or more text shapes at the same place whose content is a number (with %, $ or a unit) and that take turns through show/hide/fade. Count answers, groups, and the tokens those lines take (tools/ token count as in bench).
- Also count overlaps: two numbers of one group showing at once (the fault seen in phase 23).
- Write the counts to evals/COUNTER-NOTES.md. No spend.

## Out of scope
Language changes (02).
