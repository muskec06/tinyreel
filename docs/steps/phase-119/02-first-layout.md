# phase-119/02 — The first frame's layout on a slow CPU

Phase 118 traced the first frame after a click on the 10-min scene at a quarter core: Layout 0.5–0.7 s, the longest main-thread task.

## Do
- Find what that layout lays out (Chromium tracing: the layout's root and object count): the shapes and text of every part, also those not on screen?
- Keep what is not on screen out of layout without changing what a still shows (for example, the player sets `display: none` on a part's group outside its time, or the compiler marks parts so the player can), and without breaking the no-script poster.
- Stills, gallery (byte-identical apart from the player), `node tools/long-check.mjs --slow --write`; numbers in the handoff.

## Out of scope
The format of the sound; the worker (01).
