# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-39/01-reduced-motion](steps/phase-39/01-reduced-motion.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38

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
| 36 | Warnings that say where | 3 | done |
| 37 | Write, check, fix | 3 | done |
| 38 | Readable without eyes | 3 | done |
| 39 | Calm by request | 3 | active |

## Phase 38 — Readable without eyes

| Step | State | Commit |
| --- | --- | --- |
| [01-svg-title](steps/phase-38/01-svg-title.md) | done | 5304476 |
| [02-player-keys](steps/phase-38/02-player-keys.md) | done | 587f140 |
| [03-phase38-gate](steps/phase-38/03-phase38-gate.md) | done | 79a3ee1 |

## Phase 39 — Calm by request

| Step | State | Commit |
| --- | --- | --- |
| [01-reduced-motion](steps/phase-39/01-reduced-motion.md) | pending | |
| [02-svg-check-a11y](steps/phase-39/02-svg-check-a11y.md) | pending | |
| [03-phase39-gate](steps/phase-39/03-phase39-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).

## Handoff notes (last 3)

### phase-38/03-phase38-gate — done (79a3ee1)
- What exists: report docs/reports/2026-12-17-phase-38.md, 0.39.0, phase-39 step files (previews hold still under reduced motion; svg-check keeps the gallery named and described; gate).
- Next step will use: `opts.preview` in src/compile.js (the `base` CSS), tools/svg-check.mjs. Left: none.

### phase-38/02-player-keys — done (587f140)
- What exists: attachPlayer: Space/Enter play-pause, Left/Right seek 2 s (restarting sound when playing), `aria-roledescription="video"`, `aria-keyshortcuts`; test/player.test.js in headless Chrome (skips without one). Player still 8 KB; gallery and bench rows rebuilt (+0.5 KB).
- Decision: no separate button role: inside `role="img"` children are hidden from screen readers, so the root carries the name (title), the role description and the keys.
- Left: none.

### phase-38/01-svg-title — done (5304476)
- What exists: root `<svg role="img" aria-labelledby=…>` with `<title id="tinyreel.title">` (reel `title=`, else the first text line, else "tinyreel scene") and `<desc id="tinyreel.desc">` (say lines in time order, after `--lang`). Ids use a dot, which scene ids cannot. Gallery rebuilt, bench rows +0.2 KB.
- Decision: the first text line in source order, not the first one shown (simpler, same in nearly every scene). Next step will use: `attachPlayer` keydown in src/runtime.js (Space works already).
- Run: `node --test test/compile.test.js`. Open: one `npm test` run had 1 failure that did not repeat (76/76 after). Left: none.
