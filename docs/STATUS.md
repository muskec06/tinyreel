# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-17/03-phase17-gate](steps/phase-17/03-phase17-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16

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
| 13 | Silent mistakes | 4 | done |
| 14 | Fixes in the loop | 3 | done |
| 15 | Show what models make | 3 | done |
| 16 | Edits, measured | 3 | done |
| 17 | Edits that follow through | 3 | active |

## Phase 16 — Edits, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-edit-eval](steps/phase-16/01-edit-eval.md) | done | 183cd09 |
| [02-edit-showcase](steps/phase-16/02-edit-showcase.md) | done | 87969db |
| [03-phase16-gate](steps/phase-16/03-phase16-gate.md) | done | b95e21d |

## Phase 17 — Edits that follow through

| Step | State | Commit |
| --- | --- | --- |
| [01-edit-judge](steps/phase-17/01-edit-judge.md) | done | 301251f |
| [02-follow-fix](steps/phase-17/02-follow-fix.md) | done | 98318d4 |
| [03-phase17-gate](steps/phase-17/03-phase17-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-17/02-follow-fix — done (98318d4)
- What exists: chart `trend=` (src/parse.js `chartParts`, D-051), draw on dashed shapes via mask (src/compile.js `render`, D-052), tools/svg-check.mjs (`repeatedAttribute`, check.sh, CI), frozen edit bases evals/edit-bases/, cases trend-q5/trend-orange, prompt 1,299 tokens.
- Result: trend-q5 judged 5,5,5,5 (data-q5 was 2,2,2,3). 18 saved scenes that never opened now do. Spend $9.36.
- Next step will use: bench/EDIT.md, evals/EDIT-NOTES.md for the report. Left: none.

### phase-17/01-edit-judge — done (301251f)
- What exists: tools/edit-judge.mjs (Sonnet 5.5, 4 frames, `follow` 1–5 + cause), evals/edits/*/<id>.judge.json, judge columns and causes in bench/EDIT.md (edit-eval `scoreAll()` reads them), notes by hand in evals/EDIT-NOTES.md.
- Result: 32/48 score 5, 8 ≤ 3: data-q5 arrow by fixed points (4, all models), flow-voice case contradicts its scene (3, my case), stale "three languages" (1).
- Next step will use: the data-q5 answers, src/compile.js chart layout. Open: flow-voice request could be reworded (would need new answers).
- Left: none.

### phase-16/03-phase16-gate — done (b95e21d)
- What exists: report docs/reports/2026-12-17-phase-16.md, 0.17.0, phase-17 step files (edit judge, follow-up fix if one cause dominates, gate).
- Next step will use: tools/agent-judge.mjs (vision call, cost), tools/poster-stills.mjs, tools/edit-eval.mjs `scoreAll()`, evals/edits/.
- Left: none.
