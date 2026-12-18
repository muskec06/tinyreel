# phase-121/01 — A click during the warm-up

Phase 120 warms the worker when the page is idle (D-108): at a quarter core a click 0.5 s after the player is ready sounds in 12–60 ms. A click that comes sooner, while the worker still starts, waits as in phase 119 (0.8–1.0 s).

## Do
- `node tools/long-check.mjs --slow` also clicks as soon as the player is ready (no wait): a "cold" column in bench/PHONE.md (median of 3).
- If cold is over 0.5 s: try warming at once when the file is in and the video is on screen (no idle wait), and check that a click during the warm-up uses the part being decoded (not a second job); keep what cuts the cold click without raising what a never-played page spends (worker CPU, heap; a throwaway probe as in phase 120).
- A player test if the player changes; 1× long-check and slow-check still pass.

## Out of scope
The format and the decoder; the hover path.
