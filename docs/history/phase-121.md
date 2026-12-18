# Phase-121 handoffs

### phase-121/01-cold-click — done (33fdea1)
- What exists: `long-check --slow` has a *cold* column (a click as soon as the player is ready, median of 3): 0.4–0.7 s at a quarter core; warmed clicks 10–50 ms (bench/PHONE.md).
- Tried: warm-up at once instead of on idle: cold 0.46–0.76 s, no gain; reverted (D-109). The wait is the worker's cold start and first decode.
- Run: `node tools/long-check.mjs --slow --write` · Decision: D-109 · Open: none for the player now.
- Next step will use: phase-121/02 gate (0.122.0; phase 122 a new gallery example). Left: none.

### phase-121/02-phase121-gate — done (1705ce8)
- What exists: report docs/reports/2026-12-18-phase-121.md, 0.122.0, phase-122 step files (binary search explainer for the gallery; gate).
- Next step will use: ai/SYSTEM_PROMPT.md (the language), examples/*.reel, tools/build-gallery.mjs, tools/stills-check.mjs. Left: none.
