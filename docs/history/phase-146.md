# Phase-146 handoffs

### phase-146/01-turn — done (a2320e8)
- What exists: `follow id 0s..2s path=road turn` (D-126): rotate to the path's direction over ~6 px, unwrapped; swing back faces +180°; origin at the shape's centre (view-box). followKf now returns {css, origin, turn}; bench counts offset-rotate:auto. Unknown words after the span are an error. Test; LANGUAGE `### follow` + `follow-turn` still.
- Gallery byte-identical; bench unchanged (16,204 vs 104,282).
- Next step will use: phase-146/02 delivery-route showcase (`follow … turn`, `count`, `words` on cue). Left: none.

### phase-146/02-delivery-route — done (f15fa46)
- What exists: examples/delivery-route.reel (17 s, 6 voice lines, `sub=words`): a map with a road path, a van `follow van 4.6s..15.6s path=road turn`, stops lit with `color … prop=stroke` as it passes, parcels `words n 8.2s,10.3s,12.8s "0,1,2,3"`, pops. 735 tokens (`tinyreel tokens`), bench 710 vs 4,536 (6.4×). Gallery cell, bench row, stills (31); others byte-identical.
- Bench: 21 scenes 16,914 vs 108,818 (6.4×). Open: several `follow` lines on one shape add up (nested wrappers), so a van cannot stop and go on along legs; stop times were worked out from distances.
- Next step will use: phase-146/03 gate (0.147.0). Left: none.

### phase-146/03-phase146-gate — done (14b74c4)
- What exists: report docs/reports/2026-12-19-phase-146.md, 0.147.0, phase-147 step files (follow part of a path, follow chains; gate).
- Next step will use: followKf in src/compile.js, the fade-chain code (chains, chainCss) as a model, tools/bench.mjs follow branch, examples/delivery-route.reel. Left: none.
