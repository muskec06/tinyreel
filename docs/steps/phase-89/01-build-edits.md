# phase-89/01 — Edit and build in one call

Phase 88 (D-084): agents built by path when asked, but an edit and a build are two tool calls, and the extra turn cost more than the scene tokens it saved. If the build itself takes the edits, a change is one call and sends only the changed text.

## Do
- bin/tinyreel-mcp.js, `tinyreel_build`: `edits`, a list of `{old, new}`. With `file`: applied to the file in order, the file written, then built. Without `file` and without `reel`: applied to the scene of the last build of that `name` in this server session (the server keeps each name's last scene). With `reel`: an error (send the scene or the edits, not both).
- Each `old` must occur exactly once in the scene as it stands when its turn comes; if one does not, nothing is written or built and the error says which edit (1-based), how many times its old text occurs, and, for none, the scene line closest to it (src/near.js `distance` over lines).
- The reply starts with `applied N edits` and then the usual build result.
- Tests over MCP stdio (test/mcp.test.js): edits by file, edits by name after a reel build, an edit that matches twice, one that matches nothing (with the closest line), edits with reel, edits by a name never built.
- Tool description: "to change a built scene, send edits ({old, new}) instead of the whole scene".
- CHANGELOG line.

## Out of scope
The live run (step 02); a diff format in the language.
