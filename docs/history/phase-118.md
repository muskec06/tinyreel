# Phase-118 handoffs

### phase-118/01a-phone-measure — done (a3c914a)
- Split: 01a measure, 01b fix. What exists: `node tools/long-check.mjs --slow [--write]` (Chromium in a cgroup allowed 2.5 ms CPU per 10 ms; counts "…" frames in 20 s of play) → bench/PHONE.md (D-104).
- Found: DevTools CPU throttling does not reach workers ("only supported for pages, not workers"), so a `--cpu 4` would have measured the decode at full speed.
- Numbers at a quarter core: click to sound 1.2–1.6 s, after a hover 0.33–0.53 s, longest main-thread task 0.4–0.8 s, waits 0, samples identical (4 of 4 fail the 500 ms goal).
- Next step will use: probe as in phase 117, src/runtime.js click path. Left: 01b.

### phase-118/01b-phone-fix — done, goal not reached (ec3f1c0)
- Found (tracing at a quarter core): every play frame cost 80–270 ms (root.getAnimations each frame and every animation's currentTime set; all keyframes span the whole video); the click waits ~1 s for the worker's cold first job; the first frame after the click lays out the whole SVG (Layout 0.5–0.7 s).
- What exists: the player keeps its animation list with each one's changing span from its keyframes and sets only those that change since the last time shown (D-105); same computed styles at 40 times on all gallery files and the 3-min scene; stills match. Player 14 KB.
- Numbers: player-cost seek median ~10× less (passwords 2.1 → 0.2 ms); quarter core: click 1.2–1.5 s, longest task 0.5–0.9 s (goals 1 s / 0.3 s not reached); 1× long-check 10 min click 89 ms.
- Left: worker cold start and first-frame layout at a slow CPU → phase 119 (gate).

### phase-118/02-phase118-gate — done (e8c1938)
- What exists: report docs/reports/2026-12-18-phase-118.md, 0.119.0, phase-119 step files (worker cold start; first frame's layout; gate).
- Next step will use: tools/long-check.mjs --slow, src/runtime.js worker(), Chromium tracing as in phase 118. Left: none.
