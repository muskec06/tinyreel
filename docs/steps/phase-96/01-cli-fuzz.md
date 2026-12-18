# phase-96/01 — The CLI under bad input

Phase 95 found a crash and a hang in the MCP server with a fixed list of bad requests. The CLI (bin/tinyreel.js) is what agents and people run most; a stack trace there is noise an agent has to read.

## Do
- tools/cli-fuzz.mjs: in a temp folder, run each command of `tinyreel --help` (build, check, stats, audio, wav, vtt, tokens, share, voice) with bad input: no arguments; an unknown command; unknown flags; a flag without its value (`-o`, `--lang`, `--sr`, `--voice`); a missing path; an empty file; a binary file; a 5 MB file; a folder; a .reel given where an SVG or WAV is expected and the reverse; `-o` into a missing folder and onto the input file; `--lang zz`, `--sr 0`, `--sr abc`, `--voice nope`. Each run with a 20 s limit and TINYREEL_VOICE=none where it builds.
- Count per run: exit code (0 for an error is a bug), a stack trace in stderr (`at …` lines or `node:internal`) as a crash, one-line messages, runs over 20 s, files changed outside the temp folder (snapshot of the repo's examples/ and docs/gallery/). bench/CLI-FUZZ.md (`--write`).
- Fix every crash, wrong exit code and hang in bin/tinyreel.js with a message that says what to do; a test per fix (test/cli.test.js or the CLI test file); re-run until clean.

## Out of scope
New commands; the MCP server.
