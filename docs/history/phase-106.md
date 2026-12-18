# Phase-106 handoffs

### phase-106/01-play-early — done (8f88487)
- What exists: SVG order shapes → player → `<audio-code>` (tracks in start order; spec "Order"); the player finds `<audio-code>` lazily, asks the worker for 15 s parts from tracks already loaded, chains them on exact samples, swaps to the whole mix after load; "…" on the label while it waits (D-096).
- Result (bench/SLOW.md, 1.6 Mbit/s): 10 min scene first sound 64 s → 3.8 s, 0 waits in 25 s of play; gallery ~1 s; picture unchanged. long-check 5/10 ok (10 min ~470 ms, the old player measures the same today).
- Player 11.7 → 12.7 KB (README "12 KB"). Gallery rebuilt (md5 stable), stills 21 match, tests 141, a11y/many/embed/damage ok.
- Open: the whole-mix swap at load (64 s) is covered by long-check, not by slow-check (it stops at 25 s). Next step will use: the gate. Left: none.

### phase-106/02-phase106-gate — done (c43b8eb)
- What exists: report docs/reports/2026-12-18-phase-106.md, 0.107.0, phase-107 step files (seek while loading, hand-over to the whole mix; gate).
- Next step will use: tools/slow-check.mjs, src/runtime.js (askPart, next, whole swap). Left: none.
