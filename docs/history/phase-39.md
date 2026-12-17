# Phase-39 handoffs

### phase-39/01-reduced-motion — done (a162e3d)
- What exists: `--preview` CSS adds `@media (prefers-reduced-motion:reduce)` that pauses `.a` at the poster time (negative delay). Checked in headless Chrome with reduced motion emulated: hello's preview holds its poster frame, the normal one moves. Previews in docs/gallery rebuilt.
- Next step will use: tools/svg-check.mjs for the gallery checks.
- Run: `node --test test/compile.test.js`. Left: none.
