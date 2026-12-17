# Phase-38 handoffs

### phase-38/01-svg-title — done (5304476)
- What exists: root `<svg role="img" aria-labelledby=…>` with `<title id="tinyreel.title">` (reel `title=`, else the first text line, else "tinyreel scene") and `<desc id="tinyreel.desc">` (say lines in time order, after `--lang`). Ids use a dot, which scene ids cannot. Gallery rebuilt, bench rows +0.2 KB.
- Decision: the first text line in source order, not the first one shown (simpler, same in nearly every scene). Next step will use: `attachPlayer` keydown in src/runtime.js (Space works already).
- Run: `node --test test/compile.test.js`. Open: one `npm test` run had 1 failure that did not repeat (76/76 after). Left: none.

### phase-38/02-player-keys — done (587f140)
- What exists: attachPlayer: Space/Enter play-pause, Left/Right seek 2 s (restarting sound when playing), `aria-roledescription="video"`, `aria-keyshortcuts`; test/player.test.js in headless Chrome (skips without one). Player still 8 KB; gallery and bench rows rebuilt (+0.5 KB).
- Decision: no separate button role: inside `role="img"` children are hidden from screen readers, so the root carries the name (title), the role description and the keys.
- Left: none.

### phase-38/03-phase38-gate — done (79a3ee1)
- What exists: report docs/reports/2026-12-17-phase-38.md, 0.39.0, phase-39 step files (previews hold still under reduced motion; svg-check keeps the gallery named and described; gate).
- Next step will use: `opts.preview` in src/compile.js (the `base` CSS), tools/svg-check.mjs. Left: none.
