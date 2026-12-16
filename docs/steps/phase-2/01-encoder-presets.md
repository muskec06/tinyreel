# phase-2/01 — Encoder presets and a quality metric

## Goal
Choose size vs quality per sound, with a number that says how good it is.

## Do
- `tools/audio-quality.mjs`: log-spectral distance (dB) and bytes/s for a WAV through encode→decode.
- `quality=low|mid|high` on sound lines and `encode` option: maps to kMax/relDb (e.g. 16/−26, 28/−32, 48/−40).
- Try a transient fix: for frames whose energy jumps > 12 dB, raise kMax for that frame; keep it only if LSD improves; record the result either way.
- Decoder and spec stay compatible (no new elements unless needed; if needed, version the spec).

## Done when
- Table in bench/AUDIO.md: preset → KB/s, LSD for speech and for the chime. check.sh green.

## Out of scope
Changing M or the sample rate (would need a new spec version).
