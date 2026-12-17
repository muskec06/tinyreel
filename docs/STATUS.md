# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-29/02-covers-fix](steps/phase-29/02-covers-fix.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28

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
| 29 | What still covers text | 3 | active |

## Phase 28 — Icons beside words

| Step | State | Commit |
| --- | --- | --- |
| [01-icon-text-count](steps/phase-28/01-icon-text-count.md) | done | 8f60c92 |
| [02-icon-text-fix](steps/phase-28/02-icon-text-fix.md) | done | ca0a86a |
| [03-phase28-gate](steps/phase-28/03-phase28-gate.md) | done | 721a31e |

## Phase 29 — What still covers text

| Step | State | Commit |
| --- | --- | --- |
| [01-covers-causes](steps/phase-29/01-covers-causes.md) | done | a2a40b3 |
| [02-covers-fix](steps/phase-29/02-covers-fix.md) | pending | |
| [03-phase29-gate](steps/phase-29/03-phase29-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-29/01-covers-causes — done (a2a40b3)
- What exists: tools/covers-causes.mjs (covers warnings by cause), evals/OVERLAP-NOTES.md "What is left": 70 warnings in 42 answers; largest group icon on centred text inside one moving parent (22 in 19).
- Next step will use: `besideIcon()` in src/compile.js: let the fix through when icon and text move only with the same parents (21 of 25 stay inside).
- Run: `node tools/covers-causes.mjs [--list icon-centred-in-moving-parent]`. Left: none.

### phase-28/03-phase28-gate — done (721a31e)
- What exists: report docs/reports/2026-12-17-phase-28.md, 0.29.0, phase-29 step files (sort the covers-text answers left by cause, fix the largest group only if right, gate).
- Next step will use: `coverText(..., found)` in src/compile.js, tools/reanchor-count.mjs and tools/overlap-causes.mjs patterns, `answers()` in tools/warning-counts.mjs. Left: none.

### phase-28/02-icon-text-fix — done (ca0a86a)
- What exists: compile.js `besideIcon()`: an icon on a centred text moves the text beside it (start after / end before) with a note; skipped when either moves or it would leave frame/parent. covers-text answers 78 → 42.
- Next step will use: bench/WARNINGS.md, evals/OVERLAP-NOTES.md "Re-anchor" for the phase-28 report.
- Run: `node --test test/compile.test.js` · `node tools/warning-counts.mjs --check`
- Decision: D-062. Gallery and stills unchanged.
- Open: texts laid over texts stay a warning. Left: none.
