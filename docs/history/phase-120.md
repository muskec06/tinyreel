# Phase-120 handoffs

### phase-120/01-idle-warm — done (7060f44)
- What exists: the player warms its worker (first 1 s part) once the file is in, the video is on screen and the page is idle; the whole mix is asked for only on play (D-108). Test "an idle page on screen warms its worker before any input".
- Numbers: quarter core click to sound 0.8–1.0 s → 12–60 ms, all 4 lengths pass (bench/PHONE.md); 1× click 3 ms; never-played page: worker ~50 ms CPU, heap 1.7 → 2.2 MB at 10 min (whole mix on warm-up was 1.6 s, 53 MB, so it waits for a play); slow-check 0 fail.
- Also: a short sound (the whole mix as near as a part) starts no worker on warm-up (askPart checked that after making one); many-check now checks that only a video with a long sound works before it is touched.
- Run: `node tools/long-check.mjs --slow --write` · Decision: D-108 · Open: a click before the warm-up ends still waits as in phase 119.
- Next step will use: phase-120/02 gate (0.121.0). Left: none.

### phase-120/02-phase120-gate — done (0bfc7a4)
- What exists: report docs/reports/2026-12-18-phase-120.md, 0.121.0, phase-121 step files (a click during the warm-up; gate).
- Next step will use: tools/long-check.mjs --slow (a cold click column), src/runtime.js warm-up. Left: none.
