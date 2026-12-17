# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-52/02-phase52-gate](steps/phase-52/02-phase52-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51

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
| 52 | A compact frame form, measured | 2 | active |

## Phase 51 — Where voice bytes go

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-bytes](steps/phase-51/01-voice-bytes.md) | done | 50eb9b8 |
| [02-phase51-gate](steps/phase-51/02-phase51-gate.md) | done | 836073c |

## Phase 52 — A compact frame form, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-compact-frames](steps/phase-52/01-compact-frames.md) | done | 835aba4 |
| [02-phase52-gate](steps/phase-52/02-phase52-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).

## Handoff notes (last 3)

### phase-52/01-compact-frames — done (835aba4)
- What exists: tools/compact-frames.mjs (writer + reader, tools only) → bench/COMPACT-FRAMES.md: gallery voice track text 743,802 → 571,411 bytes (−23.2 %), 45 of 45 tracks read back to the same model. spec/proposals/compact-frames.md: the form (`<g d>`, `<c o b [f]>`, `<n l h k>`, frames written only after gaps), `form="2"` for compatibility. Test in eval.test.js.
- Open (owner): adopt it as a second form? It touches the spec and every player.
- Next step will use: the phase-52 gate. Left: none.

### phase-51/02-phase51-gate — done (836073c)
- What exists: report docs/reports/2026-12-17-phase-51.md, 0.52.0, phase-52 step files (measure a compact frame form with a tools-only writer/reader; a proposal for the owner; gate).
- Next step will use: tools/voice-bytes.mjs, src/codeaudio.js `xmlToModel`/`trackToXml`, spec/CODEAUDIO.md "Elements". Left: none.

### phase-51/01-voice-bytes — done (50eb9b8)
- What exists: tools/voice-bytes.mjs → bench/VOICE-BYTES.md (19 SVGs, 733 KB voice text): cosine markup 24.6 %, values 21.5 %, run starts 17.5 %, bands 16.6 %, commas 11.0 %; 58 % of kept coefficients below 1 kHz. Test: every byte lands in one part.
- For the gate: no part reaches the 30 % bar set in the plan; the largest (markup: `at` per frame is implied by its group, long tag names) has an obvious cheaper form, worth about a fifth of voice bytes: an owner-level format question, not planned.
- Next step will use: the phase-51 gate. Left: none.
