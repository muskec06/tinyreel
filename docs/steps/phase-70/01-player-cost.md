# phase-70/01 — Player cost per frame, measured

The player (src/runtime.js) calls `root.getAnimations({ subtree: true })` and sets `currentTime` on every animation on every frame. Long scenes have hundreds of animations; a phone is several times slower than this machine.

## Do
- tools/player-cost.mjs: for each gallery SVG, Chromium (playwright) with CPU throttling 4× (CDP Emulation.setCPUThrottlingRate), time the per-frame work: call the same steps the player's tick does (or wrap `tick` through a hook that does not change the shipped player) over 2 s, median and p95 ms, number of animations. bench/PLAYER-COST.md (`--write`).
- No change to the player in this step.

## Out of scope
The fix (step 02).
