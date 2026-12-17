# phase-22/01 — Replay saved agent builds through the drop note

## Do
- A script in tools/ (or a flag on tools/agent-eval.mjs) that reads every saved run with `holds` per build (evals/agent-v6, evals/agent-v6b; agent-v5 has only the last scene) and calls `dropped()` from bin/tinyreel-mcp.js on each pair of builds.
- Count: runs where the note fires; of those, how many later grew back (the note was not needed) and how many ended small (it was). Write the counts to bench/AGENT.md and evals/AGENT-V6-NOTES.md.
- No OpenRouter spend.

## Out of scope
Live runs (credit is used up), compiler warnings.
