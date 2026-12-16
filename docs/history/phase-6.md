# Phase 6 history

### phase-6/01-mcp-still — done (0cd31d2)
- What exists: MCP tool `tinyreel_still` {name, t, lang} → PNG image content + `<name>.<t>s.png` in TINYREEL_OUT; Chrome found via CHROME_PATH or common paths; tests use a fake `io.still`
- tools/mcp-demo.mjs sends frames to the model as user images: Haiku 5.5 looked at 2 frames, fixed a dot path and labels, rebuilt (6 turns, $0.007; spend total $3.93)
- Decision: D-028 · Run: `NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs out/demo`
- Fixed: Pages failed at 3389396 (gallery built before the subtitle hand-over); gallery rebuilt, and check.sh now fails on a stale gallery

### phase-6/02-part-transitions — done (899aa5f)
- What exists: `part 9s name in=fade|slide|wipe` (src/parse.js closePart): fade/slide on the part's top-level shapes, wipe = cover `_partN_wipe` in the bg colour; passwords.reel uses all three
- Prompt 1,299 tokens (trimmed the audio note and the voice-length line); bench 5.0× (passwords now 8.9×, mostly word-highlight CSS)
- Decision: D-029
