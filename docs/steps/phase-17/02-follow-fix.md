# phase-17/02 — Fix the main cause, if there is one

## Do
- Only if one cause covers at least half of the low-scored edits from 01: the smallest fix for it (a prompt line, a compiler warning, or a language form such as placing a shape relative to another one), with a test, ai/SYSTEM_PROMPT.md under 1,300 tokens, docs/LANGUAGE.md. Re-run the edit eval for the affected cases (cap $0.5) and the judge on them.
- Otherwise: write down the causes and skip (state "skipped" with the reason); a DECISIONS line either way.

## Out of scope
New edit cases, agent loops.
