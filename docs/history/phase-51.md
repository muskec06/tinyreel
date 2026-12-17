# Phase-51 handoffs

### phase-51/01-voice-bytes — done (50eb9b8)
- What exists: tools/voice-bytes.mjs → bench/VOICE-BYTES.md (19 SVGs, 733 KB voice text): cosine markup 24.6 %, values 21.5 %, run starts 17.5 %, bands 16.6 %, commas 11.0 %; 58 % of kept coefficients below 1 kHz. Test: every byte lands in one part.
- For the gate: no part reaches the 30 % bar set in the plan; the largest (markup: `at` per frame is implied by its group, long tag names) has an obvious cheaper form, worth about a fifth of voice bytes: an owner-level format question, not planned.
- Next step will use: the phase-51 gate. Left: none.

### phase-51/02-phase51-gate — done (836073c)
- What exists: report docs/reports/2026-12-17-phase-51.md, 0.52.0, phase-52 step files (measure a compact frame form with a tools-only writer/reader; a proposal for the owner; gate).
- Next step will use: tools/voice-bytes.mjs, src/codeaudio.js `xmlToModel`/`trackToXml`, spec/CODEAUDIO.md "Elements". Left: none.
