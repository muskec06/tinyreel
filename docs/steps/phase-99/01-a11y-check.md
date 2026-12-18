# phase-99/01 — The player for everyone

Every tinyreel video carries its own player. People who use a keyboard, a screen reader or reduced motion get that player too, inside other people's pages.

## Do
- tools/a11y-check.mjs: open three gallery SVGs (hello, passwords, countdown) and the playground in Chromium (Playwright, a local server as tools/playground-fuzz.mjs does). Checks:
  - keyboard only: Tab reaches the player, focus is visible (an outline or ring that differs from the unfocused look), Space and Enter play and pause, ArrowLeft/ArrowRight seek.
  - name and state: Playwright's aria snapshot gives the video a name (its title) and a description (what is said); playing and paused are announced (an aria-label that changes, or a live region).
  - reduced motion: with `reducedMotion: 'reduce'` the scene does not move until the viewer presses play (compare two stills 1 s apart).
  - captions: at three times with a subtitle, its text colour against the pixels behind it has a contrast ratio of at least 4.5.
- bench/A11Y.md (`--write`). Fix what fails in src/runtime.js or the compiler, keep player.min.js in sync (tools/player-min.mjs --write-src), rebuild the gallery, stills unchanged unless the fix is visual (then `stills-check --update` and look at a still).

## Out of scope
New player controls; translations of the player's words; dependencies (axe-core is MPL-2.0).
