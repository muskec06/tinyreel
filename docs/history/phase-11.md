# Phase 11 handoffs (older)

### phase-11/01-voice-past-end — done (8a2cc85)
- What exists: `compile()` wraps `compileOnce()`; a late voice (≤ LATE_VOICE = 1.5 s) rewrites the reel/last part length and compiles again with voiceCache reuse; note on the voice line; tests in voice/compile tests (D-042)
- Measured: overshoots 15 ≤ 0.25 s, 41 ≤ 1 s, 45 ≤ 1.5 s of 49; short clean 395 → 409
- Gallery: app-tap's Piper voice ended 0.08 s late → example now 7.4 s, rebuilt; stills refs updated · Next: phase-11/02 overlaps
