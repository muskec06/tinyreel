# Phase-48 handoffs

### phase-48/01-one-voice — done (530377a)
- What exists: `mixedVoices(files)` in tools/svg-check.mjs (language from `<scene>.<lang>.svg`, else "main"; tracks do not all store `lang`); the gallery check fails on a language with two voices. Today 0; hello + the phase-31 countdown → main: Piper vs en-us. Test in eval.test.js.
- Next step will use: the phase-48 gate. Left: none.

### phase-48/02-phase48-gate — done (666773f)
- What exists: report docs/reports/2026-12-17-phase-48.md, 0.49.0, phase-49 step files (MP4 loudness check in the Pages media step; gate).
- Next step will use: tools/media.mjs (`run`, per-scene log line), ffmpeg volumedetect. Left: none.
