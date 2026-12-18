# phase-134/01 — Room in the guide

Stacked bars (phase 131) and `words` (phase 133) are in LANGUAGE.md only: the guide (ai/SYSTEM_PROMPT.md) is at 1,298 of its 1,300 tokens. A model given only the guide cannot use them.

## Do
- Add both to the guide in as few tokens as possible (for example the chart row gains `3/1` "stacked", a row for `words id 0s..4s "a,b,c"`), and trim elsewhere so it stays under 1,300 (`node bin/tinyreel.js tokens ai/SYSTEM_PROMPT.md` or the test that checks it).
- Two new briefs in evals/ (a label that changes through stages; a stacked bar chart), runnable with `--set`.
- Live run with the four models (tag v18, `--max-usd` about 2): the 80 short answers and the new briefs. Keep the new guide only if the short set has 75 or more clean (v16: 75); otherwise restore v16 and note the result in evals/NOTES.md and bench/EVAL.md either way.
- Record spend (readme-numbers reads all response folders).

## Out of scope
Language changes; other briefs.
