# phase-87/01 — Build from a file over MCP

Over MCP an agent sends the whole scene in `reel` at every build, even when it changed one line. Coding agents already edit files with cheap diffs; if the MCP tools could build a .reel by path, a rebuild would cost a path, not the scene.

## Do
- bin/tinyreel-mcp.js: `tinyreel_build` and `tinyreel_check` take `file` (a path to a .reel, relative to the server's working directory or absolute) as an alternative to `reel`; exactly one of them is needed (an error says so). Other tools that take a scene get the same. A missing or unreadable file is an error that names the path. The built SVG name defaults to the file's name when `name` is not given. `tinyreel_check` with `fix: true` and `file` writes the mended scene back to the file and says so.
- Tool descriptions and AGENTS.md: "keep the scene in a .reel file, edit it with your file tools, build with `file`".
- Tests over MCP stdio (test/mcp.test.js): build by file, check by file, fix by file writes back, both or neither given, a missing file.
- tools/mcp-file.mjs: over the saved agent runs in evals/ (the MCP or agent-loop transcripts that hold rebuilds), the scene tokens sent in each rebuild after the first (`tinyreel tokens` counting) against the lines that changed; bench/MCP-FILE.md with what building by path would save. If no saved run holds rebuild calls, say so and estimate from bench/EDIT.md (lines changed per edit against scene length).
- CHANGELOG line.

## Out of scope
A diff or patch format in the language (rejected in evals/EDIT-NOTES.md); new live evals.
