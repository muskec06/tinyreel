# Phase-136 handoffs

### phase-136/01-water-cycle — done (0d41ebf)
- What exists: examples/water-cycle.reel (21 s, 954 tokens vs 6,733 for its SVG + CSS, 290 KB): sun, sea, mountain; vapour dots rise and fade, a cloud (rect + two circles `in=cloud`) grows, drifts and greys, two waves of rain, a river drawn down the slope; stage label with one `words` line; gallery cell beside moon-phases, bench, stills (27).
- Hard: `words` only spaces changes evenly, so the narration was timed to its 3.5 s steps (fixed `say` times, not `+`); rain cannot repeat, so a second wave needs new drops (moves add up on one id).
- Bench total seventeen scenes 13,415 vs 80,810 (6.0×).
- Next step will use: phase-136/02 gate (0.137.0); `words` with its own times (`at=`) is a candidate.

### phase-136/02-phase136-gate — done (4e00c7d)
- What exists: report docs/reports/2026-12-19-phase-136.md, 0.137.0, phase-137 step files (`words` with its own change times; gate).
- Next step will use: wordsMotion in src/compile.js, `### words` in docs/LANGUAGE.md, examples/water-cycle.reel, `tinyreel vtt`. Left: none.
