# phase-2/01 — Encoder presets and a quality metric

## Goal
Choose size vs quality per scene with one option, and back every claim about quality with a number.

## Do
- `tools/quality.mjs <in.wav|in.svg>`: decode, compare with the source PCM; report SNR and a simple
  log-spectral distance per preset; write bench/QUALITY.md.
- `encodeTrack(pcm, { preset: 'small'|'speech'|'music' })` mapping to kMax/relDb (and band knot rate if needed);
  `.reel`: `reel … audio=small|speech|music`; default stays the current encoder (old files decode unchanged).
- Transients: try shorter effective gain grouping for `sfx`/`clip` only if the metric shows a gain.
- spec/CODEAUDIO.md: presets are encoder-side only (no format change), unless one is needed: then version it.

## Done when
- QUALITY.md table from the tool; tests for preset mapping; check.sh green; SYSTEM_PROMPT updated if `audio=` exists.

## Out of scope
Changing the decoder in a way that breaks 0.x files.
