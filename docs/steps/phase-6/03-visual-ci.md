# phase-6/03 — Visual checks in CI

## Goal
A change that breaks how scenes look fails CI, not the owner's eyes.

## Do
- tools/stills-check.mjs: render 2 stills per gallery scene, compare to small reference hashes or a downscaled diff with tolerance; references in bench/stills.json (no PNGs in git).
- CI job uses the runner's Chrome; prints which scene and time moved.

## Out of scope
Pixel-perfect cross-platform font matching.
