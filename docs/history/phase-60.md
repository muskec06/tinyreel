# Phase-60 handoffs

### phase-60/01-fair-band-error — done (88052ad)
- What exists: `bandError` (tools/quality.mjs) skips frames more than 40 dB below the signal's loudest (and below −50 dB, as before); QUALITY, SFX-FIDELITY, SHORT-WINDOWS and VOICE-FIDELITY regenerated with a note; test (a wrong faint lead-in no longer counts; the same mistake when loud does).
- Changes: chime with short frames 3.97 → 1.16 dB, voices as built 2.59 → 2.55; SPEECH-SWEEP (a closed record, D-068) not regenerated. README numbers unchanged.
- Next step will use: tools/sfx-fidelity.mjs rows for tone and notes with `short: true`; `short: false` in src/compile.js. Left: none.

### phase-60/02-tonal-short — done (75df90a)
- What exists: tone and notes use short frames for attacks like every other kind (D-076); `short: false` gone from src/compile.js; spec bullet; sfx-fidelity rows and notes; test that a first note onset is a short frame; gallery rebuilt (4 scenes, deterministic).
- Numbers: notes and chord pre-echo −29.4 → −41.6 dB on average, band error +0.03 dB, bytes −0.8 %.
- Next step will use: the phase-60 gate. Left: none.

### phase-60/03-phase60-gate — done (f4d545d)
- What exists: report docs/reports/2026-12-17-phase-60.md, 0.61.0, phase-61 step files (FFT-based inverse MDCT in the embedded decoder; gate).
- Next step will use: `decodeModel` in src/codeaudio.js (synthesis loop, long and short frames), test/compile.test.js player-size and self-containment tests. Left: none.
