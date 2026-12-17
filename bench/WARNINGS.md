# Compiler warnings on saved answers

1086 of 1103 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 3 | 0.3 % |
| voice-overlap | 81 | 7.5 % |
| voice-late | 7 | 0.6 % |
| second-color | 1 | 0.1 % |
| never-seen | 10 | 0.9 % |
| covers-text | 42 | 3.9 % |
| other | 1 | 0.1 % |
