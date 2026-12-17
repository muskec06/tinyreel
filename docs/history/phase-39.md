# Phase-39 handoffs

### phase-39/01-reduced-motion — done (a162e3d)
- What exists: `--preview` CSS adds `@media (prefers-reduced-motion:reduce)` that pauses `.a` at the poster time (negative delay). Checked in headless Chrome with reduced motion emulated: hello's preview holds its poster frame, the normal one moves. Previews in docs/gallery rebuilt.
- Next step will use: tools/svg-check.mjs for the gallery checks.
- Run: `node --test test/compile.test.js`. Left: none.

### phase-39/02-svg-check-a11y — done (84eb048)
- What exists: `a11yMissing()` in tools/svg-check.mjs; check.sh's svg-check now fails a gallery SVG without role/title, a voiced one without a description, a preview without the reduced-motion rule (38 files pass). Test in test/eval.test.js.
- Next step will use: the phase-39 commits for the report. Left: none.

### phase-39/03-phase39-gate — done (7aafa05)
- What exists: report docs/reports/2026-12-17-phase-39.md, 0.40.0, phase-40 step files (subtitles as WebVTT from the compiled SVG; a .vtt beside every MP4; gate).
- Next step will use: the subtitle `<g class="a sub">` markup in src/compile.js, bin/tinyreel.js commands, tools/render.mjs. Left: none.
