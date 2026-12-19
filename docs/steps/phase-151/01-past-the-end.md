# phase-151/01 — Past the end

In the phase-150 edit eval, one model made the van wait longer but left `reel … 19.5s`; the last voice now runs past the end and the compiler said nothing. `move a 1s..3s` in a 2 s reel is also silent.

## Do
- In src/compile.js: a warning when a motion, voice (its estimated or real length), sound or subtitle ends after a fixed reel length (not `auto`): line number, what ends when, the reel length, and the fix ("make the reel 20.5s or write `reel … auto`"). A small tolerance (0.05 s) so rounding does not warn. Test.
- Gallery: no new warnings (examples check). Saved answers: count with tools/warning-counts.mjs --write; note the count in evals/NOTES.md.
- evals/edits.jsonl van-wait: the length check accepts `auto` (with a part of 20.5 s); `node tools/edit-eval.mjs --self` and `--write`; README edit numbers.
- docs/LANGUAGE.md: one line on the warning. DECISIONS entry.

## Out of scope
Changing reel lengths automatically; guide changes.
