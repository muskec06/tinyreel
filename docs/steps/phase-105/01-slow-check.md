# phase-105/01 — The picture before the sound

A tinyreel video is one file with its sound inside. On a slow connection that is only good if the picture shows while the rest arrives. Nobody has measured it: a 10-minute file is large, and if the sound data or the player came first, people would stare at nothing.

## Do
- tools/slow-check.mjs: serve gallery files and the 5- and 10-minute scenes of tools/long-check.mjs (`longScene`) locally; in Chromium with a slow connection (CDP `Network.emulateNetworkConditions`: about 1.6 Mbit/s down, 150 ms latency) open each directly and inline in an HTML page; measure the bytes and time until the picture is drawn (the scene's shapes visible, not a blank frame), and until the player can play (click → sound); median of 3; bench/SLOW.md (`--write`).
- If the picture waits for the sound data or the whole file, change the order in the compiler (visual first, then audio-code and the player) so it does not; old files still decode, output deterministic, gallery stills unchanged; spec/CODEAUDIO.md if the order is part of the format. Record the choice in DECISIONS.
- README or docs/EMBED.md: one honest line on what a slow connection sees, from bench/SLOW.md.

## Out of scope
Streaming servers, splitting the file, a CDN.
