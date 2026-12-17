# Phase-64 handoffs

### phase-64/01-loudness — done (1e5dc8f)
- What exists: tools/loudness.mjs (`loudness(model)`, `activeLevel`), bench/LOUDNESS.md, a test on a two-track model.
- Numbers: voices −22.4 … −16.4 dBFS across 18 scenes (6.0 dB spread); effects and music louder than the voice in 8 of 16 mixed scenes (up to 3.7 dB, ohms-law); only agent-edit is scaled, by 0.1 dB.
- Next step will use: where the compiler sets a track's vol (say/sfx/notes/drums), Piper's peak-normalised output; the fix is a level, not the normaliser. Left: none.
