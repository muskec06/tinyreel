# Phase-99 handoffs

### phase-99/01-a11y-check — done (ae44464)
- What exists: tools/a11y-check.mjs (34 checks: hello, passwords, countdown + playground; about 20 s, in check.sh with Chromium), bench/A11Y.md: 34 of 34 (31 before).
- Fix: play and pause were not announced. Player sets role=group, aria-labelledby title, aria-describedby desc, and a status line "playing"/"paused" (", sound damaged"). D-089.
- Already fine: Tab + visible focus, Space/Enter, arrows, reduced motion (still until play), subtitle contrast 14–20 : 1.
- Player 9,703 B (+369; still "9 KB" by readme-numbers rounding); gallery rebuilt, stills unchanged, README bench rows updated.
- Next step will use: the phase-99 gate. Open: none. Left: nothing.

### phase-99/02-phase99-gate — done (7aaf35e)
- What exists: report docs/reports/2026-12-18-phase-99.md, 0.100.0, phase-100 step files (README commands run against the packed package; links resolve; gate).
- Next step will use: tools/pack-check.mjs (npm pack in a temp folder), README.md and AGENTS.md code blocks, docs/*.md links. Left: none.
