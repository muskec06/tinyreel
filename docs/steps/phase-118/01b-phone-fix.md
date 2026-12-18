# phase-118/01b — Long videos at phone speed: the fix

01a measured the long scenes with Chromium given a quarter of one core (`node tools/long-check.mjs --slow`, bench/PHONE.md): click to sound 1.2–1.6 s (after a hover 0.33–0.53 s), the longest main-thread task 0.4–0.8 s, no wait while playing, samples identical.

## Do
- Time the stages of a click at a quarter core from the page (patched Worker, AudioContext and AudioBufferSourceNode in a throwaway probe, as in phase 117; not kept): what runs on the main thread in the 0.4–0.8 s task, and what the click waits for beyond the hover case.
- Cut the largest stages without changing samples, for example: start the worker and the AudioContext's audio thread earlier (on pointerdown), build the part text from fewer tracks, or split main-thread work.
- Goal at a quarter core: click to sound under 1 s and no main-thread task over 300 ms; the 1× long-check still passes. If a goal is not reachable without changing the format, say why in the handoff.
- `node tools/long-check.mjs --slow --write` and `node tools/long-check.mjs --write` again; numbers in the handoff.

## Out of scope
The format, the decoder's output.
