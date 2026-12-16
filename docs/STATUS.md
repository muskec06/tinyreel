# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-8/01-stagger](steps/phase-8/01-stagger.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7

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
| 7 | Fewer round trips | 5 | done |
| 8 | Even fewer tokens | 5 | active |

## Phase 7 — Fewer round trips

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-nudge](steps/phase-7/01-voice-nudge.md) | done | 1473ee4 |
| [02-playground-new](steps/phase-7/02-playground-new.md) | done | 9ce8834 |
| [03-mcp-render](steps/phase-7/03-mcp-render.md) | done | 182f0cb |
| [04-agent-loop-eval](steps/phase-7/04-agent-loop-eval.md) | done | b42a619 |
| [05-phase7-gate](steps/phase-7/05-phase7-gate.md) | done | ba01bc2 |

## Phase 8 — Even fewer tokens

| Step | State | Commit |
| --- | --- | --- |
| [01-stagger](steps/phase-8/01-stagger.md) | done | 6164767 |
| [02-pill-and-subs](steps/phase-8/02-pill-and-subs.md) | pending | |
| [03-eval-v5](steps/phase-8/03-eval-v5.md) | pending | |
| [04-reference-page](steps/phase-8/04-reference-page.md) | pending | |
| [05-phase8-gate](steps/phase-8/05-phase8-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-8/01-stagger — done (6164767)
- What exists: `kind a,b,c time … stagger=s` expands in src/parse.js (one motion per id; also inside parts and with aliases); test in test/parse.test.js
- Measured: tools/stagger-savings.mjs — 439 saved answers, 175 with repeated lines, 825 lines / 8,080 tokens (3.3 %) saveable
- Prompt: one example in "Style that works" (1,299 tokens; trimmed "Start the next after it", easing default wording)
- Example: request-flow 577 → 514 tokens, SVG byte-identical; bench total 6,367 (5.0×) · Decision: D-034
- Next: phase-8/02 pill-and-subs

### phase-7/05-phase7-gate — done (ba01bc2)
- What exists: docs/reports/2026-12-16-phase-7.md, CHANGELOG/package/CITATION 0.8.0, PROJECT §5 phase 8, docs/steps/phase-8/01..05
- Decision: release (phase-5/04) still waits for the owner and stays last

### phase-7/04-agent-loop-eval — done (b42a619)
- What exists: tools/agent-eval.mjs (OpenRouter tool calling over the MCP server; runs in evals/agent/, table bench/AGENT.md, notes evals/AGENT-NOTES.md)
- Result: 18 runs all built; with frames Haiku/GPT rebuilt in 5 of 6 (builds 6 → 14), 2.3–2.7× cost; Gemini loops to the turn limit. $0.68; total spend $5.81
- Fixed: MCP crashed on `arguments: null` (Gemini); test added · Open: quality with vs without frames is not scored

