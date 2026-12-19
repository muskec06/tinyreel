# Compiler warnings on saved answers

1916 of 1952 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 4 | 0.2 % |
| voice-overlap | 124 | 6.5 % |
| voice-late | 18 | 0.9 % |
| motion-late | 5 | 0.3 % |
| second-color | 4 | 0.2 % |
| never-seen | 25 | 1.3 % |
| covers-text | 40 | 2.1 % |
| unknown-key | 5 | 0.3 % |
| other | 5 | 0.3 % |
