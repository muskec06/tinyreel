# phase-77/01 — Fix through MCP

Agents that use the MCP server cannot run `tinyreel check --fix`. Give `tinyreel_check` the same fix, from one shared loop.

## Do
- `fixScene(src, check)` in src/near.js: `check(text)` returns the messages (error and warnings); apply the first `quickFix`, recheck, up to 20; return `{ src, changes: [{ line, from, to }] }`. bin/tinyreel.js `check --fix` uses it (same output as today).
- bin/tinyreel-mcp.js: `tinyreel_check` gains `fix` (boolean). With it, the reply starts with the changes and the mended scene in a ```reel block, then the usual result for the mended scene. Tool description says so in one sentence.
- Tests: `fixScene` unit test; an MCP stdio test (as the existing MCP tests do) with a typo scene and `fix: true`.

## Out of scope
Fixing inside `tinyreel_build` (an agent should see what changed before it builds).
