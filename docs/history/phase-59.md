# Phase-59 handoffs

### phase-59/01-short-decode — done (64da125)
- What exists: format v0.2 (spec/CODEAUDIO.md): `<cosine short="8" gainOffsetDb="a,…,h">`; `xmlToModel`/`domToModel` keep `short`/`offs`; `decodeModel` plays short blocks (hop 64) with start/stop windows on long neighbours and maps noise bands to short coefficients; `trackToXml` writes them.
- Checked: every gallery file decodes to the same samples as before (md5 of the PCM); tests: matches tools/short-windows.mjs `rebuild`, XML round trip, domToModel = xmlToModel. Player 7.5 → about 8.6 KB (README "9 KB").
- Next step will use: `attacks` from tools/short-windows.mjs moved into encodeTrack; residual per short block for the noise bands. Left: none.
