# Phase-72 handoffs

### phase-72/01-error-examples — done (8aab47d)
- What exists: `EXAMPLE` (one working line per command) in src/parse.js; `need`, `num`, `pair`, unclosed quote, bad id and unknown id errors end with `e.g. …`; bench/FUZZ.md has "Errors that name their line, by kind".
- Fuzz: 2550 errors in 56 kinds, 99 % show the expected form (was 3 %); still 0 crash, 0 hang. Test: every example line parses and compiles.
- Run: `node tools/fuzz.mjs --write` · Next step will use: FUZZ.md numbers for the gate report.
- Decision: examples live next to the command lists so the parser and the docs can share them. Left: none.

### phase-72/02-phase72-gate — done (2cec8c4)
- What exists: report docs/reports/2026-12-17-phase-72.md, 0.73.0, phase-73 step files (fix eval old vs new messages; gate).
- Next step will use: tools/fuzz.mjs (`mutations`, `fuzz`), tools/repair-eval.mjs (OpenRouter call, usage, cost cap), 7073f73 for the old messages. Left: none.
