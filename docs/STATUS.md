# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-7/05-phase7-gate](steps/phase-7/05-phase7-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | done |
| 5 | Longer videos | 5 | done (04 owner) |
| 6 | Agent loop | 5 | done |
| 7 | Fewer round trips | 5 | active |

## Phase 6 — Agent loop

| Step | State | Commit |
| --- | --- | --- |
| [01-mcp-still](steps/phase-6/01-mcp-still.md) | done | 0cd31d2 |
| [02-part-transitions](steps/phase-6/02-part-transitions.md) | done | 899aa5f |
| [03-visual-ci](steps/phase-6/03-visual-ci.md) | done | f774099 |
| [04-long-eval](steps/phase-6/04-long-eval.md) | done | 29baa98 |
| [05-phase6-gate](steps/phase-6/05-phase6-gate.md) | done | 19ff113 |

## Phase 7 — Fewer round trips

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-nudge](steps/phase-7/01-voice-nudge.md) | done | 1473ee4 |
| [02-playground-new](steps/phase-7/02-playground-new.md) | done | 9ce8834 |
| [03-mcp-render](steps/phase-7/03-mcp-render.md) | done | 182f0cb |
| [04-agent-loop-eval](steps/phase-7/04-agent-loop-eval.md) | done | b42a619 |
| [05-phase7-gate](steps/phase-7/05-phase7-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-7/04-agent-loop-eval — done (b42a619)
- What exists: tools/agent-eval.mjs (OpenRouter tool calling over the MCP server; runs in evals/agent/, table bench/AGENT.md, notes evals/AGENT-NOTES.md)
- Result: 18 runs all built; with frames Haiku/GPT rebuilt in 5 of 6 (builds 6 → 14), 2.3–2.7× cost; Gemini loops to the turn limit. $0.68; total spend $5.81
- Fixed: MCP crashed on `arguments: null` (Gemini); test added · Open: quality with vs without frames is not scored

### phase-7/03-mcp-render — done (182f0cb)
- What exists: MCP `tinyreel_render` {name, lang, fps} → `<name>.mp4` via tools/render.mjs; errors name ffmpeg / playwright-core when missing; tests use a fake `io.render`
- Measured: Chrome CLI 0.58 s a frame (too slow); render.mjs: 8 s scene → MP4 in 14 s here (h264 + aac)
- Decision: D-033

### phase-7/02-playground-new — done (9ce8834)
- What exists: "Copy prompt" (fetches ai/SYSTEM_PROMPT.md from the same site, like the examples: simpler than bundling), help names `part … in=`, `sub=words`; tools/playground-still.mjs (local server + screenshot, fails on errors) in CI
- Found and fixed: the playground did not reuse the gallery's Piper voices (default voice name mismatch); now builtVoice() per language → hello 4.0 → 47.5 KB of sound
- Open: the player's time pill can cover the left end of a long subtitle

