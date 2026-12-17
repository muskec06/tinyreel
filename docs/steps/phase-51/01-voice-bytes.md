# phase-51/01 — Where voice bytes go

A preset saves at most 9 % within the quality mark (bench/SPEECH-SWEEP.md). Before any codec change, know what the text of a speech track is made of.

## Do
- tools/voice-bytes.mjs: over the gallery's voice tracks, bytes by field of the track text (see spec/CODEAUDIO.md: coefficient indices, values, group gains, separators) and kept coefficients by 500 Hz band; write bench/VOICE-BYTES.md. No encoder change.

## Out of scope
Changing the format.
