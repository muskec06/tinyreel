# Compiler warnings on saved answers

1164 of 1181 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 3 | 0.3 % |
| voice-overlap | 84 | 7.2 % |
| voice-late | 8 | 0.7 % |
| second-color | 1 | 0.1 % |
| never-seen | 10 | 0.9 % |
| covers-text | 25 | 2.1 % |
| other | 1 | 0.1 % |
