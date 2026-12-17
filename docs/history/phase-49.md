# Phase-49 handoffs

### phase-49/01-mp4-loudness — done (a8aff29)
- What exists: tools/media.mjs `peakDb` (ffmpeg volumedetect) per MP4, in the log line and media/index.json; a scene with voice tracks below −30 dB sets exit 1. Tried: hello −1.8 dB, banner −8.6 dB, a voice-only scene built without an engine −91 dB → failed.
- Open: a silent voice under music or tones still peaks loud; the SVG checks (phase 47) cover that case.
- Next step will use: the phase-49 gate. Left: none.

### phase-49/02-phase49-gate — done (5fece32)
- What exists: report docs/reports/2026-12-17-phase-49.md, 0.50.0, phase-50 step files (README first screen names captions, screen readers, keyboard, --no-subs; gate).
- Next step will use: README "Overview" (line ~16-21), docs/launch/*.md feature lists, tools/readme-numbers.mjs. Left: none.
