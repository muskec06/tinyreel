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

### phase-6/03-visual-ci — done (f774099)
- What exists: tools/stills-check.mjs (2 frames per gallery scene → 32x18 luma cells, bench/stills.json); CI render job and check.sh (when Chrome exists) run it; `--update` after a wanted change
- Caught the old data-story vs the chart version (mean 12.1, worst 189); same machine: 0
- Decision: D-030 · First CI run (b4d6bc6): fonts differ by mean ≤ 2.1, cell ≤ 105 → tolerance mean 4, cell 160

### phase-6/04-long-eval — done (29baa98)
- What exists: 6 long briefs (evals/prompts-long.jsonl), answers of 6 models in evals/responses-long/; bench/EVAL.md "Long videos in parts"
- Result: Haiku/Sonnet/Opus 5.5, GPT-6.2 Sol, Gemini 3.8 Flash 30/30 valid, 27 clean; Qwen 1/6 (thinking runs out). $1.20; total spend $5.13
- Compiler: an id may be reused in a later part (D-031) · Open: voice overlaps of 0.1 s are the remaining warnings

### phase-6/05-phase6-gate — done (19ff113)
- What exists: docs/reports/2026-12-16-phase-6.md, CHANGELOG/package/CITATION 0.7.0, PROJECT §5 phase 7, docs/steps/phase-7/01..05
- Decision: release (phase-5/04) still waits for the owner and stays last

## Phase 6 — Agent loop

| Step | State | Commit |
| --- | --- | --- |
| [01-mcp-still](steps/phase-6/01-mcp-still.md) | done | 0cd31d2 |
| [02-part-transitions](steps/phase-6/02-part-transitions.md) | done | 899aa5f |
| [03-visual-ci](steps/phase-6/03-visual-ci.md) | done | f774099 |
| [04-long-eval](steps/phase-6/04-long-eval.md) | done | 29baa98 |
| [05-phase6-gate](steps/phase-6/05-phase6-gate.md) | done | 19ff113 |

