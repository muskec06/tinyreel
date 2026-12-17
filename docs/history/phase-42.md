# Phase-42 handoffs

### phase-42/01-playground-vtt — done (c11190f)
- What exists: playground "Captions .vtt" button (toVtt on the last build, hidden without subtitles); tools/playground-still.mjs checks it shows/hides and saves one cue per subtitle (passwords 9, countdown 4, banner hidden).
- Next step will use: tools/playground-still.mjs's capture trick (stub URL.createObjectURL + anchor click) for a test in test/ skipped without Chrome, as test/player.test.js. Left: README playground sentence.

### phase-42/02-playground-check — done (33e13d1)
- What exists: test/playground.test.js runs tools/playground-still.mjs on countdown (4 cues) and banner (no button); skipped without Chrome. README's player paragraph says the playground saves captions as .vtt. Tests 80 → 81 (node --test).
- Next step will use: the phase-42 gate. Decision: the phase-41 report's test count corrected to the measured 80. Left: none.

### phase-42/03-phase42-gate — done (82c517e)
- What exists: report docs/reports/2026-12-17-phase-42.md, 0.43.0, phase-43 step files (render an MP4 without drawn subtitles; the MCP option; gate).
- Next step will use: tools/render.mjs (frame loop, the .vtt write at the end), the `.sub` class on subtitle groups. Left: none.
