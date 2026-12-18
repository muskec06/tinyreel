# phase-86/01 — Time to first sound

Every SVG decodes its `<audio-code>` text into samples before it can play. Long files (passwords, 36 s) carry hundreds of KB of numbers; on a phone that may keep the viewer waiting.

## Do
- tools/start-time.mjs: for each gallery SVG (docs/gallery/*.svg), open it in Chromium (Playwright) and measure the time from navigation to the player being ready to play (audio decoded; find the moment in src/runtime.js, e.g. the player's ready state or its first seek), median of 3 runs.
- The same with the CPU slowed 4× (`Emulation.setCPUThrottlingRate` through a CDP session), as a stand-in for a mid-range phone.
- Where possible split the time into script parse/run and audio decode, using `performance.mark` only inside the tool (no change to the SVG output; gallery md5s unchanged).
- bench/START-TIME.md (`--write`): a table per file (size, normal, slowed), the slowest named, and how the numbers were taken.

## Out of scope
Changing the player or the codec (step 02 decides).
