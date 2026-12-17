# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-44/01-prompt-usage](steps/phase-44/01-prompt-usage.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43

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
| 44 | Room in the prompt | 3 | active |

## Phase 43 — A clean video for platforms

| Step | State | Commit |
| --- | --- | --- |
| [01-render-no-subs](steps/phase-43/01-render-no-subs.md) | done | 5f19086 |
| [02-mcp-no-subs](steps/phase-43/02-mcp-no-subs.md) | done | d874103 |
| [03-phase43-gate](steps/phase-43/03-phase43-gate.md) | done | 9372647 |

## Phase 44 — Room in the prompt

| Step | State | Commit |
| --- | --- | --- |
| [01-prompt-usage](steps/phase-44/01-prompt-usage.md) | pending | |
| [02-eval-v14](steps/phase-44/02-eval-v14.md) | pending | |
| [03-phase44-gate](steps/phase-44/03-phase44-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).

## Handoff notes (last 3)

### phase-43/03-phase43-gate — done (9372647)
- What exists: report docs/reports/2026-12-17-phase-43.md, 0.44.0, phase-44 step files (prompt line usage over saved answers; eval v14 with a trim, cap $0.60; gate).
- Next step will use: ai/SYSTEM_PROMPT.md, evals/ answers for v11 and v13, tools/tokens (prompt count). Left: none.

### phase-43/02-mcp-no-subs — done (d874103)
- What exists: MCP `tinyreel_render` takes `subs: false` (passes `--no-subs`; result says "no drawn subtitles"); the description, AGENTS.md step 6, README's render line and MCP paragraph say when to use it. mcp.test covers it.
- Next step will use: the phase-43 gate. Left: none.

### phase-43/01-render-no-subs — done (5f19086)
- What exists: `tools/render.mjs --no-subs` hides `.sub` groups (MP4 and still), the .vtt is still written ("subtitles only in …"). Fixed on the way: the frame loop hung forever when ffmpeg exited early; input is now marked mjpeg (a 320×180 scale-1 render failed to probe).
- Test: player.test.js renders a scene with a say line using --no-subs and gets the same PNG as the scene without it; the MP4 run writes the .vtt.
- Next step will use: bin/tinyreel-mcp.js render tool (how it calls tools/render.mjs), AGENTS.md step 6. Left: none.
