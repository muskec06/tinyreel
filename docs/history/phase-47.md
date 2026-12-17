# Phase-47 handoffs

### phase-47/01-silent-check — done (090685b)
- What exists: `silentVoices(svg)` in tools/svg-check.mjs; the gallery check fails on any non-preview SVG with a silent voice and says to rebuild with TINYREEL_PIPER_MODEL. Today's gallery: 0; the phase-31 countdown: 4. Test in eval.test.js.
- Next step will use: tools/build-gallery.mjs (`selectVoice`, `reuse`, `kept`), so a new line with no engine stops the build. Left: none.
