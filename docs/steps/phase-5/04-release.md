# phase-5/04 — Release (owner, last)

## Do
- Owner: `npm publish` of the one package `tinyreel` (0.112.0; the name was free on 2026-12-16). It carries both commands: `tinyreel` and `tinyreel-mcp`.
- Owner: push tags v0.2.0 … v0.112.0 (CHANGELOG has one entry per version), set the social preview (docs/social-preview.png), post the launch texts in docs/launch/ (their numbers are checked by tools/readme-numbers.mjs).
- Agent, once published: README MCP config `npx -y -p tinyreel tinyreel-mcp` (there is no separate `tinyreel-mcp` package; plain `npx tinyreel-mcp` would not find it) and `npx tinyreel build` in the quick start.

## Checked (phase-10/04)
- `npm pack`: 47 files, 116.8 KB packed, 327.2 KB unpacked (`node tools/pack-check.mjs --write`, bench/PACK.md: installed from the tarball, the CLI and MCP server work); only the tools users run (render, share, shot3d, split), docs/LANGUAGE.md, ai/, spec/, examples.
- Installed from the tarball into an empty folder: `tinyreel check`, `build --voice none`, `share` work; `tinyreel-mcp` answers initialize and lists its five tools.
- README links are relative; npm shows them as links into the GitHub repository (the `repository` field is set).

## Out of scope
Anything the owner has not approved.
