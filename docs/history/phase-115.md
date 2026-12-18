# Phase-115 handoffs

### phase-115/01-seek-during-decode — done (152e328)
- What exists: the player decodes the whole mix in a second worker, parts in the first (D-101); test "a seek while the whole mix decodes" (fails on the old player: the seek played from the whole mix); slow-check times the source a seek starts and judges its label.
- Cause: one worker ran jobs in order, and the part chain (every next part asked as the last arrives) queued behind the whole decode.
- Numbers: slow link seeks to 1:00 and PageDown 0.25–2.1 s → 11–18 ms (parts decoded ahead); long-check all pass, 10-min click 285 ms, heap 53 → 78 MB (both workers' parts in flight). Player 13.3 KB.
- Next step will use: phase-115/02 gate. Left: none.

### phase-115/02-phase115-gate — done (6daa7fc)
- What exists: report docs/reports/2026-12-18-phase-115.md, 0.116.0, phase-116 step files (part chain at most ~1 min ahead, parts dropped after the hand-over; gate).
- Next step will use: src/runtime.js `next`, `got`, the two workers; tools/long-check.mjs heap. Left: none.
