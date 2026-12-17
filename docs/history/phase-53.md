# Phase-53 handoffs

### phase-53/01-voice-fidelity — done (a5b818e)
- What exists: tools/voice-fidelity.mjs → bench/VOICE-FIDELITY.md (Piper originals with 0.4 s silence, 5 encodings). As built: SNR 9.8 dB, band error 6.6 dB, silence −178 → −117 dBFS (nothing audible added), pauses −48 → −39 dBFS (noise fill smeared into gaps), 4–8 kHz −1.3 dB (no hiss). Noise level every frame: error 3.1 dB, pauses −46; +44 % bytes (vf2 sweep in the handoff chat). WAVs: out/listen (not committed).
- Decision: D-069 (compact frames not adopted). Phase 53 re-planned from the owner's note.
- Next step will use: src/compile.js line ~675 (`knot: 1` for sfx/drums), tools/build-gallery.mjs reuse (needs a re-voice switch). Left: none.

### phase-53/02-voice-noise-every-frame — done (38ed5bd)
- What exists: explainer reels regenerated from the new hello voice (tools/explainers.mjs), stills updated. Compile encodes say tracks with `knot: 1` (noise level every frame); tools/build-gallery.mjs `TINYREEL_REVOICE=1` speaks every line again; gallery re-voiced with Piper (en LJSpeech, de Thorsten) and espeak-ng (tr); a plain rebuild is byte-identical. bench/VOICE-FIDELITY.md "as built": band error 3.1 dB, pauses −49 → −47 dBFS; bench/QUALITY.md voice row uses knot 1; README/Show HN "about 9 KB per second" (was 6; checked by readme-numbers).
- Listen: out/listen/hello-original.wav vs hello-before.wav vs hello-as-built.wav (not committed).
- Next step will use: 02b (more coefficients, the owner asked to check). Left: none.

### phase-53/02b-voice-coefficients — done (d9617f8)
- What exists: `VOICE = { kMax: 64, relDb: -45, knot: 1 }` in src/codeaudio.js for say tracks unless audio=small (D-070); gallery re-voiced, explainers regenerated, stills updated, build deterministic. Sweep (fresh Piper, noise every frame): 0–4 kHz left to noise 28: 5.6 %, 48: 3.6, 64: 2.9, 96: 2.2, 128: 1.9; segSNR 9.8 / 12.0 / 13.1 / 14.5 / 15.3 dB; bytes 8.0 / 10.2 / 11.8 / 15.0 / 17.9 KB/s.
- bench/VOICE-FIDELITY.md "as built": SNR 12.4 dB, band error 2.37 dB, pauses −49 → −47 dBFS; bench/QUALITY.md has a "voice as built" row, which README's "13 KB per second" now reads. Listen: out/listen/hello-*.wav.
- Next step will use: the phase-53 gate. Left: none.

### phase-53/03-phase53-gate — done (e550153)
- What exists: report docs/reports/2026-12-17-phase-53.md, 0.54.0, phase-54 step files (what 16 kHz loses from Piper's 22 kHz voices; whether decoders follow `sr`; gate).
- Next step will use: tools/voice-fidelity.mjs, src/node.js (Piper WAV read and resample), `SR` in src/codeaudio.js, decodeModel and attachPlayer. Left: none.
