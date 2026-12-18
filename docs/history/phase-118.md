# Phase-118 handoffs

### phase-118/01a-phone-measure — done (a3c914a)
- Split: 01a measure, 01b fix. What exists: `node tools/long-check.mjs --slow [--write]` (Chromium in a cgroup allowed 2.5 ms CPU per 10 ms; counts "…" frames in 20 s of play) → bench/PHONE.md (D-104).
- Found: DevTools CPU throttling does not reach workers ("only supported for pages, not workers"), so a `--cpu 4` would have measured the decode at full speed.
- Numbers at a quarter core: click to sound 1.2–1.6 s, after a hover 0.33–0.53 s, longest main-thread task 0.4–0.8 s, waits 0, samples identical (4 of 4 fail the 500 ms goal).
- Next step will use: probe as in phase 117, src/runtime.js click path. Left: 01b.
