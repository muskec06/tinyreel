# phase-91/01 — The agent-edit scene shows edits

The gallery's agent-edit video shows a request, the scene's source with two lines taken out and two put in, and the video changing. Since phase 89 an agent sends such a change as one `tinyreel_build` call with `edits` (D-085). The video should show that call.

## Do
- examples/agent-edit.reel: between the source diff and the video changing, show the call the agent makes: `tinyreel_build` with `name` and two `{old, new}` pairs (the two changed lines, shortened to what fits, e.g. `fill=#38bdf8` → `fill=#f59e0b`, `"Start"` → `"Ready"`), then the reply line `applied 2 edits · wrote scene.svg`. Code panel or `code` text, as the scene already draws its source; the same palette.
- Keep the scene within 2 s of its length today; no warnings (`node bin/tinyreel.js check`); voices, if any, still fit.
- Look at stills at the call and at the end (`node tools/render.mjs … --still`); fix overlaps.
- Gallery rebuilt (`TINYREEL_VOICE=none npm run build`, deterministic), `node tools/stills-check.mjs --update` (only agent-edit should change), bench and README size rows, README text if it describes the scene's steps.
- CHANGELOG line.

## Out of scope
Other scenes; the player; the MCP server.
