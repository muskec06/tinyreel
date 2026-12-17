# phase-47/01 — A check for silent voices

The gallery countdown shipped four voice tracks with `frames="0"` for 15 phases; nothing failed.

## Do
- tools/svg-check.mjs: every gallery SVG (not previews): a `kind="voice"` track with frames 0 is a failure naming the scene and line text. A test with a built SVG that has an empty voice.

## Out of scope
The build (02).
