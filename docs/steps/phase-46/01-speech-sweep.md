# phase-46/01 — Bytes against quality for speech

Sound is most of a narrated SVG (hello: 47.5 of 61 KB). The speech preset is `kMax: 28, relDb: -32` (src/codeaudio.js PRESETS).

## Do
- A sweep over kMax and relDb on the voice tracks of the gallery scenes, scored with tools/quality.mjs; write bench/SPEECH-SWEEP.md (bytes, quality, per point).
- Set the quality mark before looking at sizes (e.g. no worse than today's `small` → `speech` gap allows); note it in the step handoff.

## Out of scope
Changing the preset (02); music and sfx.
