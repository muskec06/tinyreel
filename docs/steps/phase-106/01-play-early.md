# phase-106/01 — Play before the whole file arrives

bench/SLOW.md: at 1.6 Mbit/s the picture of a 10-minute video shows in 0.7 s, but the player is ready only after 64 s, because the player is the last thing in the file and the sound data (12 MB) comes before it.

## Do
- Write the player `<script>` before `<audio-code>` (after the shapes and subtitles). While the file still loads, a click plays: the player reads the `<audio-code>` tracks already parsed, starts the ones that sound in the next seconds after the play position (the phase-102 path), and swaps to the whole mix when the document has finished loading. If the tracks a moment needs are not in yet, wait for them (show it on the bar), never play silence as if it were the mix.
- Tracks in the file in start order, if they are not already (check the encoder; spec/CODEAUDIO.md if the order becomes part of the format). Old files (player last) still play.
- tools/slow-check.mjs: add "click to sound" while loading for the 10-minute scene; goal under 5 s; bench/SLOW.md and the docs/EMBED.md line from it.
- Keep: output deterministic, the gallery stills, the player tests, long-check, many-check, embed-check and a11y-check green; player size (bench/PLAYER-COST.md) noted.

## Out of scope
Splitting a video into several files, a streaming server, compressing the sound harder.
