# Phase-49 handoffs

### phase-49/01-mp4-loudness — done (a8aff29)
- What exists: tools/media.mjs `peakDb` (ffmpeg volumedetect) per MP4, in the log line and media/index.json; a scene with voice tracks below −30 dB sets exit 1. Tried: hello −1.8 dB, banner −8.6 dB, a voice-only scene built without an engine −91 dB → failed.
- Open: a silent voice under music or tones still peaks loud; the SVG checks (phase 47) cover that case.
- Next step will use: the phase-49 gate. Left: none.
