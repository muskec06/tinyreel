# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-7/01-voice-nudge](steps/phase-7/01-voice-nudge.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md)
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
| [01-voice-nudge](steps/phase-7/01-voice-nudge.md) | pending | |
| [02-playground-new](steps/phase-7/02-playground-new.md) | pending | |
| [03-mcp-render](steps/phase-7/03-mcp-render.md) | pending | |
| [04-agent-loop-eval](steps/phase-7/04-agent-loop-eval.md) | pending | |
| [05-phase7-gate](steps/phase-7/05-phase7-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-6/05-phase6-gate — done (19ff113)
- What exists: docs/reports/2026-12-16-phase-6.md, CHANGELOG/package/CITATION 0.7.0, PROJECT §5 phase 7, docs/steps/phase-7/01..05
- Decision: release (phase-5/04) still waits for the owner and stays last

### phase-6/04-long-eval — done (29baa98)
- What exists: 6 long briefs (evals/prompts-long.jsonl), answers of 6 models in evals/responses-long/; bench/EVAL.md "Long videos in parts"
- Result: Haiku/Sonnet/Opus 5.5, GPT-6.2 Sol, Gemini 3.8 Flash 30/30 valid, 27 clean; Qwen 1/6 (thinking runs out). $1.20; total spend $5.13
- Compiler: an id may be reused in a later part (D-031) · Open: voice overlaps of 0.1 s are the remaining warnings

### phase-6/03-visual-ci — done (f774099)
- What exists: tools/stills-check.mjs (2 frames per gallery scene → 32x18 luma cells, bench/stills.json); CI render job and check.sh (when Chrome exists) run it; `--update` after a wanted change
- Caught the old data-story vs the chart version (mean 12.1, worst 189); same machine: 0
- Decision: D-030 · First CI run (b4d6bc6): fonts differ by mean ≤ 2.1, cell ≤ 105 → tolerance mean 4, cell 160

