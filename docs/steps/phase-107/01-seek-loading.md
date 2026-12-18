# phase-107/01 — Seeking while it loads

Phase 106 made a long video play while its file loads, from 15 s parts chained one after another. Two moments were not checked: a jump ahead to a place whose data has not arrived yet, and the hand-over to the whole mix when the file is in (64 s for the 10-minute scene at 1.6 Mbit/s; slow-check stops after 25 s).

## Do
- tools/slow-check.mjs `--seek` (or a second pass in the same tool): the 10-minute scene at 1.6 Mbit/s, while loading: drag the bar to 8 min (not loaded), then to 1 min, then PageDown. Each time: the picture jumps at once, the label shows "…" while waiting, sound starts at the new place when its tracks are in (measure the time). Then play on past the load: at the hand-over the audio position and the animation time agree within 50 ms and nothing restarts.
- Fix what fails in src/runtime.js (stale parts asked for an old position must not play; a wait must end when the data comes).
- bench/SLOW.md gets the seek rows; player tests where the logic can run without a network.

## Out of scope
Range requests, a streaming server, preloading hints.
