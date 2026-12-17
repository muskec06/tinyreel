# Phase-52 handoffs

### phase-52/01-compact-frames — done (835aba4)
- What exists: tools/compact-frames.mjs (writer + reader, tools only) → bench/COMPACT-FRAMES.md: gallery voice track text 743,802 → 571,411 bytes (−23.2 %), 45 of 45 tracks read back to the same model. spec/proposals/compact-frames.md: the form (`<g d>`, `<c o b [f]>`, `<n l h k>`, frames written only after gaps), `form="2"` for compatibility. Test in eval.test.js.
- Open (owner): adopt it as a second form? It touches the spec and every player.
- Next step will use: the phase-52 gate. Left: none.
