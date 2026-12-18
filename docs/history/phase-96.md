# Phase-96 handoffs

### phase-96/01-cli-fuzz — done (d9c9ae1)
- What exists: tools/cli-fuzz.mjs (56 runs, fresh inputs each run, 20 s limit; checks exit codes, stack traces, overwritten inputs, stray writes) → bench/CLI-FUZZ.md; test/cli.test.js.
- Before: 12 wrong exit codes, among them `build -o` onto the input (replaced the .reel). After: 56 of 56 as expected, 0 stack traces.
- bin/tinyreel.js: `opt` refuses a flag without value; `rest()` refuses unknown flags and missing files; `svgFile` for stats/wav/vtt; `notInput` for build/wav/audio; `--sr` 8000–48000; `--reuse` must exist; a non-.reel scene builds to `<name>.svg`.
- Run: `node tools/cli-fuzz.mjs [--write]` (about 5 s; in scripts/check.sh from the gate). Next step will use: phase-96/02 gate. Left: none.

### phase-96/02-phase96-gate — done (0bf8f8b)
- What exists: report docs/reports/2026-12-18-phase-96.md, 0.97.0, tools/cli-fuzz.mjs in scripts/check.sh, phase-97 step files (playground fuzz; gate).
- Next step will use: playground/ (editor, build, share), tools/playground-still.mjs (local server, Playwright). Left: none.
