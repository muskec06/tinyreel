# Compiler warnings on saved answers

540 of 552 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 10 | 1.9 % |
| voice-overlap | 54 | 10.0 % |
| voice-late | 4 | 0.7 % |
| second-color | 6 | 1.1 % |
| other | 0 | 0.0 % |
