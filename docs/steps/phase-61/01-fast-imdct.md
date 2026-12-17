# phase-61/01 — Faster decoding

`decodeModel` (src/codeaudio.js, embedded in every SVG via Function#toString: self-contained) computes each inverse MDCT as a plain sum over the frame's non-zero coefficients: O(M · 2M) per frame. Node: hello 8.2 s of sound in 860 ms, passwords 36 s in about 1.9 s; a phone is slower, and the player decodes before the first sound.

## Do
- tools/decode-speed.mjs → bench/DECODE-SPEED.md: decode time per gallery scene (median of 3), ms per second of sound.
- In `decodeModel`: an inverse MDCT through an N/4-point complex FFT (the standard pre-twiddle, FFT, post-twiddle construction, written from its description; no copied code), for long (512) and short (64) frames, inside the function. Keep the plain sum only if a frame has very few coefficients and it is faster.
- Test: every gallery file decodes within 1e-5 (max abs) of the plain-sum result (keep the old routine in the test or tools as the reference); the explainers and stills unchanged. README player size through tools.

## Out of scope
Format or encoder changes.
