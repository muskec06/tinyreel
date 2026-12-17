# Phase-76 handoffs

### phase-76/01-quick-fix — done (b155c67)
- What exists: `quickFix` in src/near.js (exported from src/index.js); playground "fix" button (tools/playground-still.mjs checks it); `tinyreel check --fix` (bin/tinyreel.js, up to 20 fixes, prints `file:line: old → new`); AGENTS.md and README use it.
- Fuzz typos: `--fix` restores 1,017 of 1,140 (89 %); 64 more compile with the id renamed to the typo (a shape's own id misspelt).
- Decision: one fix per recheck (line numbers and later messages can change). Run: `node tools/fuzz.mjs --write`.
- Left: none.

### phase-76/02-phase76-gate — done (8b334ea)
- What exists: report docs/reports/2026-12-17-phase-76.md, 0.77.0, phase-77 step files (fix through MCP; gate).
- Next step will use: `quickFix` (src/near.js), the `check --fix` loop in bin/tinyreel.js, `tinyreel_check` in bin/tinyreel-mcp.js and its tests. Left: none.
