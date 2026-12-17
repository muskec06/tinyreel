# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-70/02-player-fix](steps/phase-70/02-player-fix.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69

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
| 45 | A smaller player | 3 | done |
| 46 | Smaller voices | 3 | done |
| 47 | No silent narration | 3 | done |
| 48 | One voice per language | 2 | done |
| 49 | Narration you can hear | 2 | done |
| 50 | The first screen | 2 | done |
| 51 | Where voice bytes go | 2 | done |
| 52 | A compact frame form, measured | 2 | done |
| 53 | Voice fidelity | 4 | done |
| 54 | Above 8 kHz, measured | 3 | done |
| 55 | Voices at 22 kHz | 3 | done |
| 56 | Effects and music against their source | 3 | done |
| 57 | Notes and a listening pack | 3 | done |
| 58 | Sharper attacks, a proposal | 2 | done |
| 59 | Short windows in the format | 3 | done |
| 60 | A fair band error | 3 | done |
| 61 | Faster decoding | 2 | done |
| 62 | Faster encoding and a sound showcase | 3 | done |
| 63 | A listening page | 2 | done |
| 64 | Loudness across scenes | 3 | done |
| 65 | The sound, on one page | 2 | done |
| 66 | A fifth explainer, attacks | 2 | done |
| 67 | The first screen, sound | 2 | done |
| 68 | Even voices | 2 | done |
| 69 | Parts as chapters | 2 | done |
| 70 | Player cost per frame | 3 | active |

## Phase 69 — Parts as chapters

| Step | State | Commit |
| --- | --- | --- |
| [01-chapters](steps/phase-69/01-chapters.md) | done | 72b8e3a |
| [02-phase69-gate](steps/phase-69/02-phase69-gate.md) | done | ddcf32b |

## Phase 70 — Player cost per frame

| Step | State | Commit |
| --- | --- | --- |
| [01-player-cost](steps/phase-70/01-player-cost.md) | done | 4eb5fd1 |
| [02-player-fix](steps/phase-70/02-player-fix.md) | pending | |
| [03-phase70-gate](steps/phase-70/03-phase70-gate.md) | pending | |

## Tried and rejected

- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).

## Handoff notes (last 3)

### phase-70/01-player-cost — done (4eb5fd1)
- What exists: tools/player-cost.mjs (`run(rate, files)`; Chromium, CDP CPU throttling 4×, 120 seeks from the poster), bench/PLAYER-COST.md.
- Numbers: seek median 0.1–1.4 ms, 95 % at most 2.0 ms (passwords, 174 animations; banner 82: 1.2 ms); frames 16.7 ms median and 95 % in every scene.
- Next step will use: this table: every scene is far under the 4 ms bar, so 02 records why the player stays as it is. Left: none.

### phase-69/02-phase69-gate — done (ddcf32b)
- What exists: report docs/reports/2026-12-17-phase-69.md, 0.70.0, phase-70 step files (player cost per frame: measure, fix or record; gate).
- Next step will use: src/runtime.js (`anims`, `tick`, `seek`), test/player.test.js (how Chromium is found), playwright CDP throttling. Left: none.

### phase-69/01-chapters — done (72b8e3a)
- What exists: `data-parts="t name|…"` on the root of a scene in parts (src/compile.js); player ticks + PageUp/PageDown (src/runtime.js, aria-keyshortcuts); `toChapters` (src/vtt.js), `tinyreel vtt --chapters`, tools/render.mjs writes out.chapters.vtt beside the MP4. Docs: LANGUAGE.md parts, README keyboard sentence.
- Numbers: player 10.5 → 11.0 KB (+0.47, within the step's +0.5); README and launch posts say "11 KB player" (checked). Tests 110.
- Left: none.
