# Phase-127 handoffs

### phase-127/01-draw-no-dot — done (e32b070)
- What exists: `draw` keyframes start at stroke-dashoffset 1.5 with `stroke-dasharray="1 2"`: no cap dot before the span (D-113); parse test, player test renders a capped path at scale 2 (old code: ~200 lit pixels, now 0).
- Found: 209 of 1,524 saved model answers draw a round- or square-capped stroke after 0 s (they had the dot).
- git-branch drops its two hiding fades: 827 tokens; bench total 9,480 vs 53,313 (5.6×); stills unchanged (23 match).
- Next step will use: phase-127/02 gate (0.128.0).
- Run: `node --test --test-name-pattern="no dot" test/player.test.js`

### phase-127/02-phase127-gate — done (931576d)
- What exists: report docs/reports/2026-12-18-phase-127.md, 0.128.0, phase-128 step files (a narrated Pythagoras proof for the gallery; gate).
- Next step will use: `poly`, `move`, `spin`, `color` in docs/LANGUAGE.md; examples/git-branch.reel as a model; Piper voices; tools/stills-check.mjs. Left: none.
