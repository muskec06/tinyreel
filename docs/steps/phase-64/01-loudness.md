# phase-64/01 — Loudness across scenes, measured

The decoder (`decodeModel`) scales the whole mix by 0.98 / peak when the peak passes 0.98. A single loud drum hit or effect then makes the voice of the whole scene quieter, and scenes may differ in voice level.

## Do
- tools/loudness.mjs: for every gallery SVG, decode each track on its own and the mix (without and with the normalisation): mix peak, scale applied (dB), voice level (RMS of the say tracks over frames above −50 dBFS), effects/music level, and the loudest moment (time, which track). Spread of voice level across scenes. bench/LOUDNESS.md (`--write`), a test on a tiny model.
- No change to the codec or compiler in this step.

## Out of scope
Changing gains (step 02 decides).
