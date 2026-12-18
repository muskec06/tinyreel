# Phase-130 handoffs

### phase-130/01-compound-interest — done (52dc8f7)
- What exists: examples/compound-interest.reel (24 s, 935 tokens vs 9,321 for its SVG + CSS, 391 KB): bars for years 0, 5 … 30 of 1,000 at 7 %: 1,000 1,403 1,967 2,759 3,870 5,427 7,612 (1000 × 1.07^n), simple 1,000 … 3,100 (1000 × (1 + 0.07 n)); gallery cell beside pythagoras, bench, stills (25).
- Hard with today's language: no stacked bars (three `chart`s with computed heights 240, 101.38, 48.96 on one base: each scales to its own max); `count` once per text (a running total that follows the bars needs one count per segment), so values sit on the bars instead.
- pythagoras: `pulse ec` back (26 s..28 s). Bench total fifteen scenes 11,518 vs 68,527 (5.9×).
- Next step will use: phase-130/02 gate (0.131.0); stacked bars or `max=` for charts is a candidate for phase 131.

### phase-130/02-phase130-gate — done (92d1950)
- What exists: report docs/reports/2026-12-18-phase-130.md, 0.131.0, phase-131 step files (stacked bars in one chart line; gate).
- Next step will use: chartParts in src/parse.js, `### chart` in docs/LANGUAGE.md, examples/compound-interest.reel, tools/language-stills.mjs. Left: none.
