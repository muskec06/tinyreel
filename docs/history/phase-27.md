# Phase-27 handoffs

### phase-27/01-countdown-digits — done (99810f0)
- What exists: `--effects` in tools/counter-count.mjs (per-value pop, colour, pulse, sound; falling vs rising), evals/COUNTER-NOTES.md "Countdowns".
- Result: 46 countdowns; a pop on every digit in 28 (61 %), a sound on every digit in 41; 5,718 + 2,254 tokens.
- Next step will use: `countMotion()` in src/compile.js, EASE.back, ai/SYSTEM_PROMPT.md count row (1,298 tokens). Left: none.

### phase-27/02-count-pop — done, prompt not kept (c601090)
- What exists: `count … pop` (src/compile.js `countMotion()`), test, docs/LANGUAGE.md, D-061; eval v12 (80, prompt with `pop`), evals/NOTES.md "v12".
- Result: no countdown used `pop` or `count` (0 of 4), clean 64 of 80 (v11 69, noise-sized kinds); the prompt is back to v11's text (1,298 tokens), README/MODELS stay on v11. Spend $0.40.
- Next step will use: report numbers. Open: countdowns stay stacked texts; one more prompt line did not move them. Left: none.

### phase-27/03-phase27-gate — done (156564a)
- What exists: report docs/reports/2026-12-17-phase-27.md, 0.28.0, phase-28 step files (icons on centred text: measure a re-anchor, fix with a note only if right, gate).
- Next step will use: `coverText()` boxes in src/compile.js, `offFrame()` (D-040) for the note pattern, tools/warning-counts.mjs `answers()`. Left: none.
