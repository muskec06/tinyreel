# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-25/02-stacked-warning](steps/phase-25/02-stacked-warning.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24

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
| 25 | Counting, measured | 3 | active |

## Phase 24 — Numbers that count

| Step | State | Commit |
| --- | --- | --- |
| [01-counter-count](steps/phase-24/01-counter-count.md) | done | 0ae2f3f |
| [02-count-motion](steps/phase-24/02-count-motion.md) | done | 960acb3 |
| [03-phase24-gate](steps/phase-24/03-phase24-gate.md) | done | 915a8bf |

## Phase 25 — Counting, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-eval-v10](steps/phase-25/01-eval-v10.md) | done | 9978770 |
| [02-stacked-warning](steps/phase-25/02-stacked-warning.md) | pending | |
| [03-phase25-gate](steps/phase-25/03-phase25-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-25/01-eval-v10 — done (9978770)
- What exists: evals/responses/*@v10 (80), bench/EVAL.md, evals/NOTES.md "v10", docs/MODELS.md on v10, README v10 numbers; tools/counter-count.mjs fixed (scale, parts).
- Result: clean 65 of 80 (v9 71; Gemini 18 → 12, its usual range); `count` in all 4 progress answers (2,167 → 850 tokens), countdowns still stacked. Spend $0.43.
- Correction: "10 answers show two numbers at once" (phase 24) was a tool error; it is 0, and covered-text already warns on stacked texts that show at once → 02 has no case.
- Next step will use: 02 skipped with these counts. Left: none.

### phase-24/03-phase24-gate — done (915a8bf)
- What exists: report docs/reports/2026-12-17-phase-24.md, 0.25.0, phase-25 step files (eval v10, stacked-text warning, gate); launch texts carry the refreshed bench numbers.
- Next step will use: tools/eval.mjs (`--live --tag v10`), tools/counter-count.mjs, tools/models-page.mjs `TAG`. Left: none.

### phase-24/02-count-motion — done (960acb3)
- What exists: `count id t0..t1 a..b [step=]` (`countMotion()` in src/compile.js: values as stacked tspans under a one-line clip, one steps() keyframe), prompt row (1,297 tokens), LANGUAGE.md section, playground help, data-story "+100%", test, D-058.
- Result: one line replaces 74 answers' stacks of texts (3.2 % of answer tokens).
- Next step will use: phase report; a later eval (live) would show whether models use `count`. Open: stacked texts at one place still not warned. Left: none.
