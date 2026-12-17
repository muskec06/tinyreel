# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-58/02-phase58-gate](steps/phase-58/02-phase58-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57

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
| 58 | Sharper attacks, a proposal | 2 | active |

## Phase 57 — Notes and a listening pack

| Step | State | Commit |
| --- | --- | --- |
| [01-notes-setting](steps/phase-57/01-notes-setting.md) | done | 898bea8 |
| [02-listen-pack](steps/phase-57/02-listen-pack.md) | done | 3cfeb59 |
| [03-phase57-gate](steps/phase-57/03-phase57-gate.md) | done | 40c5b9f |

## Phase 58 — Sharper attacks, a proposal

| Step | State | Commit |
| --- | --- | --- |
| [01-short-windows](steps/phase-58/01-short-windows.md) | done | 0ff816e |
| [02-phase58-gate](steps/phase-58/02-phase58-gate.md) | pending | |

## Tried and rejected

- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).

## Handoff notes (last 3)

### phase-58/01-short-windows — done (0ff816e)
- What exists: tools/short-windows.mjs (block switching prototype: `codec`, `attacks`, `earlyEcho`) → bench/SHORT-WINDOWS.md; spec/proposals/short-windows.md (status: proposal); test of exact rebuild and attack detection.
- Result: pre-echo from 30 to 6 ms before an attack falls below −99 dB for every sfx and drum (click −17.6, snare −15.1 today in the prototype's long mode); whole-30 ms click −12.6 → −21.4 dB (rest is inside the masked last 6 ms); bytes the same or fewer; a voice gets 21 short frames, SNR unchanged.
- Next step will use: these numbers for the adopt/reject decision; if adopted, phase 59 changes decodeModel (embedded), the encoder and spec. Left: none.

### phase-57/03-phase57-gate — done (40c5b9f)
- What exists: report docs/reports/2026-12-17-phase-57.md, 0.58.0, phase-58 step files (short windows for attacks, prototyped in tools/; gate decides).
- Next step will use: `mdct` and the decoder in src/codeaudio.js (read only), tools/sfx-fidelity.mjs `measure`, tools/voice-fidelity.mjs `compare`. Left: none.

### phase-57/02-listen-pack — done (3cfeb59)
- What exists: tools/listen.mjs (`writePairs`) → `--wav out/listen` writes 17 source/decoded pairs (+ a Piper voice when TINYREEL_PIPER_MODEL is set) and index.md with band errors; out/ is gitignored; test; README points to it.
- Run: `TINYREEL_PIPER_MODEL=…/en_US-ljspeech-medium.onnx node tools/listen.mjs --wav out/listen`.
- Next step will use: the phase-57 gate. Left: none.
