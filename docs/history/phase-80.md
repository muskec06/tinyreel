# Phase-80 handoffs

### phase-80/01-undo-fix — done (6b0aa37)
- What exists: `applyFix` in playground/index.html (select the changed line, `execCommand('insertText')`, `setRangeText` fallback); Alt+Enter fixes the cursor's line; problems have `tabindex=0`, `role=button`, Enter selects; the help line names Alt+Enter.
- Checked: tools/playground-still.mjs (fix button, Alt+Enter, Ctrl+Z). Left: none.

### phase-80/02-phase80-gate — done (c4d0e23)
- What exists: report docs/reports/2026-12-17-phase-80.md, 0.81.0, phase-81 step files (the playground on a phone; gate).
- Next step will use: the `@media (max-width:820px)` rule and header markup in playground/index.html, tools/playground-still.mjs, Playwright `devices['iPhone 13']`. Left: none.
