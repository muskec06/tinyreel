# phase-29/02 — Fix the largest covered-text group, only if 01 says it is right

## Do
- Only if one fix is right in most of 01's largest group and the stills agree: the compiler applies it with a note (as D-062); warnings drop by that many. Test, LANGUAGE.md, warning-counts and README numbers, DECISIONS line.
- Otherwise make that group's warning say the fix in words, or mark the step "skipped" with the counts.

## Out of scope
Prompt changes and live evals.
