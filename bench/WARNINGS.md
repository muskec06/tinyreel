# Compiler warnings on saved answers

771 of 787 saved answers compile (evals/responses, evals/responses-long and the last scene of each agent run, no voice engine). Answers with at least one warning of each kind, with today's compiler; notes (fixed for the model) are not counted. Regenerate: `node tools/warning-counts.mjs --write`; check.sh fails when this file is out of date.

| kind | answers | share of compiling answers |
| --- | ---: | ---: |
| off-frame | 0 | 0.0 % |
| empty-poster | 2 | 0.3 % |
| voice-overlap | 68 | 8.8 % |
| voice-late | 5 | 0.6 % |
| second-color | 0 | 0.0 % |
| never-seen | 4 | 0.5 % |
| covers-text | 52 | 6.7 % |
| other | 0 | 0.0 % |
