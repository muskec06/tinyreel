# phase-113/01 — What a file costs to load

Phases 106–112 made a long video play while it loads and write repeated sounds once. An agent writing a scene cannot see any of it: `tinyreel stats` gives sizes, not what a viewer waits for.

## Do
- `tinyreel stats x.svg` adds two lines: "repeats: N tracks written once (same=), saving K KB" (the bytes the written-out tracks would take) and "first sound after: K KB of the file" (bytes up to the end of the last track the first 15 s need, in the file's order, plus the player before it). `--json` has the same fields.
- The MCP build reply gains one short line with both, only when the scene is longer than 30 s.
- AGENTS.md: one line: a sound that comes back (a jingle, a drum bar) costs one line when it is repeated exactly; vary it only on purpose.
- Tests: the long scene (repeats and first-sound bytes), a gallery file with none, `--json` fields.

## Out of scope
Changing the encoder or the format.
