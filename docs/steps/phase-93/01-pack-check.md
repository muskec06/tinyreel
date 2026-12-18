# phase-93/01 — Package check before release

Phases 85–92 added src/player.min.js, `edits` and `file` in the MCP server and new imports (src/near.js in bin/tinyreel-mcp.js). The owner will publish (phase-5/04); the package must work from npm as it works in the repo.

## Do
- tools/pack-check.mjs: `npm pack --pack-destination <tmp>`; a fresh folder with `npm init -y` and `npm install <tarball>` (offline where the npm cache allows; if it needs the network, say so in the output). From that folder:
  - `npx tinyreel build hello.reel -o hello.svg --no-voice` on a copied examples/hello.reel; the SVG has the player script and `<audio-code>`;
  - `npx tinyreel check --fix` on a copy with a typo;
  - the MCP server (`node_modules/.bin/tinyreel-mcp` or `node node_modules/tinyreel/bin/tinyreel-mcp.js`) over stdio: tools/list (five tools), build with `reel`, rebuild with `edits`, build with `file`, check with `fix: true`.
  - Every relative import in the packed src/ and bin/ files resolves to a packed file (a static scan).
- The packed file list (count, packed and unpacked size) and each check as pass/fail in bench/PACK.md (`--write`).
- Fix what fails, most likely package.json "files". Update the numbers in docs/steps/phase-5/04-release.md if it states sizes.
- Add it to scripts/check.sh only if it takes under 20 s; else note how to run it in the release step file.

## Out of scope
Publishing; changing what the CLI or server do.
