# phase-3/04 — Music upgrades

## Goal
Background music that sounds like music: chords, a drum pattern, simple levels.

## Do
- `notes` gains chords (`C4+E4+G4`) if not already; new `drums 0s..4s "k.s.k.s." bpm=120`; per-sound `gain=`.
- Measure with tools/quality.mjs (`audio=music`); bytes per second in the handoff.
- SYSTEM_PROMPT + test + spec if the format changes (it should not).

## Done when
- jingle.reel uses drums; tests; check.sh green.

## Out of scope
Sampled instruments, a full mixer UI.
