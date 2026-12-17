# phase-80/01 — Playground fixes you can undo

The playground's "fix" button sets the editor's value, which wipes the browser's undo history: Ctrl+Z cannot take a fix back.

## Do
- Apply a fix as an edit of the changed line only (select it, then `document.execCommand('insertText')`, falling back to `setRangeText` where that is missing), so Ctrl+Z restores the line.
- Problems list: each problem is focusable (`tabindex=0`, `role=button`), Enter selects its line; the fix button stays a real button.
- Alt+Enter in the editor applies the fix for the problem on the cursor's line (the first one if several). Name the key in the playground's help or hint line.
- tools/playground-still.mjs: a fix by Alt+Enter, then Ctrl+Z brings the typo back.

## Out of scope
Fixes without a did-you-mean; other editor features.
