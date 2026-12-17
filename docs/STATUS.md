# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-31/02-show-it](steps/phase-31/02-show-it.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30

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
| 31 | A countdown in the gallery | 3 | active |

## Phase 30 — A fresh look

| Step | State | Commit |
| --- | --- | --- |
| [01-eval-v13](steps/phase-30/01-eval-v13.md) | done | 07a90c0 |
| [02-v13-causes](steps/phase-30/02-v13-causes.md) | done, no fix | f206ddb |
| [03-phase30-gate](steps/phase-30/03-phase30-gate.md) | done | 0cdabae |

## Phase 31 — A countdown in the gallery

| Step | State | Commit |
| --- | --- | --- |
| [01-countdown-example](steps/phase-31/01-countdown-example.md) | done | 976f5bd |
| [02-show-it](steps/phase-31/02-show-it.md) | pending | |
| [03-phase31-gate](steps/phase-31/03-phase31-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-31/01-countdown-example — done (976f5bd)
- What exists: examples/countdown.reel (6 s: `count n 0.4s..3.4s 3..1 pop`, tones on the beats, `say +0.5s`), in docs/gallery, stills (19 scenes), bench (452 vs 2,410 tokens, 5.3×) and the README gallery and bench tables.
- Next step will use: `EXAMPLES` in playground/index.html, the examples list in AGENTS.md if any.
- Run: `node bin/tinyreel.js check examples/countdown.reel`. Left: none.

### phase-30/03-phase30-gate — done (0cdabae)
- What exists: report docs/reports/2026-12-17-phase-30.md, 0.31.0, phase-31 step files (a countdown example in the gallery, point agents and the playground at it, gate).
- Next step will use: examples/data-story.reel (count), docs/LANGUAGE.md count/pop, tools/stills-check.mjs, npm run bench. Left: none.

### phase-30/02-v13-causes — done, no fix (f206ddb)
- What exists: evals/NOTES.md v13 causes: 3 voice overlaps at fixed times 0.5–1.1 s early (D-043 case), 2 empty Qwen answers (thinking used the 16,000 tokens), 1 late voice. No compiler fix is right for most.
- Next step will use: v13 numbers for the phase-30 report.
- Decision: none new (D-043 holds). Left: none.
