# Phase-89 handoffs

### phase-89/01-build-edits — done (55592de)
- What exists: MCP `tinyreel_build {edits: [{old, new}]}` with `name` (the server keeps each name's last good scene, `lastScene`) or with `file` (written, then built); `applyEdits` exported; a failed edit builds nothing and names the edit, its count, or the closest line (near.js `distance`). Reply starts `applied N edits`.
- Tests over stdio in test/mcp.test.js; README MCP line; tool description.
- Next step will use: tools/agent-eval.mjs (add `--edits`, like `--files`), evals/agent-v6/-v7, cap $1. Left: none.

### phase-89/02-edits-eval — done (e1492ee)
- What exists: tools/agent-eval.mjs `--edits` (records byEdits, edit sizes); evals/agent-v8 (18 runs, $0.41); bench/AGENT.md phase-89 section (v6/v7/v8 side by side); evals/AGENT-V8-NOTES.md.
- Result: 18/18 clean; 21 rebuilds, all by edits (median 61 tokens); cost per run down 3 % (Haiku), 7 % (GPT), 33 % (Gemini, turns 10.2 → 6.5).
- Decision: D-085, AGENTS.md and the build tool's description lead with `edits`. README spend $15.02.
- Next step will use: phase-89/03 gate. Left: none.

### phase-89/03-phase89-gate — done (e5dd9fe)
- What exists: report docs/reports/2026-12-18-phase-89.md, 0.90.0, README agent paragraph names `edits`, phase-90 step files (edits without tools; gate).
- Next step will use: tools/edit-eval.mjs (`--live`, scoring), evals/edits.jsonl, `applyEdits` in bin/tinyreel-mcp.js, bench/EDIT.md, cap $0.5. Left: none.
