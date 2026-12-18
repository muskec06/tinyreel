# phase-108/01 — Repeated sounds once

A music bed repeats: the same drum bar, the same notes, part after part. Each `drums`/`notes` line is encoded and written again, so a 10-minute scene is 12 MB (3.4 MB gzip) and on a slow connection that is most of the wait (bench/SLOW.md).

## Do
- Encoder (src/compile.js / src/codeaudio.js): when a track's coded data (frames, groups, bands and every attribute except `at` and `id`) equals an earlier track's, write `<track id=… at=… same="sK"/>` (K the earlier id) with no data. Deterministic.
- Decoders follow `same`: decodeModel through xmlToModel and domToModel, the player's worker reader, and the player's part picking (a part that needs a referencing track also sends the referenced one's data, or the part text resolves it). A `same` pointing to a missing or later id is damaged data: that track is skipped (spec "Damaged data").
- spec/CODEAUDIO.md: codeaudio v0.3, the `same` attribute; v0.2 and older files decode byte-identically (test).
- Measure: bytes and gzip of the gallery and the 5/10-minute long scenes before and after (a tool in tools/ or bench); update bench/SLOW.md and README numbers that change. Tests: decode equality (a scene with repeats decodes the same as with every track written out), damaged references, player part equality.

## Out of scope
Matching sounds that are similar but not identical; changing how sounds are encoded.
