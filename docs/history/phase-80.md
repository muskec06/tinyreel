# Phase-80 handoffs

### phase-80/01-undo-fix — done (6b0aa37)
- What exists: `applyFix` in playground/index.html (select the changed line, `execCommand('insertText')`, `setRangeText` fallback); Alt+Enter fixes the cursor's line; problems have `tabindex=0`, `role=button`, Enter selects; the help line names Alt+Enter.
- Checked: tools/playground-still.mjs (fix button, Alt+Enter, Ctrl+Z). Left: none.
