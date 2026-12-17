# phase-54/01b — A resampler that filters

bench/ABOVE-8K.md: `resample` in src/node.js lets everything above the new Nyquist fold back (−4 dB).

## Do
- A windowed-sinc low-pass resampler (no dependency, deterministic): tones above 8 kHz below −60 dB after 22,050 → 16,000; a tone at 1 kHz unchanged. Tests for both.
- Re-voice the gallery (TINYREEL_REVOICE=1), regenerate the explainers, stills; bench/VOICE-FIDELITY.md and bench/ABOVE-8K.md again.

## Out of scope
Raising SR.
