# phase-65/01 — The sound, on one page

Phases 53–64 changed the sound a lot, and the results sit in six bench files. A reader (and the owner) needs one page.

## Do
- docs/SOUND.md, at most about 120 lines: the path of a sound line (synth or voice engine at 22,050 Hz → MDCT with short windows for attacks → selected coefficients and noise levels as `<audio-code>` text → the player's decoder and mix, levelled); then quality and cost, each number from its bench file: voices (bench/VOICE-FIDELITY.md), effects and music (bench/SFX-FIDELITY.md), attacks (bench/SHORT-WINDOWS.md), loudness (bench/LOUDNESS.md), speed (bench/DECODE-SPEED.md); what is not a goal; the listening page.
- Register its numbers in tools/readme-numbers.mjs so `--check` fails when a bench moves. Link from README Sound.

## Out of scope
Changes to the sound itself.
