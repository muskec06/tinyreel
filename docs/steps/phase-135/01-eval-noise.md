# phase-135/01 — How noisy is the eval

Phase 134 kept the v16 guide because v18 (with `words` and stacked bars) had 72 of 80 clean short answers against 75. Every guide change so far was judged against one run; temperature is 0 but providers are not deterministic, and v13–v17 ranged 68–75 for small wording changes.

## Do
- Run the v16 guide (ai/SYSTEM_PROMPT.md as it is) again on the 80 short answers: tag v16b, same four models, `--max-tokens 16000`, `--max-usd` about 1.
- Compare v16 and v16b per model and in total: that spread is the noise. If v16b is at or under 72, v18 is within noise: put the v18 guide back (`git show 1904d5e^:ai/SYSTEM_PROMPT.md` has v16; v18's text is in the v18 answers' prompt hash and in the phase-134 diff) and note it; otherwise v16 stays.
- Write the rule for later guide changes from the spread (for example: a change is kept unless it is below the lower of the two v16 runs by more than the spread) in DECISIONS; evals/NOTES.md and bench/EVAL.md; record spend.

## Out of scope
New briefs; language changes.
