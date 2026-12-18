# phase-120/01 — Warm the worker when the page is idle

At a quarter core (bench/PHONE.md) a click waits 0.8–1.0 s, mostly the worker's cold start and first decode; after a hover (the player warms up on pointerenter or focus, phase 112) it waits 0.05–0.2 s. A tap on a phone has no hover.

## Do
- Once the page is idle after load (`requestIdleCallback`, a timer where there is none), the player runs the same warm-up as on hover, only for scenes whose sound the worker decodes.
- Measure what it costs a page that is never played: main-thread and worker CPU at a quarter core, heap; and click to sound without a hover (`node tools/long-check.mjs --slow`; the 1× run and slow-check too).
- Keep it if a click without a hover gets near the hover numbers at a small idle cost; else note the numbers and drop it (DECISIONS either way).
- A player test: an idle page has asked its first part before any input.

## Out of scope
The format and the decoder; the hover path itself.
