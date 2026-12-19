# Phase-157 handoffs

### phase-157/01-tides — done (54a196d)
- What exists: examples/tides.reel (29 s, 744 tokens, 5 voices): ocean ellipse turning with the Moon (`spin` + `follow` on one span), Earth `spin … repeat=2` with a harbour `in=earth`, `words` label at each quarter of the relative turn; gallery cell, bench row (704 vs 7,205, 10.2×), stills 35. Total 25 scenes 19,973 vs 133,986 (6.7×).
- Learned: spinning a shape with a child at its edge needs `origin=` (the default centre is the group's box, so it wobbles). Possible fix: spin's default origin = the shape's own centre.
- Next step will use: the gate. Left: none.

### phase-157/02-phase157-gate — done (384b7f9)
- What exists: report docs/reports/2026-12-19-phase-157.md, 0.158.0, phase-158 step files (spin/scale about the shape's own centre when it has children; gate).
- Next step will use: motionCss spin/scale, centreOf, wraps in src/compile.js; examples/tides.reel. Left: none.
