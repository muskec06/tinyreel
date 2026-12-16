# phase-3/02 — MCP server

## Goal
Any MCP client (Claude Desktop, Claude Code, others) can build a narrated SVG with one tool call.

## Do
- `bin/tinyreel-mcp.js`: stdio MCP server, zero runtime deps (hand-written JSON-RPC, no SDK), tools
  `tinyreel_build` (reel text → SVG path + warnings + stats), `tinyreel_check`, and the system prompt as a resource/prompt.
- Voice via selectVoice (Piper/espeak if present); output folder option.
- README "Use it with an AI" section: config snippet for Claude Desktop / Claude Code.
- Test: spawn the server, send initialize + tools/list + tools/call, check the answer.

## Done when
- Test green; a manual call from Claude Code works (note in STATUS).

## Out of scope
Hosted server, npm publish (owner decision).
