# Phase-43 handoffs

### phase-43/01-render-no-subs — done (5f19086)
- What exists: `tools/render.mjs --no-subs` hides `.sub` groups (MP4 and still), the .vtt is still written ("subtitles only in …"). Fixed on the way: the frame loop hung forever when ffmpeg exited early; input is now marked mjpeg (a 320×180 scale-1 render failed to probe).
- Test: player.test.js renders a scene with a say line using --no-subs and gets the same PNG as the scene without it; the MP4 run writes the .vtt.
- Next step will use: bin/tinyreel-mcp.js render tool (how it calls tools/render.mjs), AGENTS.md step 6. Left: none.

### phase-43/02-mcp-no-subs — done (d874103)
- What exists: MCP `tinyreel_render` takes `subs: false` (passes `--no-subs`; result says "no drawn subtitles"); the description, AGENTS.md step 6, README's render line and MCP paragraph say when to use it. mcp.test covers it.
- Next step will use: the phase-43 gate. Left: none.
