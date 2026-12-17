# Phase-67 handoffs

### phase-67/01-first-screen-sound — done (34001e6)
- What exists: a sound paragraph in the README overview (band error 2.55 dB, short windows, levelled voices, listening page, docs/SOUND.md); one sentence each in show-hn, linkedin; reddit-webdev corrected (files 80–160 KB, not 30–75; a 94-line decoder, not 60).
- Checked: 4 new numbers in tools/readme-numbers.mjs (`voiceErr`, `sizeRange`, decoder lines). Left: none.

### phase-67/02-phase67-gate — done (6575c4c)
- What exists: report docs/reports/2026-12-17-phase-67.md, 0.68.0, phase-68 step files (a peak limiter for voices, adopted only if fidelity holds; gate).
- Next step will use: `voiceGain`/`VOICE_DB` in src/compile.js, tools/loudness.mjs, tools/voice-fidelity.mjs (needs Piper), tools/listen.mjs. Left: none.
