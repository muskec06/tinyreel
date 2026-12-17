# phase-71/01 — Broken scenes, measured

Models make mistakes; the compiler's messages are how they fix them (bench/REPAIR.md). A message that names no line (a JavaScript TypeError from deep in the compiler) gives a model nothing to act on.

## Do
- tools/fuzz.mjs: from each hand-written examples/*.reel, a fixed-seed list of mutations per line kind (drop a token, swap two, a number made a word or negative, a reversed time range, a removed quote, an unknown id, an empty value `fill=`), compiled with `lint: true` (no audio encoding). Count per outcome: ok, ok with warnings, error naming a line, crash (any other error), and keep each crash's source line and message. bench/FUZZ.md (`--write`), first 20 crashes listed.
- No compiler change in this step.

## Out of scope
Fixes (step 02).
