# Phase 7 history

### phase-7/01-voice-nudge — done (1473ee4)
- What exists: compile() moves a voice ≤ 0.5 s early to 0.15 s after the previous one and returns `notes`; CLI prints `file:N: note:`, MCP "notes (fixed for you)"
- Re-scored all saved answers: clean 360 → 367; long set 29/30 clean. Full gallery SVGs unchanged; three silent previews (estimated voice lengths) moved a subtitle
- Decision: D-032

### phase-7/02-playground-new — done (9ce8834)
- What exists: "Copy prompt" (fetches ai/SYSTEM_PROMPT.md from the same site, like the examples: simpler than bundling), help names `part … in=`, `sub=words`; tools/playground-still.mjs (local server + screenshot, fails on errors) in CI
- Found and fixed: the playground did not reuse the gallery's Piper voices (default voice name mismatch); now builtVoice() per language → hello 4.0 → 47.5 KB of sound
- Open: the player's time pill can cover the left end of a long subtitle

### phase-7/03-mcp-render — done (182f0cb)
- What exists: MCP `tinyreel_render` {name, lang, fps} → `<name>.mp4` via tools/render.mjs; errors name ffmpeg / playwright-core when missing; tests use a fake `io.render`
- Measured: Chrome CLI 0.58 s a frame (too slow); render.mjs: 8 s scene → MP4 in 14 s here (h264 + aac)
- Decision: D-033

### phase-7/04-agent-loop-eval — done (b42a619)
- What exists: tools/agent-eval.mjs (OpenRouter tool calling over the MCP server; runs in evals/agent/, table bench/AGENT.md, notes evals/AGENT-NOTES.md)
- Result: 18 runs all built; with frames Haiku/GPT rebuilt in 5 of 6 (builds 6 → 14), 2.3–2.7× cost; Gemini loops to the turn limit. $0.68; total spend $5.81
- Fixed: MCP crashed on `arguments: null` (Gemini); test added · Open: quality with vs without frames is not scored

### phase-7/05-phase7-gate — done (ba01bc2)
- What exists: docs/reports/2026-12-16-phase-7.md, CHANGELOG/package/CITATION 0.8.0, PROJECT §5 phase 8, docs/steps/phase-8/01..05
- Decision: release (phase-5/04) still waits for the owner and stays last
