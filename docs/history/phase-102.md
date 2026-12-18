# Phase-102 handoffs

### phase-102/01-first-sound — done (e4ab0f6)
- What exists: player startWork(): the page picks tracks sounding in [t, t+15 s] from their attributes and posts them first; the worker decodes that part, then the page sends the whole text; whole() swaps buffers 0.1 s ahead on the audio clock. Only for scenes over 15 s with tracks left out.
- Numbers (bench/LONG.md): click to sound 235–439 ms for 1–10 min (was up to 2,128 ms); longest task ≤ 86 ms; seek during decode keeps sound; samples identical. long-check fails above 500 ms.
- Exactness: test/player.test.js (part == whole slice at 0, 20.3, 50 s). Peak scaling would break it; no gallery or long scene needs it (D-092). No format change.
- Player 11,703 B ("11 KB"); gallery rebuilt, stills unchanged. Fix found by damage-fuzz: the player's template held `<audio-code`, so `stats` read a soundless file as "0 tracks, NaN s"; now localName, and xmlToModel skips scripts (test).
- Next step will use: the phase-102 gate. Open: 10 min is 439 ms, near the 500 ms line on slow machines (check.sh runs 5 min). Left: nothing.

### phase-102/02-phase102-gate — done (9dd70bb)
- What exists: report docs/reports/2026-12-18-phase-102.md, 0.103.0, phase-103 step files (several videos inline on one page: ids, keyframes, handles; gate).
- Next step will use: src/compile.js (ids, @keyframes names, title/desc ids), src/runtime.js (root.tinyreel, window.tinyreel), tools/a11y-check.mjs (server + Playwright pattern). Left: none.
