# Phase-79 handoffs

### phase-79/01-every-word — done (68f90ce)
- What exists: docs/LANGUAGE.md entries for `shot`, `clip`, `fit=`, `lang=` (code and reel), `values=`; `cursor`, `pop`, `nosub`, `loop` are bare words and were already named. Tests in test/language.test.js: every command and key named; the rarer forms compile.
- Decision: ai/SYSTEM_PROMPT.md unchanged (bench/REACH.md shows no model reaching for these). No new stills (shot, clip, image need files).
- Left: none.

### phase-79/02-phase79-gate — done (0c45c61)
- What exists: report docs/reports/2026-12-17-phase-79.md, 0.80.0, phase-80 step files (playground fixes you can undo; gate).
- Next step will use: `problems()` and the fix button in playground/index.html, `quickFix`, tools/playground-still.mjs. Left: none.
