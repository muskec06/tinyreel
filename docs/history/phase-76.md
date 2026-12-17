# Phase-76 handoffs

### phase-76/01-quick-fix — done (b155c67)
- What exists: `quickFix` in src/near.js (exported from src/index.js); playground "fix" button (tools/playground-still.mjs checks it); `tinyreel check --fix` (bin/tinyreel.js, up to 20 fixes, prints `file:line: old → new`); AGENTS.md and README use it.
- Fuzz typos: `--fix` restores 1,017 of 1,140 (89 %); 64 more compile with the id renamed to the typo (a shape's own id misspelt).
- Decision: one fix per recheck (line numbers and later messages can change). Run: `node tools/fuzz.mjs --write`.
- Left: none.
