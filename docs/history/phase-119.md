# Phase-119 handoffs

### phase-119/01-cold-worker — done (11bbe69)
- Found (probe at a quarter core): worker start 60–170 ms; first decode the rest (3 s part 489 ms cold, 361 warm; 1 s part 250 ms); a warm-up job did not help (138 + 352 ms).
- What exists: first part 1 s, each next part twice as long up to 15 s (D-106, replaces D-103); fix: a play from 1e-15 s before a part's first sample threw on a negative offset and hung on "…" (1 in 5 runs of three quick seeks; test added, fails on the old player).
- Numbers: quarter core click 1.2–1.5 → 0.78–1.06 s, after a hover 0.3–0.5 → 0.06–0.12 s, waits 0; 1× long-check 10 min ~60 ms; slow-check both pass.
- Next step will use: phase-119/02 (first frame's layout). Left: none.

### phase-119/02-first-layout — done (206dada)
- What exists: traced at a quarter core, the first frame's 0.5–0.9 s "Layout" is ~2 ms of CPU; the main thread waits for the one quarter core while the worker decodes. `long-check --slow` now reports the longest task's own CPU (Chromium trace): 9–67 ms (bench/PHONE.md). No player change for layout (D-107).
- Fix: phase 119/01 had put `srcs.push(x)` inside a comment, so a pause or seek left the first source playing; the "just below a part's first sample" test now pauses and counts sources still on (fails on the old player).
- Run: `node tools/long-check.mjs --slow --write` (root, Linux) · Decision: D-107 · Open: click to sound still 0.8–1.0 s at a quarter core (goal 0.5 s), mostly the worker's cold start and first decode on that core.
- Next step will use: phase-119/03 gate (0.120.0). Left: none.

### phase-119/03-phase119-gate — done (d167652)
- What exists: report docs/reports/2026-12-18-phase-119.md, 0.120.0, phase-120 step files (warm the worker when idle; gate).
- Next step will use: src/runtime.js warm-up (pointerenter/focus), tools/long-check.mjs --slow. Left: none.
