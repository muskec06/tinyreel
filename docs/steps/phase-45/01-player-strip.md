# phase-45/01 — Embed the player without comments and indentation

Every compiled SVG carries src/runtime.js `attachPlayer`, `decodeModel` and `domToModel` as Function#toString text: 8.4 KB with comments and indentation.

## Do
- `runtimeSource()`: drop lines that are only a `//` comment and leading whitespace (no template literal spans lines today; a test keeps it so). No dependency.
- Tests: the stripped source parses (`new Function`), keeps no comment line, and test/player.test.js still passes; rebuild the gallery (`TINYREEL_VOICE=none npm run build`), stills-check.

## Out of scope
A real minifier, renaming, numbers in README (02).
