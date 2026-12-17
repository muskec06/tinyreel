# Phase-53 handoffs

### phase-53/01-voice-fidelity — done (a5b818e)
- What exists: tools/voice-fidelity.mjs → bench/VOICE-FIDELITY.md (Piper originals with 0.4 s silence, 5 encodings). As built: SNR 9.8 dB, band error 6.6 dB, silence −178 → −117 dBFS (nothing audible added), pauses −48 → −39 dBFS (noise fill smeared into gaps), 4–8 kHz −1.3 dB (no hiss). Noise level every frame: error 3.1 dB, pauses −46; +44 % bytes (vf2 sweep in the handoff chat). WAVs: out/listen (not committed).
- Decision: D-069 (compact frames not adopted). Phase 53 re-planned from the owner's note.
- Next step will use: src/compile.js line ~675 (`knot: 1` for sfx/drums), tools/build-gallery.mjs reuse (needs a re-voice switch). Left: none.

### phase-53/02-voice-noise-every-frame — done (38ed5bd)
- What exists: explainer reels regenerated from the new hello voice (tools/explainers.mjs), stills updated. Compile encodes say tracks with `knot: 1` (noise level every frame); tools/build-gallery.mjs `TINYREEL_REVOICE=1` speaks every line again; gallery re-voiced with Piper (en LJSpeech, de Thorsten) and espeak-ng (tr); a plain rebuild is byte-identical. bench/VOICE-FIDELITY.md "as built": band error 3.1 dB, pauses −49 → −47 dBFS; bench/QUALITY.md voice row uses knot 1; README/Show HN "about 9 KB per second" (was 6; checked by readme-numbers).
- Listen: out/listen/hello-original.wav vs hello-before.wav vs hello-as-built.wav (not committed).
- Next step will use: 02b (more coefficients, the owner asked to check). Left: none.
