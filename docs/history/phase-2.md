# Phase 2 handoffs (older)

### phase-2/01-encoder-presets — done (335de72)
- What exists: `PRESETS` (codeaudio.js), `reel … audio=small|speech|music`, track attr `enc=`, tools/quality.mjs (`bandError`, `measure`) → bench/QUALITY.md
- Numbers: voice small 4,086 B/s 3.6 dB · speech 6,030 B/s 3.1 dB · music 8,541 B/s 2.9 dB; notes error 5.0 → 2.5 dB with music
- Decision: D-015 presets are encoder-only (no format change); transient handling skipped: whoosh error barely moves with presets (6.8 → 6.0 dB), so a gain-grouping change is not justified yet
- Next step will use: `selectVoice` + `voice=` per line for languages

### phase-2/02-multilingual — done (fc43f94)
- What exists: compile `opts.lang`, `opts.voiceFor`, `localize()`; scene `lang=`/`langs=`; CLI `--lang`; selectVoice().voiceFor (Piper `<lang>_*.onnx` in the model folder, else espeak); gallery + media build `<name>.<lang>`
- Run: put `de_DE-thorsten-medium.onnx` next to TINYREEL_PIPER_MODEL for German; Turkish uses espeak-ng
- Decision: D-016 one SVG per language (no in-player switch); the only Turkish Piper voice (dfki) is CC-BY-NC, so it is not used
- Open: playground has no language picker yet; typing cursor overshoots on proportional text (estimate)
