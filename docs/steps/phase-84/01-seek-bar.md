# phase-84/01 — A seek bar you can see

Phase 83 added seeking by drag on an invisible strip at the bottom. Nothing shows it is there.

## Do
- src/runtime.js: while the pointer is over the seek strip, or dragging on it, the progress bar grows to about 8 screen px (scaled like the strip) over a faint full-width track; it goes back when the pointer leaves or the drag ends. No change when nothing hovers: stills, MP4 frames (tools/render.mjs) and the gallery stills stay identical.
- Test (test/player.test.js): hover the strip, the bar is taller and the track shows; leave, both back.
- Look at a still with the pointer over the strip.

## Out of scope
A time tooltip; new controls.
