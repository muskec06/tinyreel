# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-36/02-covers-where](steps/phase-36/02-covers-where.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35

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
| 34 | Long videos today | 3 | done |
| 35 | One round of repair | 3 | done |
| 36 | Warnings that say where | 3 | active |

## Phase 35 — One round of repair

| Step | State | Commit |
| --- | --- | --- |
| [01-repair-eval](steps/phase-35/01-repair-eval.md) | done | eec2867 |
| [02-repair-numbers](steps/phase-35/02-repair-numbers.md) | done | 527e708 |
| [03-phase35-gate](steps/phase-35/03-phase35-gate.md) | done | cce3846 |

## Phase 36 — Warnings that say where

| Step | State | Commit |
| --- | --- | --- |
| [01-covers-baseline](steps/phase-36/01-covers-baseline.md) | done | 0e2190a |
| [02-covers-where](steps/phase-36/02-covers-where.md) | pending | |
| [03-phase36-gate](steps/phase-36/03-phase36-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).

## Handoff notes (last 3)

### phase-36/01-covers-baseline — done (0e2190a)
- What exists: tools/repair-eval.mjs `--covers N --label L` (answers in evals/repair/covers/); today's message fixes 12 of 12 covered-text answers in one round, content kept, $0.055. evals/NOTES.md "Covered text, repaired".
- Next step will use: that 12 of 12 is the ceiling, so a message that names a place cannot fix more on these.
- Run: `node tools/repair-eval.mjs --covers 12 --label today`. Left: none.

### phase-35/03-phase35-gate — done (cce3846)
- What exists: report docs/reports/2026-12-17-phase-35.md, 0.36.0, phase-36 step files (repair rate of covered texts today, then a warning that names a free place, kept only if it fixes more, gate).
- Next step will use: tools/repair-eval.mjs (`feedback()`, request code), `coverText()` in src/compile.js, tools/covers-causes.mjs. Left: none.

### phase-35/02-repair-numbers — done (527e708)
- What exists: README (after the MODELS link) and docs/launch/show-hn.md give the repair result; readme-numbers checks both from bench/REPAIR.md. evals/NOTES.md "Repair (v13)" says what the two Gemini scenes still warn about.
- Next step will use: the phase-35 commits for the report. Left: none.
