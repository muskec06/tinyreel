# phase-54/01 — What 16 kHz sampling loses

Voices are resampled to 16 kHz (SR in src/codeaudio.js); Piper's LJSpeech voice is 22,050 Hz.

## Do
- Measure on fresh Piper voices at their own rate: the share of energy above 8 kHz, and the band error of today's 16 kHz track against the full-band original (bench/VOICE-FIDELITY.md section).
- Check, with a test and without changing code, whether `decodeModel`, the embedded player and tools/render.mjs follow an `audio-code sr` other than 16000.

## Out of scope
Changing SR.
