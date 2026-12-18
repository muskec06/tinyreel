# phase-115/01 — Seeks while the whole mix decodes

Phase 114 found that in `node tools/slow-check.mjs --gzip` a PageDown after the file is in waited 1.5–2.1 s (one run of two failed, reading 93.3 s for a target of 90 s): the next source start was the whole-mix hand-over, so the seek seems to wait behind the decode of the whole mix.

## Do
- slow-check: time the source start the seek itself causes (mark sources started by a seek, or record the requested offset with each start), and judge the position at that start, not 1.2 s later.
- Find what the seek waits for. If the worker decodes the whole mix in one job, split that job into pieces (ranges, D-096/phase 111 `decodeModel(model, range)`) and serve a part request between pieces, so a seek sounds within 500 ms at any point of the load.
- The whole mix must still equal a fresh decode (long-check "samples identical").
- A player test: seek while the whole mix is decoding; sound within the limit and at the target.
- bench/SLOW.md and bench/SLOW-GZIP.md again; numbers in the handoff.

## Out of scope
Changing the format or the encoder.
