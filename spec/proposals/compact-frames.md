# Proposal: a compact frame form for codeaudio tracks

Status: not adopted (D-069): the owner does not want smaller files at the cost of a second form; kept as a record. Nothing in `src/` reads or writes it.

## Why
bench/VOICE-BYTES.md: in the gallery's voice text, the `<cosine at="…" gainOffsetDb="…" bins="…"/>` markup is
24.6 % and band knot times another large share. Most of it says what the reader already knows: frames follow each
other, and knot times are frame times. A preset change saves at most 9 % within the quality mark
(bench/SPEECH-SWEEP.md); this form is lossless.

## The form
| today | compact |
|---|---|
| `<g at="0.512s" gainDb="39">` | `<g d="39">` (a group's `at` is not used by decoders) |
| `<cosine at="0.544s" gainOffsetDb="-3" bins="15:5,5 31:4"/>` | `<c o="-3" b="15:5,5 31:4"/>`, with `f="17"` only when the frame does not follow the one before (the first follows −1, so frame 0 needs none) |
| `<band lo="0" hi="3" knots="0.000s:-41 0.032s:-43 0.128s:-63"/>` | `<n l="0" h="3" k="-41 -43 4:-63"/>`: a knot's frame is written only after a gap |

Measured with `node tools/compact-frames.mjs` (bench/COMPACT-FRAMES.md): 23.2 % fewer bytes of voice track text
over the gallery, and every track reads back to the same model as today's reader.

## Compatibility
- A file says which form it uses: `<audio-code … form="2">`; without it, today's form. Readers accept both, so
  every existing file keeps decoding; the player grows by the second reader (not measured; the reader above is about 40 lines).
- Diffs stay readable: one line per frame, as today; a frame's time is its line's position in the group
  (tools can print it).

## Decision needed
Whether the saving is worth a second form in the spec and in every player. If yes: spec/CODEAUDIO.md, the reader
in `xmlToModel` (and `domToModel`), the writer behind an option first, then the default.
