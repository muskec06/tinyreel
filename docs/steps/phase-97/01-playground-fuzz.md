# phase-97/01 — The playground under bad input

The playground is the public face of tinyreel: people paste things into it. Phases 95 and 96 found crashes and quiet failures in the MCP server and the CLI; the page shares their parser and compiler, plus its own share links and editor.

## Do
- tools/playground-fuzz.mjs: serve the playground locally as tools/playground-still.mjs does, open it in Chromium (Playwright). Inputs, each put in the editor as a paste: a 1 MB scene, binary-looking text (control characters, NUL), one 20,000-character line, 5,000 shapes, a scene whose every line is an error; share links with `#z=` broken, empty and 2 MB. For each: wait for the build, press Build, the fix key (Alt+Enter) and Share.
- Count: uncaught page errors (`pageerror`), console errors, the time until the page handles a click again, whether the problem list or a message says what is wrong. bench/PLAYGROUND-FUZZ.md (`--write`).
- Fix every uncaught error and every freeze over 2 s (for example a size limit on the editor's build with a message, or skipping did-you-mean on huge scenes), each checked by the tool; the normal still (tools/playground-still.mjs) unchanged.

## Out of scope
New playground features; the gallery.
