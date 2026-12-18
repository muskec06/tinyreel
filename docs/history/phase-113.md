# Phase-113 handoffs

### phase-113/01-load-stats — done (f16a9d1)
- What exists: `loadStats(svg)` in src/compile.js (repeats, saved bytes, bytes before first sound; D-099); `tinyreel stats` two new lines and `--json`; MCP build reply "loading:" line for scenes over 30 s; AGENTS.md line on exact repeats.
- Found: the plain long scene's 5-min drum line is one 442 KB track at 0 s, so its first sound comes after 562 of 578 KB; the varied scene splits it.
- Next step will use: phase-113/02 gate. Run: `node bin/tinyreel.js stats x.svg --json`. Left: none.
