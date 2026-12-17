# Phase-59 handoffs

### phase-59/01-short-decode — done (64da125)
- What exists: format v0.2 (spec/CODEAUDIO.md): `<cosine short="8" gainOffsetDb="a,…,h">`; `xmlToModel`/`domToModel` keep `short`/`offs`; `decodeModel` plays short blocks (hop 64) with start/stop windows on long neighbours and maps noise bands to short coefficients; `trackToXml` writes them.
- Checked: every gallery file decodes to the same samples as before (md5 of the PCM); tests: matches tools/short-windows.mjs `rebuild`, XML round trip, domToModel = xmlToModel. Player 7.5 → about 8.6 KB (README "9 KB").
- Next step will use: `attacks` from tools/short-windows.mjs moved into encodeTrack; residual per short block for the noise bands. Left: none.

### phase-59/02-short-encode — done (d05da4e)
- What exists: `encodeTrack` codes attack frames short (`attackFrames`, `SHORT = 8`, start/stop windows on neighbours, 2 × kMax, per-block offsets, noise from the loudest block scaled per block in the decoder); `short: false` for tone and notes (D-075); spec v0.2 encoder and noise rules; tests.
- Gallery re-voiced with Piper (voices needed re-encoding to get short frames), deterministic, svg-check clean; explainers draw long frames only.
- Numbers: click pre-echo −11.8 → −24.0 dB, snare −10.9 → −25.3, kick −24.9 → −38.7; voices SNR 12.2 → 13.0 dB; voice text 17 → 18 KB/s.
- Next step will use: the phase-59 gate. Left: none.

### phase-59/03-phase59-gate — done (8f15908)
- What exists: report docs/reports/2026-12-17-phase-59.md, 0.60.0, phase-60 step files (fair band error; short frames for tone/notes only if it helps; gate).
- Next step will use: `bandError` in tools/quality.mjs and every tool importing it (grep -l bandError tools/). Left: none.
