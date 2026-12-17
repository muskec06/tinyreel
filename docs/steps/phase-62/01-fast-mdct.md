# phase-62/01 — Faster encoding

The encoder's MDCT (src/codeaudio.js `mdct`, `mdctAt`) is a plain sum: about 0.7 s per 10 s of sound in Node, more in the playground when a clip is dropped. The decoder's DCT-IV through an N/2-point FFT (phase 61) also gives the forward MDCT: fold the windowed 2N samples to N, then a DCT-IV.

## Do
- A forward MDCT through that DCT-IV for long and short rows (not embedded: a module-level helper is fine); coefficients within 1e-9 relative of the plain sum (test, plain sum kept in tools/decode-speed.mjs as reference). Encode-time rows in bench/DECODE-SPEED.md.
- Rebuild the gallery (voices reused; sfx, tones and notes re-encode): if a value changes, it is rounding at a q boundary; say how many tracks changed in the handoff. Stills unchanged.

## Out of scope
Changing what the encoder chooses.
