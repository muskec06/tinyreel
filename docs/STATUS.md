# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-60/01-fair-band-error](steps/phase-60/01-fair-band-error.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59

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
| 60 | A fair band error | 3 | active |

## Phase 59 — Short windows in the format

| Step | State | Commit |
| --- | --- | --- |
| [01-short-decode](steps/phase-59/01-short-decode.md) | done | 64da125 |
| [02-short-encode](steps/phase-59/02-short-encode.md) | done | d05da4e |
| [03-phase59-gate](steps/phase-59/03-phase59-gate.md) | done | 8f15908 |

## Phase 60 — A fair band error

| Step | State | Commit |
| --- | --- | --- |
| [01-fair-band-error](steps/phase-60/01-fair-band-error.md) | pending | |
| [02-tonal-short](steps/phase-60/02-tonal-short.md) | pending | |
| [03-phase60-gate](steps/phase-60/03-phase60-gate.md) | pending | |

## Tried and rejected

- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).

## Handoff notes (last 3)

### phase-59/03-phase59-gate — done (8f15908)
- What exists: report docs/reports/2026-12-17-phase-59.md, 0.60.0, phase-60 step files (fair band error; short frames for tone/notes only if it helps; gate).
- Next step will use: `bandError` in tools/quality.mjs and every tool importing it (grep -l bandError tools/). Left: none.

### phase-59/02-short-encode — done (d05da4e)
- What exists: `encodeTrack` codes attack frames short (`attackFrames`, `SHORT = 8`, start/stop windows on neighbours, 2 × kMax, per-block offsets, noise from the loudest block scaled per block in the decoder); `short: false` for tone and notes (D-075); spec v0.2 encoder and noise rules; tests.
- Gallery re-voiced with Piper (voices needed re-encoding to get short frames), deterministic, svg-check clean; explainers draw long frames only.
- Numbers: click pre-echo −11.8 → −24.0 dB, snare −10.9 → −25.3, kick −24.9 → −38.7; voices SNR 12.2 → 13.0 dB; voice text 17 → 18 KB/s.
- Next step will use: the phase-59 gate. Left: none.

### phase-59/01-short-decode — done (64da125)
- What exists: format v0.2 (spec/CODEAUDIO.md): `<cosine short="8" gainOffsetDb="a,…,h">`; `xmlToModel`/`domToModel` keep `short`/`offs`; `decodeModel` plays short blocks (hop 64) with start/stop windows on long neighbours and maps noise bands to short coefficients; `trackToXml` writes them.
- Checked: every gallery file decodes to the same samples as before (md5 of the PCM); tests: matches tools/short-windows.mjs `rebuild`, XML round trip, domToModel = xmlToModel. Player 7.5 → about 8.6 KB (README "9 KB").
- Next step will use: `attacks` from tools/short-windows.mjs moved into encodeTrack; residual per short block for the noise bands. Left: none.
