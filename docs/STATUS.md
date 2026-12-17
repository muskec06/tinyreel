# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-34/02-long-causes](steps/phase-34/02-long-causes.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33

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
| 17 | Edits that follow through | 3 | done |
| 18 | Today's prompt, measured | 3 | done |
| 19 | Shapes on top of words | 3 | done |
| 20 | Covered words, fixed | 3 | done |
| 21 | Agents that keep the scene | 3 | done |
| 22 | The note, checked offline | 3 | done |
| 23 | The note, live | 2 | done |
| 24 | Numbers that count | 3 | done |
| 25 | Counting, measured | 3 | done |
| 26 | Voices that wait their turn | 3 | done |
| 27 | Countdowns in one line | 3 | done |
| 28 | Icons beside words | 3 | done |
| 29 | What still covers text | 3 | done |
| 30 | A fresh look | 3 | done |
| 31 | A countdown in the gallery | 3 | done |
| 32 | Room to answer | 3 | done |
| 33 | Launch texts that stay true | 3 | done |
| 34 | Long videos today | 3 | active |

## Phase 33 — Launch texts that stay true

| Step | State | Commit |
| --- | --- | --- |
| [01-launch-numbers](steps/phase-33/01-launch-numbers.md) | done | 3bb1501 |
| [02-launch-news](steps/phase-33/02-launch-news.md) | done | 6b75ce2 |
| [03-phase33-gate](steps/phase-33/03-phase33-gate.md) | done | 00ab7b6 |

## Phase 34 — Long videos today

| Step | State | Commit |
| --- | --- | --- |
| [01-long-v13](steps/phase-34/01-long-v13.md) | done | 343accf |
| [02-long-causes](steps/phase-34/02-long-causes.md) | pending | |
| [03-phase34-gate](steps/phase-34/03-phase34-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).

## Handoff notes (last 3)

### phase-34/01-long-v13 — done (343accf)
- What exists: long briefs with today's prompt (`--set long --tag v13`, $0.32): valid 15 of 24, clean 13 (phase 6: 19, 17); all answers use parts; Qwen empty in 4 of 6. evals/NOTES.md "Long videos, v13"; spend $13.40.
- Next step will use: the 7 failures there (each a different one-line slip) and the cause counts over all 1,218 saved answers.
- Run: `node tools/eval.mjs --write`. Left: none.

### phase-33/03-phase33-gate — done (00ab7b6)
- What exists: report docs/reports/2026-12-17-phase-33.md, 0.34.0, phase-34 step files (the long briefs with today's prompt, sort what goes wrong, gate).
- Next step will use: tools/eval.mjs `--set long`, evals/responses-long/, evals/NOTES.md "Long videos, wider" (phase 6). Left: none.

### phase-33/02-launch-news — done (6b75ce2)
- What exists: the posts now give the model eval (155 of 160 compile, 74 of 80 clean), the edit eval and `count … pop` (Show HN); r/LocalLLaMA lost its stale "no eval yet". 18 launch numbers are checked; phase-5/04 says so.
- Next step will use: the phase-33 commits for the report. Left: none.
