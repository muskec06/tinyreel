# phase-127/01 — Draw without a dot

Phase 126 found that `draw id 3s..4s` on a path with `cap=round` shows a dot at the path's start from 0 s to 3 s: the undrawn stroke is a zero-length dash, and caps are painted on it. git-branch hides it with a short `fade` at the draw's start; a model would not know to.

## Do
- In the compiler's draw keyframes, an undrawn stroke shows nothing with any cap (for example a dash gap longer than the path plus the stroke width, so the dash sits past the end); the drawn part looks as before.
- A compile test (the keyframes before the span), and a rendered check that a capped path shows no pixels before its draw.
- Count the saved model answers with a draw on a round- or square-capped stroke that starts after 0 s (they had the dot); note it.
- Remove git-branch's two workaround fades; gallery stills unchanged (`node tools/stills-check.mjs`), other gallery files only where a draw on a capped stroke changes.

## Out of scope
Other motions; the player.
