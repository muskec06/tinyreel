# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-13/04-phase13-gate](steps/phase-13/04-phase13-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12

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
| 12 | Fewer warnings left | 7 | done |
| 13 | Silent mistakes | 4 | active |

## Phase 12 — Fewer warnings left

| Step | State | Commit |
| --- | --- | --- |
| [01-color-chain](steps/phase-12/01-color-chain.md) | done | 4b8dd5f |
| [02-poster-pick](steps/phase-12/02-poster-pick.md) | done | 733a9d8 |
| [02b-show-hide-state](steps/phase-12/02b-show-hide-state.md) | done | a23dbe9 |
| [03-voice-timing](steps/phase-12/03-voice-timing.md) | done | e54928b |
| [03b-op-zero](steps/phase-12/03b-op-zero.md) | done | a9e6a07 |
| [04-eval-v6](steps/phase-12/04-eval-v6.md) | done | 4fc3fac |
| [05-phase12-gate](steps/phase-12/05-phase12-gate.md) | done | 05e1497 |

## Phase 13 — Silent mistakes

| Step | State | Commit |
| --- | --- | --- |
| [01-never-seen](steps/phase-13/01-never-seen.md) | done | ba70ba4 |
| [02-say-after](steps/phase-13/02-say-after.md) | done | b585add |
| [03-eval-v7](steps/phase-13/03-eval-v7.md) | done | f7e2ce2 |
| [04-phase13-gate](steps/phase-13/04-phase13-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-13/03-eval-v7 — done (f7e2ce2)
- What exists: evals/responses/*@v7, EVAL.md, WARNINGS.md, NOTES v7, README eval paragraph (v6 71, v7 72 of 80; total $8.55).
- Result: 0 of 80 answers use `say +`; overlaps 4 → 6 (noise). Gemini hit the $0.25 cap at 19; one answer run again ($0.02). Spend $0.44.
- Open: whether agents use `say +` when fixing an overlap (needs an agent run). Left: none.

### phase-13/02-say-after — done (b585add)
- What exists: `say +0.3s` (parse stores `after`; the compile sound loop sets `at` from the last voice's end, floor = part start) (D-049); overlap warning suggests it; LANGUAGE say block shows it; AGENTS step 4.
- Data: 40 of 83 overlapping voices start at no motion. Prompt 1,297 tokens (cut: easing default, "End before the reel.", "(opacity)").
- Next step will use: eval v7 counts `say +` use and overlaps. Left: none.

### phase-13/01-never-seen — done (ba70ba4)
- What exists: `showing(ast, chains)` per-shape levels; `neverSeen()` warning (kind `never-seen` in warning-counts); `opacityChains()` makes fade/show/hide on one id one timeline (D-048, replaces D-046/D-047); parse marks part transition fades `part: true`.
- Result: never-seen 26 → 4 answers, empty poster 4 → 2; gallery bytes changed (one animation less per fade-in/out shape), stills match. Prompt line 40 rewritten (1,299 tokens).
- Left: none.
