# phase-111/01 — A faster first part

The first sound of a long scene waits for the worker to decode a 15 s part: every track that sounds there, whole. In the long scene that includes a 30 s drum track, so half the work is thrown away. Click to sound is 300 ms against a 500 ms goal (1.4× margin, bench/SPREAD.md).

## Do
- decodeModel(model, range): with `range = [from, to]` in samples, each track still makes every noise draw in the same order (the random sequence must not change), but only frames whose output reaches [from, to) are inverse-transformed and added. Without a range, unchanged.
- The player worker passes the part's range; the page side is unchanged. Samples in the range are byte-identical to the whole decode (tests: gallery files and long scenes, several positions, frames on a range edge, short frames).
- Measure click to sound (long-check 5 and 10) and the spread margin before and after; bench/LONG.md, bench/SPREAD.md. Keep decodeModel self-contained (embedded via toString); note the player size.

## Out of scope
Changing the format, the noise or the encoder.
