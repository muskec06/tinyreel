# Phase-68 handoffs

### phase-68/01-even-voices — done (969c45e)
- What exists: `limitPeaks` (src/codeaudio.js) on every new `say` sample before encoding; tools/voice-peaks.mjs → bench/VOICE-PEAKS.md (42 lines, Piper); VOICE-FIDELITY rows renamed (as built = limited). D-078. Gallery re-voiced, explainers regenerated, stills updated.
- Numbers: per-line level −21.3…−19.0 → −19.8…−19.0 dBFS; scenes 0.7 dB spread (from 2.4); band error 2.53 → 2.53; SNR −0.10 dB on the 16 lines touched (at the limit).
- Note: Piper is not bit-stable between runs, so re-voicing moved every voice slightly (README/SOUND numbers updated, e.g. band error 2.55 → 2.54). Left: none; not listened to by a person.
