# phase-14/02 — A voice lane in the playground

## Goal
People editing in the playground cannot see how long each voice is until they play it. `compile()` returns `voices` with real times.

## Do
- Under the editor (or above the problems list): one thin lane, the reel's length wide, one bar per voice from t0 to t1 with its line number; overlapping bars red; click a bar selects its line (as the problems list does). Estimated lengths when the browser has no voice engine.
- tools/playground-still.mjs checks the lane exists and a click selects the line; LOOK at the still.

## Out of scope
Dragging bars to retime.
