# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-6/05-phase6-gate](steps/phase-6/05-phase6-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md)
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
| [02-part-transitions](steps/phase-6/02-part-transitions.md) | done | 899aa5f |
| [03-visual-ci](steps/phase-6/03-visual-ci.md) | done | f774099 |
| [04-long-eval](steps/phase-6/04-long-eval.md) | done | 29baa98 |
| [05-phase6-gate](steps/phase-6/05-phase6-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-6/04-long-eval — done (29baa98)
- What exists: 6 long briefs (evals/prompts-long.jsonl), answers of 6 models in evals/responses-long/; bench/EVAL.md "Long videos in parts"
- Result: Haiku/Sonnet/Opus 5.5, GPT-6.2 Sol, Gemini 3.8 Flash 30/30 valid, 27 clean; Qwen 1/6 (thinking runs out). $1.20; total spend $5.13
- Compiler: an id may be reused in a later part (D-031) · Open: voice overlaps of 0.1 s are the remaining warnings

### phase-6/03-visual-ci — done (f774099)
- What exists: tools/stills-check.mjs (2 frames per gallery scene → 32x18 luma cells, bench/stills.json); CI render job and check.sh (when Chrome exists) run it; `--update` after a wanted change
- Caught the old data-story vs the chart version (mean 12.1, worst 189); same machine: 0
- Decision: D-030 · First CI run (b4d6bc6): fonts differ by mean ≤ 2.1, cell ≤ 105 → tolerance mean 4, cell 160

### phase-6/02-part-transitions — done (899aa5f)
- What exists: `part 9s name in=fade|slide|wipe` (src/parse.js closePart): fade/slide on the part's top-level shapes, wipe = cover `_partN_wipe` in the bg colour; passwords.reel uses all three
- Prompt 1,299 tokens (trimmed the audio note and the voice-length line); bench 5.0× (passwords now 8.9×, mostly word-highlight CSS)
- Decision: D-029

