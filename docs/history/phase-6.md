# Phase 6 history

### phase-6/01-mcp-still — done (0cd31d2)
- What exists: MCP tool `tinyreel_still` {name, t, lang} → PNG image content + `<name>.<t>s.png` in TINYREEL_OUT; Chrome found via CHROME_PATH or common paths; tests use a fake `io.still`
- tools/mcp-demo.mjs sends frames to the model as user images: Haiku 5.5 looked at 2 frames, fixed a dot path and labels, rebuilt (6 turns, $0.007; spend total $3.93)
- Decision: D-028 · Run: `NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs out/demo`
- Fixed: Pages failed at 3389396 (gallery built before the subtitle hand-over); gallery rebuilt, and check.sh now fails on a stale gallery
