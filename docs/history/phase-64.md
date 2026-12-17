# Phase-64 handoffs

### phase-64/01-loudness — done (1e5dc8f)
- What exists: tools/loudness.mjs (`loudness(model)`, `activeLevel`), bench/LOUDNESS.md, a test on a two-track model.
- Numbers: voices −22.4 … −16.4 dBFS across 18 scenes (6.0 dB spread); effects and music louder than the voice in 8 of 16 mixed scenes (up to 3.7 dB, ohms-law); only agent-edit is scaled, by 0.1 dB.
- Next step will use: where the compiler sets a track's vol (say/sfx/notes/drums), Piper's peak-normalised output; the fix is a level, not the normaliser. Left: none.

### phase-64/02-loudness-fix — done (c3284d1)
- What exists: `vol=` applied once (track gain; PCM at full level; it was applied twice), `VOICE_DB` −19 per voice track (`voiceGain`, peak ≤ −1 dBFS), `UNDER_VOICE` 0.5 for sfx/tone/notes/drums in scenes with a voice (src/compile.js); `activeLevel` in src/codeaudio.js. D-077.
- Numbers (bench/LOUDNESS.md): voice spread 6.0 → 2.4 dB; effects under the voice in every mixed scene (were louder in 8 of 13; 01 said "of 16"); request-flow scaled 0.7 dB where a voice and a hit meet.
- Run: gallery rebuilt (vol attrs only on voices; sfx re-encoded at full level), deterministic; stills unchanged. Left: none.

### phase-64/03-phase64-gate — done (31ac993)
- What exists: report docs/reports/2026-12-17-phase-64.md, 0.65.0, phase-65 step files (docs/SOUND.md with checked numbers; gate).
- Next step will use: bench/VOICE-FIDELITY.md, SFX-FIDELITY.md, SHORT-WINDOWS.md, LOUDNESS.md, DECODE-SPEED.md; tools/readme-numbers.mjs (how a number is registered). Left: none.
