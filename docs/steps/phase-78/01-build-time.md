# phase-78/01 — Build time

The playground rebuilds 450 ms after each keystroke and agents rebuild after each edit. Nobody has measured how long a build takes, or where the time goes.

## Do
- tools/build-time.mjs: for each gallery scene (examples/*.reel the gallery builds), time `compile` with the voices it already has (the cache the gallery build uses; no voice engine run), median of 5 after one warm-up, and a lint check (`lint: true`). Node, one process.
- Stages: an optional `opts.timing` object that `compile` fills with milliseconds per stage (parse, layout and motion, sound synthesis, encoding, SVG and player). It must not change any output: a test compares the SVG with and without it.
- bench/BUILD-TIME.md (`--write`): per scene total and per stage, and the share of the largest stage over all scenes.

## Out of scope
Changing speed (next step); the browser (Node numbers only, note it).
