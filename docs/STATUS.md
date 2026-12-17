# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-53/03-phase53-gate](steps/phase-53/03-phase53-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52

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
| 53 | Voice fidelity | 4 | active |

## Phase 52 — A compact frame form, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-compact-frames](steps/phase-52/01-compact-frames.md) | done | 835aba4 |
| [02-phase52-gate](steps/phase-52/02-phase52-gate.md) | done | f04c25b |

## Phase 53 — Voice fidelity

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-fidelity](steps/phase-53/01-voice-fidelity.md) | done | a5b818e |
| [02-voice-noise-every-frame](steps/phase-53/02-voice-noise-every-frame.md) | done | 38ed5bd |
| [02b-voice-coefficients](steps/phase-53/02b-voice-coefficients.md) | done | d9617f8 |
| [03-phase53-gate](steps/phase-53/03-phase53-gate.md) | pending | |

## Tried and rejected

- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).
- Capping model thinking in live evals: Qwen 18 → 14 clean for 2 empty answers back (D-064).
- The prompt's tables as lists (64 tokens shorter): v14 71 of 80 clean against 72–74, answers longer (D-067).
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).

## Handoff notes (last 3)

### phase-53/02b-voice-coefficients — done (d9617f8)
- What exists: `VOICE = { kMax: 64, relDb: -45, knot: 1 }` in src/codeaudio.js for say tracks unless audio=small (D-070); gallery re-voiced, explainers regenerated, stills updated, build deterministic. Sweep (fresh Piper, noise every frame): 0–4 kHz left to noise 28: 5.6 %, 48: 3.6, 64: 2.9, 96: 2.2, 128: 1.9; segSNR 9.8 / 12.0 / 13.1 / 14.5 / 15.3 dB; bytes 8.0 / 10.2 / 11.8 / 15.0 / 17.9 KB/s.
- bench/VOICE-FIDELITY.md "as built": SNR 12.4 dB, band error 2.37 dB, pauses −49 → −47 dBFS; bench/QUALITY.md has a "voice as built" row, which README's "13 KB per second" now reads. Listen: out/listen/hello-*.wav.
- Next step will use: the phase-53 gate. Left: none.

### phase-53/02-voice-noise-every-frame — done (38ed5bd)
- What exists: explainer reels regenerated from the new hello voice (tools/explainers.mjs), stills updated. Compile encodes say tracks with `knot: 1` (noise level every frame); tools/build-gallery.mjs `TINYREEL_REVOICE=1` speaks every line again; gallery re-voiced with Piper (en LJSpeech, de Thorsten) and espeak-ng (tr); a plain rebuild is byte-identical. bench/VOICE-FIDELITY.md "as built": band error 3.1 dB, pauses −49 → −47 dBFS; bench/QUALITY.md voice row uses knot 1; README/Show HN "about 9 KB per second" (was 6; checked by readme-numbers).
- Listen: out/listen/hello-original.wav vs hello-before.wav vs hello-as-built.wav (not committed).
- Next step will use: 02b (more coefficients, the owner asked to check). Left: none.

### phase-53/01-voice-fidelity — done (a5b818e)
- What exists: tools/voice-fidelity.mjs → bench/VOICE-FIDELITY.md (Piper originals with 0.4 s silence, 5 encodings). As built: SNR 9.8 dB, band error 6.6 dB, silence −178 → −117 dBFS (nothing audible added), pauses −48 → −39 dBFS (noise fill smeared into gaps), 4–8 kHz −1.3 dB (no hiss). Noise level every frame: error 3.1 dB, pauses −46; +44 % bytes (vf2 sweep in the handoff chat). WAVs: out/listen (not committed).
- Decision: D-069 (compact frames not adopted). Phase 53 re-planned from the owner's note.
- Next step will use: src/compile.js line ~675 (`knot: 1` for sfx/drums), tools/build-gallery.mjs reuse (needs a re-voice switch). Left: none.
