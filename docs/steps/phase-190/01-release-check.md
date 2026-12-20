# phase-190/01 — Release check

The owner agreed (2026-12-20): stop adding example + edit rounds and prepare the release (phase-5/04, the owner's step).

## Do
- `node tools/pack-check.mjs --write` from a fresh tarball: size, files, CLI and MCP server from the install; nothing from evals/ or docs/gallery in the package.
- Every scene the README shows has media: the Pages workflow builds `media/<name>.mp4` and `.jpg` for every example (read the workflow; if a list is kept by hand, make it follow examples/ and test it, as the playground now is).
- docs/launch/RELEASE.md: the owner's checklist in order, with the exact commands (npm login/publish, one tag for the release with the CHANGELOG as its notes; whether to tag every past version is the owner's call, the default is one tag), the social preview, which launch text goes where, what the agent changes right after publishing (README `npx` lines).

## Out of scope
Publishing, tagging or posting (owner only).
