# Compiler warnings on saved answers

616 of 629 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 2 | 0.3 % |
| voice-overlap | 58 | 9.4 % |
| voice-late | 4 | 0.6 % |
| second-color | 0 | 0.0 % |
| never-seen | 4 | 0.6 % |
| other | 0 | 0.0 % |
