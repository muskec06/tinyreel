# phase-49/01 — The MP4s are not silent

The SVG checks (phase 47) cannot see what the MP4 on Pages sounds like.

## Do
- tools/media.mjs: after each MP4, `ffmpeg -af volumedetect -f null -` reads max_volume; a scene with voice tracks below −30 dB fails the step, naming it. Print the value in the per-scene line.
- Try it locally on two scenes (one narrated, one music-only such as jingle or banner).

## Out of scope
Loudness normalisation.
