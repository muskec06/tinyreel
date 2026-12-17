# Phase-22 handoffs

### phase-22/01-note-replay — done (96f2c95)
- What exists: tools/note-replay.mjs (`replay()`, `runs()`), test in test/mcp.test.js, replay paragraph in evals/AGENT-V6-NOTES.md and bench/AGENT.md.
- Result: of 19 runs with every build kept, the note fires in 2 (one ended small, one grew to 23 shapes after it), none in the 17 others; no run ends small without it.
- Next step will use: these counts → 02 is "skipped" (threshold stays, D-055). Left: none.

### phase-22/02-note-threshold — skipped (48dd0c1)
- Why: 01's replay shows no misfire and no miss (fires in 2 of 19 runs, both on a scene shrunk to a test); threshold stays, D-056.
- Next step will use: report numbers from bench/AGENT.md and 01's counts. Left: none.

### phase-22/03-phase22-gate — done (d47a631)
- What exists: report docs/reports/2026-12-17-phase-22.md, 0.23.0, phase-23 step files (live re-runs with the note, gate).
- Next step will use: tools/agent-eval.mjs `--plain --dir evals/agent-v6b`, tools/agent-judge.mjs. Open: 01 needs OpenRouter credit (owner). Left: none.
