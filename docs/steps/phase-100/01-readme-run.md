# phase-100/01 — The README runs as written

People copy commands from the README first. If one fails, they leave. Phase 93 checked what the package holds; this step checks that what the docs tell people to type works with it.

## Do
- tools/readme-run.mjs: `npm pack` into a temp folder, install the tarball into an empty project there (`npm install <tgz> --offline` or an unpacked copy; no network), copy nothing else from the repo except files a command names (examples/*.reel).
- Collect every command from fenced `bash`/`sh` blocks in README.md and AGENTS.md. Run each in the temp project with `npx tinyreel` (or the bin path) in place of `tinyreel`/`node bin/tinyreel.js`. Skip, with the reason in the table: commands that need a network, an API key, Piper, or the repo itself (`npm run …`, `bash scripts/…`).
- Pass: exit 0, and the output file a command names (`-o x.svg`, `> x.wav`) exists and is not empty.
- Links: every relative link in README.md, AGENTS.md and docs/*.md points to a file in the repo; a `#anchor` matches a heading in it (GitHub's slug rules).
- bench/README-RUN.md (`--write`). Fix each failure in the docs or the package (files list, bin).

## Out of scope
Rewriting the README; links to other sites.
