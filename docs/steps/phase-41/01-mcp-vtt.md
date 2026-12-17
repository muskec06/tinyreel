# phase-41/01 — The MCP tools report captions and the title

## Do
- bin/tinyreel-mcp.js: `tinyreel_render` adds the .vtt path to its result when tools/render.mjs wrote one; `tinyreel_build` adds `title: "…"` (from the SVG's `<title>`). test/mcp.test.js covers the build line (render needs Chrome and ffmpeg: skip without them).

## Out of scope
New tools.
