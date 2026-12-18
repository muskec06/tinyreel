# Phase-111 handoffs

### phase-111/01-range-decode — done (7bfc349)
- What exists: `decodeModel(model, [from, to])`: frames that do not reach the range skip the IMDCT; their noise draws are jumped with `seed += n * 0x6d2b79f5` (mulberry32's state is additive); the worker passes the part's range. `level()` helper for band dB.
- Result: 15 s part of the long scene 140 → 63 ms in Node; click to sound 5/10 min ~250 ms (was ~300); spread worst median 351 → 290 ms (margin 1.7×). Whole decode not slower.
- Test: range decode equals the whole decode on 4 gallery files (short frames included) and a long scene at edges. Gallery rebuilt, stills 21, tests 145, many/a11y/embed ok.
- Next step will use: the gate. Left: none.

### phase-111/02-phase111-gate — done (da97c14)
- What exists: report docs/reports/2026-12-18-phase-111.md, 0.112.0, phase-112 step files (start the worker on hover or focus; gate).
- Next step will use: src/runtime.js (worker(), askPart), tools/long-check.mjs, tools/many-check.mjs. Left: none.
