# Compiler warnings on saved answers

1823 of 1854 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 4 | 0.2 % |
| voice-overlap | 123 | 6.7 % |
| voice-late | 14 | 0.8 % |
| second-color | 4 | 0.2 % |
| never-seen | 21 | 1.2 % |
| covers-text | 36 | 2.0 % |
| unknown-key | 5 | 0.3 % |
| other | 1 | 0.1 % |
