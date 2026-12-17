# phase-52/01 — A compact frame form, measured

bench/VOICE-BYTES.md: `<cosine at="…" gainOffsetDb="…" bins="…"/>` markup is 24.6 % of voice text; a frame's `at` follows from its group when frames are consecutive.

## Do
- tools/compact-frames.mjs: a candidate writer and reader (tools only) for the gallery voice tracks: drop `at` on consecutive frames, short names; check each track reads back to the same model as `xmlToModel`; report bytes before and after in bench/COMPACT-FRAMES.md.
- spec/proposals/compact-frames.md: the form, the saving, how old files keep decoding (a version attribute), for the owner to decide.

## Out of scope
Changing src/codeaudio.js or the spec proper.
