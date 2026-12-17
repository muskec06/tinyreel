# Phase-43 handoffs

### phase-43/01-render-no-subs — done (5f19086)
- What exists: `tools/render.mjs --no-subs` hides `.sub` groups (MP4 and still), the .vtt is still written ("subtitles only in …"). Fixed on the way: the frame loop hung forever when ffmpeg exited early; input is now marked mjpeg (a 320×180 scale-1 render failed to probe).
- Test: player.test.js renders a scene with a say line using --no-subs and gets the same PNG as the scene without it; the MP4 run writes the .vtt.
- Next step will use: bin/tinyreel-mcp.js render tool (how it calls tools/render.mjs), AGENTS.md step 6. Left: none.

### phase-43/02-mcp-no-subs — done (d874103)
- What exists: MCP `tinyreel_render` takes `subs: false` (passes `--no-subs`; result says "no drawn subtitles"); the description, AGENTS.md step 6, README's render line and MCP paragraph say when to use it. mcp.test covers it.
- Next step will use: the phase-43 gate. Left: none.

### phase-43/03-phase43-gate — done (9372647)
- What exists: report docs/reports/2026-12-17-phase-43.md, 0.44.0, phase-44 step files (prompt line usage over saved answers; eval v14 with a trim, cap $0.60; gate).
- Next step will use: ai/SYSTEM_PROMPT.md, evals/ answers for v11 and v13, tools/tokens (prompt count). Left: none.
