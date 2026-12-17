# Phase-62 handoffs

### phase-62/01-fast-mdct — done (3904930)
- What exists: `mdct`/`mdctAt` in src/codeaudio.js fold to N samples and run `dct4` (N/2-point FFT); `mdctPlain` in tools/decode-speed.mjs is the reference (test: within 1e-9, long and short).
- Numbers: MDCT 113–156× faster (passwords 2321 → 20 ms); full encode of 36 s now 219 ms. Gallery rebuilt: 0 files changed (byte-identical).
- Next step will use: examples/*.reel for drums, sfx, notes and say; tools/stills-check.mjs, svg-check, README gallery table. Left: none.
