# Phase-47 handoffs

### phase-47/01-silent-check — done (090685b)
- What exists: `silentVoices(svg)` in tools/svg-check.mjs; the gallery check fails on any non-preview SVG with a silent voice and says to rebuild with TINYREEL_PIPER_MODEL. Today's gallery: 0; the phase-31 countdown: 4. Test in eval.test.js.
- Next step will use: tools/build-gallery.mjs (`selectVoice`, `reuse`, `kept`), so a new line with no engine stops the build. Left: none.

### phase-47/02-gallery-needs-voice — done (d64e8a8)
- What exists: tools/build-gallery.mjs checks `silentVoices` on each built scene and exits 1 before writing it, naming the line and how to get Piper. Dry run: a temp example with a new say line and TINYREEL_VOICE=none → exit 1, nothing written; the normal TINYREEL_VOICE=none rebuild → exit 0, no diff. (voiceCache already skips silent tracks.)
- Next step will use: the phase-47 gate. Left: none.

### phase-47/03-phase47-gate — done (8954336)
- What exists: report docs/reports/2026-12-17-phase-47.md, 0.48.0, phase-48 step files (a check for one voice per language in the gallery; gate).
- Next step will use: tools/svg-check.mjs gallery loop, `silentVoices` as the pattern, track attributes `voice=` and `lang=`. Left: none.
