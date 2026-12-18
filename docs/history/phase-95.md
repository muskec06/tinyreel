# Phase-95 handoffs

### phase-95/01-mcp-fuzz — done (88b31c8)
- What exists: tools/mcp-fuzz.mjs (267 bad requests over stdio, temp TINYREEL_OUT and cwd, file snapshots) → bench/MCP-FUZZ.md: 263/263 answered, 0 over 5 s, 0 exits, 0 stray writes.
- Fixed: JSON `null`/non-object lines crashed the server (now -32600); `nearest` skips names far off in length (1 MB word: 7.4 s → 16 ms); error lines over 500 chars cut; null params treated as {}. Test in test/mcp.test.js.
- Run: `node tools/mcp-fuzz.mjs [--write]` (not in check.sh; it opens Chrome for still calls).
- Next step will use: phase-95/02 gate. Left: none.
