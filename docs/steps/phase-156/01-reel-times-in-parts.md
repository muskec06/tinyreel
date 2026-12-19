# phase-156/01 — Reel times in parts

Phase 155: Claude Haiku 5.5 wrote whole-reel times inside parts in 4 of 6 long answers (`count gval 13s..19s` in a part that starts at 13 s and lasts 14 s), and each is an error ("13s is after the end of part …" for a later line). 6 of 84 saved long answers do this.

## Do
- src/parse.js, parts: per part, if some time is past the part's length and every time in the part (spans, cue lists, `say` times; `+` times are relative and stay) lies inside [part start, part end] in the reel, subtract the part's start from all of them and add one note: `part "pressure": times read from the reel's start (13s..27s); write them from 0 in a part`. Mixed parts (some local, some global) keep the error, now with a hint: "times in a part start at 0; did you mean 6s?".
- Tests: a global part is read with a note and compiles like its local version (same SVG); a mixed part keeps the error with the hint.
- docs/LANGUAGE.md parts: one sentence. DECISIONS entry. Guide unchanged (it already says part times start at 0).
- `node tools/eval.mjs --write`, `node tools/warning-counts.mjs --write`; README long numbers and counts (`tools/readme-numbers.mjs --check`); evals/NOTES.md: how many saved answers now compile.

## Out of scope
Guide changes; live runs.
