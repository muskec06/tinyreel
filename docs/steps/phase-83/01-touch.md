# phase-83/01 — The player on a touch screen

A gallery link opened on a phone shows the SVG on its own, with its built-in player. Nothing checks that it works by touch.

## Do
- A check (tools/touch-check.mjs, or a `--touch` mode of an existing player check): open docs/gallery/hello.svg and passwords.svg as an iPhone 13 (Playwright `hasTouch`); a tap on the picture plays, another pauses; a touch drag along the progress bar moves the time; the play button and the bar's touch area are at least 24 CSS px high at the shown size. Save a phone still and look at it.
- Fix in src/runtime.js only what fails (pointer events cover touch; a larger invisible hit area for the bar if it is thin). Rebuild the gallery; output stays deterministic; note the player size change.
- Tests for anything changed in the runtime.

## Out of scope
New player features; other browsers than Chromium.
