# Phase-89 handoffs

### phase-89/01-build-edits — done (55592de)
- What exists: MCP `tinyreel_build {edits: [{old, new}]}` with `name` (the server keeps each name's last good scene, `lastScene`) or with `file` (written, then built); `applyEdits` exported; a failed edit builds nothing and names the edit, its count, or the closest line (near.js `distance`). Reply starts `applied N edits`.
- Tests over stdio in test/mcp.test.js; README MCP line; tool description.
- Next step will use: tools/agent-eval.mjs (add `--edits`, like `--files`), evals/agent-v6/-v7, cap $1. Left: none.
