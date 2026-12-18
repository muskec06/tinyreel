
# phase-114/01 — Long sounds in parts

Phase 113 found that the 5-min long scene's drum line is one 442 KB track at 0 s: the player cannot play a note until it has arrived (562 of 578 KB load before the first sound).

## Do
- In the compiler, a generated sound line (music, drums; not voice or clips) longer than 30 s is written as tracks of 15 s on exact frame boundaries. Each part is coded on its own; give each part the frames the codec's overlap needs at its edges so the sum of the parts decodes to the same sound as the whole.
- Equal parts then become `same=` references (D-097) on their own.
- Measure: decode whole vs parts, SNR over the whole line and over a window around each seam; render a WAV and check no click at the seams (largest sample step at a seam no larger than elsewhere). Write the numbers in the commit and the handoff.
- `tinyreel stats` and bench/LONG.md before/after for the long scenes; the long-check and slow-check limits still hold.
- spec/CODEAUDIO.md: a note that a line may be written in parts (no format change); old files decode.
- Output stays deterministic; gallery stills and sound checks stay green (a gallery file with no line over 30 s must not change).

## Out of scope
Changing the codec, splitting voice tracks.
