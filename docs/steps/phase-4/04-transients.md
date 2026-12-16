# phase-4/04 — Crisper drums (encoder only)

## Goal
Lower the drums band error (6.9 dB with audio=music, bench/QUALITY.md) without a format change.

## Do
- Try per-frame gain grouping or a transient boost in the encoder for tracks with `kind="drums"|"sfx"`; measure with tools/quality.mjs.
- Keep only what moves the number; old files decode unchanged.

## Done when
- QUALITY.md updated; decision in DECISIONS.md either way.

## Out of scope
Decoder changes that break 0.x files.
