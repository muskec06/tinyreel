# Phase 9 handoffs (older)

### phase-9/01-share-links — done (3c6cbc7)
- Found: the playground already had a Share button (`#z=` deflate-raw + base64url); this step adds the Node side
- What exists: tools/share.mjs (shareLink/readCode, `--gallery` lengths: 665–1,985 chars for hand-written scenes, 6,686 for the longest explainer); `tinyreel share file.reel`; LANGUAGE.md links via `language-stills.mjs --links`; tests decode every link
- Checked: a Node-made link opened in Chrome fills the editor with the exact file · Next: phase-9/02 wildcards

### phase-9/02-wildcards — done, not added (72800b9)
- Measured: tools/stagger-savings.mjs now also counts runs that name every shape with a common prefix: 135 runs, 665 tokens (0.24 %) on 517 answers; stagger alone 8,676 (3.1 %)
- Decision: D-036, no wildcards (bar was 1 %); listed in "Tried and rejected" · Next: phase-9/03 agent quality
