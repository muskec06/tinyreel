# phase-69/01 — Parts as chapters

Long scenes are written in `part`s (passwords: four parts, 36 s). The player only offers 2 s seeks, and an MP4 page has no chapters.

## Do
- The compiled SVG carries the part starts and names when the scene has parts (one root attribute; a scene without parts compiles byte-identical).
- Player (src/runtime.js): a short tick per part start on the progress bar; PageUp/PageDown jump to the previous/next part start (aria-keyshortcuts updated). Keep the player within +0.5 KB.
- `tinyreel vtt --chapters x.svg` writes WebVTT chapters (part name, start, end); `toVtt`'s sibling in src. Docs: LANGUAGE.md part section, README player sentence.
- Tests: keys move between parts (test/player.test.js style), chapters file, no-parts output unchanged.

## Out of scope
New syntax.
