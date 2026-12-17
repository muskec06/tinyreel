# Phase-46 handoffs

### phase-46/01-speech-sweep — done (ef1dd3d)
- What exists: tools/speech-sweep.mjs → bench/SPEECH-SWEEP.md: voice lines of hello, countdown, passwords, greeting spoken fresh by Piper, 15 kMax/relDb points. Mark (set first): ≤ 0.2 dB over today's 6.25 dB. Within it the best saves 9 % (kMax 24, relDb -28); ≥ 15 % costs 0.4 dB+.
- Found on the way: gallery countdown had four silent voices (frames=0, built without an engine in phase 31); rebuilt with Piper. Decoded gallery voices are no fair source (error flat in kMax).
- Run: TINYREEL_PIPER_MODEL=<scratch>/piper/en_US-ljspeech-medium.onnx (pip piper-tts; model from rhasspy/piper-voices). Next step will use: the table; 02 should record "not changed". Left: none.

### phase-46/02-speech-preset — done (1cd2a43)
- What exists: no encoder change: PRESETS.speech stays (D-068, "Tried and rejected"); bench/SPEECH-SWEEP.md is the record.
- Next step will use: the phase-46 gate. Open: smaller voices would need a codec change (e.g. band-limited coefficients), not a preset. Left: none.

### phase-46/03-phase46-gate — done (3283794)
- What exists: report docs/reports/2026-12-17-phase-46.md, 0.47.0, phase-47 step files (svg-check fails on silent gallery voices; the gallery build refuses to write them; gate).
- Next step will use: tools/svg-check.mjs (gallery loop, a11yMissing as the pattern), `<track kind="voice" … frames="N">`. Left: none.
