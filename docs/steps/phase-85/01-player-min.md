# phase-85/01 — A smaller player

The embedded player grew from 11 to 13 KB in phases 83 and 84. It already drops comments and indentation (`lean`); a minifier that renames local names could shrink it further. src/ must stay free of run-time dependencies.

## Do
- Add a minifier as a devDependency (MIT/BSD/ISC/Apache-2.0 only; pin the version; check its license field), used only by tools/player-min.mjs.
- tools/player-min.mjs: minify the three embedded functions as `runtimeSource()` joins them (they must stay self-contained: no renaming of `attachPlayer`'s parameters' meaning, no top-level names). Report bytes and gzip bytes before and after in bench/PLAYER-SIZE.md (`--write`).
- Build hello and passwords with the minified player in a temp folder; run the player tests' checks and tools/touch-check.mjs on them.
- D-082: if it saves over 30 % of the bytes and every check passes, adopt it: `--write-src` writes src/player.min.js (generated header, SPDX lines), `runtimeSource()` embeds it, a test checks it matches a fresh minify of the current source (so the two never drift), gallery rebuilt, README player size updated. Else change nothing in src and record why.

## Out of scope
Minifying anything but the player; changing player behaviour.
