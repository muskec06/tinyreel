# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-56/01-sfx-fidelity](steps/phase-56/01-sfx-fidelity.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55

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
| 56 | Effects and music against their source | 3 | active |

## Phase 55 — Voices at 22 kHz

| Step | State | Commit |
| --- | --- | --- |
| [01-rate-option](steps/phase-55/01-rate-option.md) | done | b39567c |
| [02-rate-measure](steps/phase-55/02-rate-measure.md) | done | 6250525 |
| [03-phase55-gate](steps/phase-55/03-phase55-gate.md) | done | 92bb83e |

## Phase 56 — Effects and music against their source

| Step | State | Commit |
| --- | --- | --- |
| [01-sfx-fidelity](steps/phase-56/01-sfx-fidelity.md) | pending | |
| [02-sfx-fix](steps/phase-56/02-sfx-fix.md) | pending | |
| [03-phase56-gate](steps/phase-56/03-phase56-gate.md) | pending | |

## Tried and rejected

- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).

## Handoff notes (last 3)

### phase-55/03-phase55-gate — done (92bb83e)
- What exists: report docs/reports/2026-12-17-phase-55.md, 0.56.0, phase-56 step files (effects and music against their synth source; fix only what is clearly audible; gate).
- Next step will use: src/synth.js (sfx, drums, notes), compile's encodeTrack options per kind, tools/voice-fidelity.mjs `compare`. Left: none.

### phase-55/02-rate-measure — done (6250525)
- What exists: SR = 22050 (D-071), SR_SMALL = 16000 for audio=small; bench/VOICE-FIDELITY.md "Sample rate" table (band error 16.2 → 2.7 dB, 8–11 kHz kept, 11.5 → 15.7 KB/s); gallery re-voiced with Piper at 22,050 Hz (deterministic, svg-check clean).
- Explainers follow the file's rate (46 ms windows, 23 ms apart; spoken line updated); README codec notes, bench table (was stale since phase 53) and KB/s from tools.
- Old 16 kHz files decode as before; voice reuse never crosses rates (key carries |16000).
- Next step will use: the phase-55 gate (report, 0.56.0, phase 56 plan). Open: media/ MP4s on Pages are rebuilt by CI. Left: none.

### phase-55/01-rate-option — done (b39567c)
- What exists: `compile(src, { sr })` and `tinyreel build --sr 22050`; synths render at the rate (`atRate`), `trackToXml(tr, attrs, sr)`, voice/clip loaders get `{ sr }` (readWav(buf, to)), voice reuse keys carry the rate when it is not 16 kHz.
- Default 16 kHz: gallery rebuilds byte-identical. Test: a 22,050 Hz build keeps 440 Hz, length and voice timing.
- Next step will use: `--sr 22050` (and `TINYREEL_REVOICE=1` for the gallery) to measure size and fidelity per scene.
- Decision: no language keyword (say already has rate=; a build value, not a scene value). Playground clips stay 16 kHz.
- Run: `node bin/tinyreel.js build examples/hello.reel --sr 22050 -o /tmp/h.svg`.
