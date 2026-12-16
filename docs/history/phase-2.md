# Phase 2 handoffs (older)

### phase-2/01-encoder-presets — done (335de72)
- What exists: `PRESETS` (codeaudio.js), `reel … audio=small|speech|music`, track attr `enc=`, tools/quality.mjs (`bandError`, `measure`) → bench/QUALITY.md
- Numbers: voice small 4,086 B/s 3.6 dB · speech 6,030 B/s 3.1 dB · music 8,541 B/s 2.9 dB; notes error 5.0 → 2.5 dB with music
- Decision: D-015 presets are encoder-only (no format change); transient handling skipped: whoosh error barely moves with presets (6.8 → 6.0 dB), so a gain-grouping change is not justified yet
- Next step will use: `selectVoice` + `voice=` per line for languages
