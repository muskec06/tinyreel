# Changelog

## 0.2.0 — 2026-12-16 (Showcase)
- License changed to Apache-2.0 with an output exception for produced files (NOTICE).
- Piper neural voice backend (offline, subprocess); `build --voice espeak|piper|none`; gallery voiced with Piper LJSpeech.
- New shape `code` (monospace, .reel syntax colours) and motion `type` (letter-by-letter reveal with cursor).
- Warnings for overlapping `say` lines and voices that run past the reel; subtitle end = encoded voice length, so rebuilds are byte-identical.
- tools/split.mjs (code → video side by side), tools/explainers.mjs (four codec explainers from real data), tools/media.mjs (MP4, WebP, GIF, posters on GitHub Pages).
- New scenes: agent-edit, code-to-video, banner, four explain-* scenes. README showcase, CITATION.cff, social preview, launch texts.
- Benchmark: 3.5× fewer tokens than SVG + CSS over six hand-written scenes (generated scenes excluded).

## 0.1.0 — 2026-12-16
- `.reel` language: 7 shapes, 9 motions, 5 sound commands, subtitles.
- codeaudio encoder/decoder (MDCT, q9, noise bands) and the embedded player (audio-clocked, seekable).
- CLI: build, check, stats, audio, wav, tokens. MP4/PNG renderer, gallery builder, token benchmark.
- Playground with live build, voice reuse, audio drop and share links.
- Five example scenes; benchmark: 3.2× fewer tokens than SVG + CSS for picture and motion.
