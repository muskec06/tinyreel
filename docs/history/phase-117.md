# Phase-117 handoffs

### phase-117/01-click-stages — done (aadaae0)
- Found (probe with a patched Worker/AudioContext, not kept): Worker, post and AudioContext under 5 ms; the worker's first job 190–290 ms, almost all decodeModel running cold (15 s part: 175 ms cold, 30 ms warm).
- What exists: a play's or hover's first part is 3 s, the chain's parts stay 15 s (D-103); samples unchanged (range decode, long-check identical).
- Numbers: long-check click median 10 min 285–312 → 95 ms; check-spread worst median 115 ms (4.3×); slow link first sound gallery 1.1 → 0.7 s, 10 min 1.7 → 1.3 s; slow-check both pass. Player 13.4 KB.
- Next step will use: phase-117/02 gate. Left: none.

### phase-117/02-phase117-gate — done (997f42a)
- What exists: report docs/reports/2026-12-18-phase-117.md, 0.118.0, phase-118 step files (long videos at a slow CPU → bench/PHONE.md, fix what fails; gate).
- Next step will use: tools/long-check.mjs, tools/player-cost.mjs (CPU throttling), src/runtime.js askPart/next. Left: none.
