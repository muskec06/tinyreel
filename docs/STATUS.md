# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-6/02-part-transitions](steps/phase-6/02-part-transitions.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner)

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | done |
| 5 | Longer videos | 5 | done (04 owner) |
| 6 | Agent loop | 5 | active |

## Phase 5 — Longer videos

| Step | State | Commit |
| --- | --- | --- |
| [01-parts](steps/phase-5/01-parts.md) | done | 2993858 |
| [02-chart](steps/phase-5/02-chart.md) | done | 5c3667f |
| [03-word-highlight](steps/phase-5/03-word-highlight.md) | done | 8e66f83 |
| [04-release](steps/phase-5/04-release.md) | pending (owner, last) | |
| [05-phase5-gate](steps/phase-5/05-phase5-gate.md) | done | 01a7615 |

## Phase 6 — Agent loop

| Step | State | Commit |
| --- | --- | --- |
| [01-mcp-still](steps/phase-6/01-mcp-still.md) | done | 0cd31d2 |
| [02-part-transitions](steps/phase-6/02-part-transitions.md) | pending | |
| [03-visual-ci](steps/phase-6/03-visual-ci.md) | pending | |
| [04-long-eval](steps/phase-6/04-long-eval.md) | pending | |
| [05-phase6-gate](steps/phase-6/05-phase6-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-6/01-mcp-still — done (0cd31d2)
- What exists: MCP tool `tinyreel_still` {name, t, lang} → PNG image content + `<name>.<t>s.png` in TINYREEL_OUT; Chrome found via CHROME_PATH or common paths; tests use a fake `io.still`
- tools/mcp-demo.mjs sends frames to the model as user images: Haiku 5.5 looked at 2 frames, fixed a dot path and labels, rebuilt (6 turns, $0.007; spend total $3.93)
- Decision: D-028 · Run: `NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs out/demo`
- Fixed: Pages failed at 3389396 (gallery built before the subtitle hand-over); gallery rebuilt, and check.sh now fails on a stale gallery

### phase-5/05-phase5-gate — done (01a7615)
- What exists: docs/reports/2026-12-16-phase-5.md, CHANGELOG/package/CITATION 0.6.0, PROJECT §5 phase 6, docs/steps/phase-6/01..05
- Decision: 5/04 release stays open for the owner and stays last; phase 6 starts meanwhile

### phase-5/03-word-highlight — done (8e66f83)
- What exists: `sub=words` / `sub=dark,words` (syllable timing, step-end fill keyframe per word, ~300 B/s in `npm run bench`); subtitles wider than the frame wrap; a subtitle ends when the next starts; passwords.reel uses words
- Prompt 1,299 tokens; v4 check with Qwen 3.8 Flash: 19/20 valid, 18 clean (v3 20/20; the miss ran out of thinking tokens). Spend total $3.92
- README headline 4.8× (nine scenes, bench) and launch drafts refreshed · Decision: D-027 · Old gallery SVGs unchanged

