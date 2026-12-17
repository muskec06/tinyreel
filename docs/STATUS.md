# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-26/03-phase26-gate](steps/phase-26/03-phase26-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25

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
| 26 | Voices that wait their turn | 3 | active |

## Phase 25 — Counting, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-eval-v10](steps/phase-25/01-eval-v10.md) | done | 9978770 |
| [02-stacked-warning](steps/phase-25/02-stacked-warning.md) | skipped | 0494d25 |
| [03-phase25-gate](steps/phase-25/03-phase25-gate.md) | done | 2a962fc |

## Phase 26 — Voices that wait their turn

| Step | State | Commit |
| --- | --- | --- |
| [01-overlap-causes](steps/phase-26/01-overlap-causes.md) | done | 9884892 |
| [02-overlap-fix](steps/phase-26/02-overlap-fix.md) | done | d2dd7e2 |
| [03-phase26-gate](steps/phase-26/03-phase26-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-26/02-overlap-fix — done (d2dd7e2)
- What exists: prompt style line + two-voice example with `say +0.3s` (1,298 tokens), `LATE_CHAIN` 5 s for a last `say +…` voice (src/compile.js), parse error for backward spans, pulse span error, tests, D-060, eval v11 (80), MODELS.md on v11.
- Result: `say +` 0 → 13 answers, overlapping answers 5 → 3, clean 65 → 69 of 80. Spend $0.46.
- Next step will use: evals/NOTES.md v10/v11 for the report. Left: none.

### phase-26/01-overlap-causes — done (9884892)
- What exists: tools/overlap-causes.mjs (`causes()`), evals/VOICE-NOTES.md.
- Result: 115 overlaps in 76 answers; 100 % absolute times (`say +` never overlaps), 97 % left less than 0.4 s a word (median 70 % of it); a motion starts with the late voice in 34 %.
- Next step will use: ai/SYSTEM_PROMPT.md (1,297 tokens; style line and example), tools/eval.mjs v11 (cap $0.5). Left: none.

### phase-25/03-phase25-gate — done (2a962fc)
- What exists: report docs/reports/2026-12-17-phase-25.md, 0.26.0, phase-26 step files (voice-overlap causes, one fix if it covers most, gate).
- Next step will use: bench/WARNINGS.md (voice-overlap), tools/warning-counts.mjs `answers()`, src/compile.js voice timing (D-043). Left: none.
