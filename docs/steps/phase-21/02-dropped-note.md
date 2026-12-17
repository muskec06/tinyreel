# phase-21/02 — Tell the agent what a rebuild dropped

## Do
- Only if 01 found large drops in more than one run: the MCP build tool keeps the previous build's shape and voice counts per session and adds a line to the result when a rebuild drops more than a third of the shapes or any voice ("12 shapes → 3, 2 voices → 0 since the last build: keep what the brief asks for"). Test in test/mcp.test.js; AGENTS.md step 4 mentions it. Re-run the affected briefs (cap $0.3).
- Otherwise "skipped" with the counts; DECISIONS line either way.

## Out of scope
Compiler warnings (the compiler sees one scene, not two).
