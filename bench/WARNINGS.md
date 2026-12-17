# Compiler warnings on saved answers

1007 of 1024 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 3 | 0.3 % |
| voice-overlap | 79 | 7.8 % |
| voice-late | 6 | 0.6 % |
| second-color | 1 | 0.1 % |
| never-seen | 7 | 0.7 % |
| covers-text | 68 | 6.8 % |
| other | 1 | 0.1 % |
