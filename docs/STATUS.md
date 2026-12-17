# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-45/02-player-numbers](steps/phase-45/02-player-numbers.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44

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
| 39 | Calm by request | 3 | done |
| 40 | Captions travel | 3 | done |
| 41 | Agents hand over captions | 3 | done |
| 42 | Captions in the playground | 3 | done |
| 43 | A clean video for platforms | 3 | done |
| 44 | Room in the prompt | 3 | done |
| 45 | A smaller player | 3 | active |

## Phase 44 — Room in the prompt

| Step | State | Commit |
| --- | --- | --- |
| [01-prompt-usage](steps/phase-44/01-prompt-usage.md) | done | 5568c13 |
| [02-eval-v14](steps/phase-44/02-eval-v14.md) | done | 130c11d |
| [03-phase44-gate](steps/phase-44/03-phase44-gate.md) | done | 29e8ca3 |

## Phase 45 — A smaller player

| Step | State | Commit |
| --- | --- | --- |
| [01-player-strip](steps/phase-45/01-player-strip.md) | done | 1aad862 |
| [02-player-numbers](steps/phase-45/02-player-numbers.md) | pending | |
| [03-phase45-gate](steps/phase-45/03-phase45-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).

## Handoff notes (last 3)

### phase-45/01-player-strip — done (1aad862)
- What exists: `runtimeSource()` embeds attachPlayer/decodeModel/domToModel through `lean()` (no comment-only lines, no indentation): player 8.3 → 7.5 KB per SVG; gallery rebuilt; player, playground and compile tests pass. A test keeps template literals on one line each.
- README and launch posts now say "7 KB player" (readme-numbers already checked it; it now picks "A"/"An"). Next step will use: tools/readme-numbers.mjs, bench/ for any other player-size mention. Left: none.

### phase-44/03-phase44-gate — done (29e8ca3)
- What exists: report docs/reports/2026-12-17-phase-44.md, 0.45.0, phase-45 step files (embed the player without comments and indentation; its size checked in README; gate).
- Next step will use: src/runtime.js `runtimeSource()`, test/player.test.js, `tinyreel stats` (player KB). Left: none.

### phase-44/02-eval-v14 — done (130c11d)
- What exists: answers in evals/responses/*@v14 ($0.41; spend $14.04). v14 = the trim (tables as lists, 1,234 tokens): 71/80 clean (Haiku 19, Gemini 16, GPT 18, Qwen 18) vs v13 74 → not kept; ai/SYSTEM_PROMPT.md unchanged (1,298).
- Decision: D-067. README eval line, NOTES "v14", bench/PROMPT-USAGE.md, Tried and rejected updated; README all-answer counts now over 1,251 answers.
- Next step will use: the phase-44 gate. Open: room for a new language line still has to come from cutting a feature. Left: none.
