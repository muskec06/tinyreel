# Contributing

Issues and pull requests are welcome.

- `npm test` must pass; add a test for every bug fix.
- Zero runtime dependencies: `src/` uses only the JavaScript standard library. Node-only code goes in `src/node.js`.
- `decodeModel`, `domToModel` and `attachPlayer` are embedded into every SVG with `Function#toString`: keep them self-contained.
- A change to the codeaudio format updates `spec/CODEAUDIO.md` in the same commit.
- New example scenes: one idea per file, a `#` comment on line 1, then `npm run build` and `npm run bench`.
- Every source file starts with the SPDX header (`Apache-2.0`, `Copyright (c) 2026 Mustafa Keceli`). Contributions are accepted under Apache-2.0 (inbound = outbound).
