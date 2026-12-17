# Phase-61 handoffs

### phase-61/01-fast-imdct — done (397aeca)
- What exists: `decodeModel` does each inverse MDCT (long 512 and short 64) as a DCT-IV through an N/2-point complex FFT, inside the function; tools/decode-speed.mjs keeps the plain-sum decoder (`decodePlain`) as the reference → bench/DECODE-SPEED.md; test: every gallery file within 1e-5 of it.
- Numbers (Node): 10–50× faster, passwords 36 s of sound 1,810 → 39 ms, hello 498 → 12 ms. Player 8.6 → 10.5 KB (README "10 KB").
- Gallery rebuilt (player changed), deterministic, stills unchanged.
- Next step will use: the phase-61 gate. Left: none.
