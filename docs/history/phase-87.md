# Phase-87 handoffs

### phase-87/01-mcp-file — done (fc099d1)
- What exists: MCP `tinyreel_build`/`tinyreel_check` take `file` (a .reel path) in place of `reel`; the SVG takes the file's name; `fix: true` writes the mended scene back. Errors for both/neither, missing, non-.reel, empty. Tests over stdio.
- tools/mcp-file.mjs → bench/MCP-FILE.md: in saved agent runs (evals/agent-v6*, 28 rebuilds) by-path rebuilds would send 22 % fewer tokens; 53–83 % for agents that change a line or two, 10 % for Gemini (rewrites most lines).
- Docs: AGENTS.md step 4, README MCP line, tool descriptions. still/render unchanged (they take the build's name).
- Next step will use: phase-87/02 gate. Left: none.
