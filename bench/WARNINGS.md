# Compiler warnings on saved answers

1511 of 1537 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 3 | 0.2 % |
| voice-overlap | 106 | 7.0 % |
| voice-late | 13 | 0.9 % |
| second-color | 2 | 0.1 % |
| never-seen | 12 | 0.8 % |
| covers-text | 31 | 2.1 % |
| unknown-key | 5 | 0.3 % |
| other | 1 | 0.1 % |
