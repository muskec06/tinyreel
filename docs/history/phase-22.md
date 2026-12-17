# Phase-22 handoffs

### phase-22/01-note-replay — done (96f2c95)
- What exists: tools/note-replay.mjs (`replay()`, `runs()`), test in test/mcp.test.js, replay paragraph in evals/AGENT-V6-NOTES.md and bench/AGENT.md.
- Result: of 19 runs with every build kept, the note fires in 2 (one ended small, one grew to 23 shapes after it), none in the 17 others; no run ends small without it.
- Next step will use: these counts → 02 is "skipped" (threshold stays, D-055). Left: none.
