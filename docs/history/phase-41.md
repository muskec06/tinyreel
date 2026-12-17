# Phase-41 handoffs

### phase-41/01-mcp-vtt — done (16ae349)
- What exists: bin/tinyreel-mcp.js: render result adds "and its subtitles <name>.vtt" when tools/render.mjs wrote one; build result has a `title (what a screen reader says first): "…"; set it with reel title="…"` line. test/mcp.test.js covers both (render with a stub).
- Next step will use: the MCP sections of README and AGENTS.md, tool descriptions in bin/tinyreel-mcp.js. Left: none.

### phase-41/02-mcp-docs — done (e2bfbdf)
- What exists: README's MCP paragraph says build names the screen-reader title and render writes MP4 + .vtt; `tinyreel_render`'s description adds "plus its subtitles as .vtt" (7 words). AGENTS.md uses the CLI, already updated in phase 40.
- Next step will use: the phase-41 commits for the report. Left: none.

### phase-41/03-phase41-gate — done (82e8dd3)
- What exists: report docs/reports/2026-12-17-phase-41.md, 0.42.0, phase-42 step files (a captions download in the playground and a headless check of it; gate).
- Next step will use: playground/index.html (`$('dl')`, `lastSvg`, the import from ../src/index.js), `toVtt`, tools/playground-still.mjs. Left: none.
