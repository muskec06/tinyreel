# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-12/05-phase12-gate](steps/phase-12/05-phase12-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11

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
| 8 | Even fewer tokens | 5 | done |
| 9 | Share and check | 5 | done |
| 10 | Catch what frames catch | 5 | done |
| 11 | Voices that fit | 5 | done |
| 12 | Fewer warnings left | 5 | active |

## Phase 11 — Voices that fit

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-past-end](steps/phase-11/01-voice-past-end.md) | done | 8a2cc85 |
| [02-overlap-sizes](steps/phase-11/02-overlap-sizes.md) | done (kept 0.5 s) | 721e697 |
| [03-agent-eval-v3](steps/phase-11/03-agent-eval-v3.md) | done | 56830f6 |
| [04-warnings-table](steps/phase-11/04-warnings-table.md) | done | 9f42fe7 |
| [05-phase11-gate](steps/phase-11/05-phase11-gate.md) | done | 2a984c4 |

## Phase 12 — Fewer warnings left

| Step | State | Commit |
| --- | --- | --- |
| [01-color-chain](steps/phase-12/01-color-chain.md) | done | 4b8dd5f |
| [02-poster-pick](steps/phase-12/02-poster-pick.md) | done | 733a9d8 |
| [02b-show-hide-state](steps/phase-12/02b-show-hide-state.md) | done | a23dbe9 |
| [03-voice-timing](steps/phase-12/03-voice-timing.md) | done | e54928b |
| [03b-op-zero](steps/phase-12/03b-op-zero.md) | done | a9e6a07 |
| [04-eval-v6](steps/phase-12/04-eval-v6.md) | done | 4fc3fac |
| [05-phase12-gate](steps/phase-12/05-phase12-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-12/04-eval-v6 — done (4fc3fac)
- What exists: evals/responses/*@v6 (4 models × 20), bench/EVAL.md and WARNINGS.md regenerated, NOTES v6, README eval paragraph (three silent traps, v6 72/80, total $8.11).
- Result: v6 72 of 80 clean vs v5 re-scored 70; tokens 423 → 426 (noise). Spend $0.46. Left: none.

### phase-12/03b-op-zero — done (a9e6a07)
- What exists: compileOnce drops `op=0` from a shape that its own fade-in, show or pulse brings in, with a note (D-047). 100 shapes in 28 of 487 answers were invisible; empty-poster answers 5 → 4.
- Gallery byte-identical. Left: none.

### phase-12/03-voice-timing — done (e54928b)
- What exists: `voiceTimes(r)` (src/compile.js, exported); `compile()` returns `voices` [{ln,t0,t1,part?}] part-local; CLI build, MCP build and check print `voice times: line 3 0.50–4.04 s · …` only when a voice warning fires.
- AGENTS.md step 4 mentions it. Test in test/mcp.test.js. Left: none.
