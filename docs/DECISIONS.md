# Permanent decisions

Every session reads this. One line: `D-NNN | date | step | decision | reason`.

| No | Date | Step | Decision | Reason |
| --- | --- | --- | --- | --- |
| D-001 | 2026-12-16 | planning | License MIT, copyright Mustafa Keceli | Showcase repo: widest adoption → replaced by D-010 |
| D-002 | 2026-12-16 | planning | Independent implementation inspired by the Qwen-SVG report; never use "Qwen" in names, credit it in README and spec | Trademark hygiene, honest credit |
| D-003 | 2026-12-16 | planning | One zero-dependency JavaScript (ESM) code base for CLI, playground and embedded player | No drift between Node and browser; tiny files |
| D-004 | 2026-12-16 | planning | Sound at 16 kHz, MDCT M=512 (64 ms window, 32 ms hop), q9 coefficients, 11 noise bands | Matches the published CodeAudio description; speech quality is enough |
| D-005 | 2026-12-16 | planning | One sound event = one track with `at`; voice tracks keep text, voice and rate | Moving a line is a one-attribute edit; voices can be reused by text |
| D-006 | 2026-12-16 | planning | Audio is the master clock; CSS animations stay paused and are seeked every frame | No drift, same code path for playback and frame-exact rendering |
| D-007 | 2026-12-16 | planning | Voice without an engine: frames="0" track + estimated subtitle timing; player uses speechSynthesis | Builds never fail for lack of a TTS |
| D-008 | 2026-12-16 | planning | Benchmark counts .reel tokens vs the compiler's picture+motion SVG/CSS; sound excluded | Lower-bound, reproducible claim |
| D-009 | 2026-12-16 | planning | Generated gallery SVGs are committed (small); MP4/WAV only as CI artifacts | README images work; repo stays small |
| D-010 | 2026-12-16 | planning | License Apache-2.0 with an output exception (NOTICE): produced files, incl. the embedded player, are free to use under any terms | Patent grant fits a codec/format; GPL would leak into every user video because the player is embedded; permissive keeps adoption |
| D-011 | 2026-12-16 | planning | Showcase media (MP4, GIF/WebP, posters) are built in CI and served from GitHub Pages under /media/, never committed | Qwen-SVG-level README without binaries in git |
| D-012 | 2026-12-16 | 01-neural-voice | Piper runs as an optional subprocess (`TINYREEL_PIPER_MODEL`); voice name stored as `piper:<model>`; gallery voice = LJSpeech medium (public-domain data) | piper-tts is GPL-3.0: a separate program never embeds it; Piper output varies per run, so byte-identity comes from track reuse |
| D-013 | 2026-12-16 | 01-neural-voice | A voice subtitle ends at frames × 32 ms (the encoded length), fresh or reused; overlapping or overlong `say` lines give a warning | Fresh and reused builds must be byte-identical; agents get a concrete timing fix |
