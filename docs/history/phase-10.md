# Phase 10 handoffs (older)

### phase-10/01-off-frame-text — done (c87d6a2)
- What exists: `offFrame()` in src/compile.js (uses textLines; left/right/top/bottom, anchor hint); test in test/compile.test.js; tools/warning-counts.mjs (warning kinds over saved answers + agent runs, `--show kind`)
- Measured: 23 of 523 compiling answers warn (mostly GPT titles at x≈30–90); gallery and LANGUAGE.md: none · Decision: D-038
- Next: phase-10/02 empty poster (warning-counts already has the `empty-poster` kind)
