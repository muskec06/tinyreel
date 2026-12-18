# phase-118/01a — Long videos at phone speed: the measure

Phase 117 found the click waits mostly for a new worker running the decoder cold: 175 ms for a 15 s part on a desktop CPU, 30 ms once warm. A phone is several times slower, and no check runs the long videos on a slow CPU.

## Do
- Split (the fix is 01b). Done as: `node tools/long-check.mjs --slow [--write]`: the same checks with Chromium in a cgroup allowed a quarter of one core (CDP `Emulation.setCPUThrottlingRate` slows only the page's main thread: a worker answers "Operation is only supported for pages, not workers"), plus the frames in which the player shows "…" during 20 s of play after the first sound. `--write` writes bench/PHONE.md (not bench/LONG.md).
- If click to sound is over 500 ms or the player waits while playing at 4×, time the stages again and fix the largest (first-part length, how far ahead the chain asks, when the worker starts), without changing samples; check.sh's long-check (1×) must still pass.
- Numbers in the handoff.

## Out of scope
The format, the decoder's output, a check.sh run at 4× (too slow for every commit).
