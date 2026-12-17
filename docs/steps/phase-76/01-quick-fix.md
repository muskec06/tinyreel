# phase-76/01 — One-click fix

Phase 74 made 90 % of typos name the word that was meant. Applying that word needs no model round: a person clicks, an agent runs one command.

## Do
- `quickFix(src, message)` in src/near.js (pure, shared by the browser and Node): for a message with `line N:` and `did you mean "x"?`, replace the misspelt word (the first quoted word, or the `key=` name) on line N with x; keys keep their value. Returns the new scene, or null when it cannot be sure.
- Playground: a "fix" button on each problem that has one; one click edits the editor text and rebuilds.
- CLI: `tinyreel check --fix a.reel`: apply fixes, recheck, up to 5 rounds; write the file only when something changed; print each change (`line 4: rcet → rect`). Usage text and the CLI docs.
- tools/fuzz.mjs: of the typo scenes, how many `--fix` (the same function) turns back into the original example; bench/FUZZ.md.
- Tests: each message form; null when no suggestion; CLI round trip in a temp folder.

## Out of scope
Fixes without a did-you-mean (e.g. a missing time); model calls.
