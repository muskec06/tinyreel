# Phase-77 handoffs

### phase-77/01-mcp-fix — done (b666d2b)
- What exists: `fixScene(src, check, max=20)` in src/near.js (exported); `tinyreel check --fix` uses it; MCP `tinyreel_check { fix: true }` replies `fixed N lines:` + changes + the mended scene in a reel block, then the usual result (or `nothing to fix`).
- Tests: test/mcp.test.js (fix, nothing to fix, error after fix, `fixScene` unit). README MCP line names it.
- Decision: no fix inside `tinyreel_build` (the agent should see the change first). Left: none.
