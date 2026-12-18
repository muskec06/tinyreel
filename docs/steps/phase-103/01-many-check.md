# phase-103/01 — Many videos on one page

A blog post or a docs page shows several tinyreel videos. Pasted inline into HTML, every SVG shares the page's CSS and ids: two files that both define `@keyframes u0` or `id="tinyreel.title"` can drive each other's shapes or names, and each player sets `window.tinyreel`.

## Do
- tools/many-check.mjs: an HTML page (written to a temp folder) with three gallery SVGs inline (hello, countdown, passwords), then the same files as `<img>`, `<object>` and `<iframe>`. In Chromium:
  - each inline video: click plays it alone (only its shapes move: compare stills of the other two), Space pauses, ArrowRight seeks; sound starts for the clicked one only (count AudioBufferSourceNode.start per video).
  - collisions: list duplicate ids across the page and keyframe names defined by more than one SVG; the accessible name of each video is its own title.
  - `<object>`/`<iframe>`: play on click like a file opened alone; `<img>`: no script, say what shows (poster or looping motion) and that it is what README says.
- bench/MANY.md (`--write`). Fix collisions in the compiler with a short prefix derived from the scene (deterministic: same scene, same bytes), and in the player (a handle per SVG; `window.tinyreel` stays the last one or the only one, as documented). Gallery rebuilt, stills unchanged.

## Out of scope
A page-level controller; playlists.
