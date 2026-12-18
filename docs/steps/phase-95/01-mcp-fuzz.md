# phase-95/01 — The MCP server under bad input

Since phase 87 the MCP server reads a .reel an agent names (`file`), writes it back (`fix`, `edits`), and keeps scenes between calls. Agents send malformed arguments; a server that crashes or writes in the wrong place costs the user more than an error message.

## Do
- tools/mcp-fuzz.mjs (fixed seed, like tools/fuzz.mjs): one server over stdio with TINYREEL_OUT in a temp folder and its working directory in another; for each tool, bad arguments: missing and null fields; numbers, booleans, arrays and objects where strings go; 1 MB strings; control characters and NUL; names and langs with `../`, `/`, `\`, `..`; `file` outside the working folder, a folder, a non-.reel path, a missing path; edits that are not a list, hold non-objects, empty or huge old text; `t`, `fps` as strings, negative, NaN, huge. Also an unknown tool, an unknown method, a line that is not JSON, a request without params.
- Count: requests answered (each with an id gets exactly one answer), answers that are tool errors (`isError`) or results vs JSON-RPC errors, calls over 5 s, server exits, files created or changed anywhere but TINYREEL_OUT and the .reel files the run named (snapshot of both temp folders and the repo's examples/ before and after). bench/MCP-FUZZ.md (`--write`).
- Fix every crash, missing answer, hang or stray write in bin/tinyreel-mcp.js, each with a test in test/mcp.test.js; re-run until the counts are clean.

## Out of scope
Changing what the tools do for good input; the CLI.
