# phase-112/01 — Warm before the click

After phase 111 a long video sounds about 250 ms after the click, and most of that is no longer decoding: the worker is made from its source on the click, then the part's text is sent. A pointer reaching the video, or keyboard focus, comes well before the click.

## Do
- Find where the 250 ms go (worker start, text, decode, buffer, start) with marks in a measuring build or a tool; record them in bench/LONG.md.
- Start the worker when the pointer enters the video or it gets focus (once); a click then only posts the part. Never start work on page load alone: a page with many videos nobody touches stays idle (tools/many-check.mjs can count workers).
- Measure click to sound with and without a hover first (tools/long-check.mjs); nothing that plays changes; player tests, long-check, many-check, a11y green; note the player size.

## Out of scope
Preloading sound for videos the pointer never reaches.
