# phase-57/01 — Notes as close as hits

tone and notes lines are encoded with the scene preset (speech: 28 coefficients within 32 dB). bench/SFX-FIDELITY.md: triangle notes 5.4 dB band error (music preset 3.0), others 2.7–3.0; sfx and drums are now about 1.5.

## Do
- Add rows to tools/sfx-fidelity.mjs for candidate settings on tone and notes (music preset; 64 within 45 dB). Adopt one per-kind setting unless audio=small only if band error clearly falls (about 1 dB or more on average) for a sensible cost; gallery rebuilt, README numbers through tools, DECISIONS line, spec encoder bullet, a test. Else "Tried and rejected".

## Out of scope
Format changes; the voice settings.
