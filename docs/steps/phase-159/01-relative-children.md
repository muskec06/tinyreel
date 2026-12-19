# phase-159/01 — Children placed as if relative

Phase 158 found answers like `circle orbit 320,180 1` + `circle planet 120,0 12 in=orbit`: the model meant 120 px right of the pivot, but `in=` children use reel coordinates, so the planet sits at the top-left and spins off the frame.

## Do
- Count first (a one-off script; numbers in the handoff): saved answers (evals/responses*/) with an `in=` child whose position is off the frame or within 0..150 of 0,0 while its parent's centre is at least 100 px from 0,0, and the parent's centre plus the child's position lands inside the frame within 250 px of the parent.
- If 5 or more answers: in src/compile.js a warning on such a child: `circle "planet" is at 120,0, but in= children use reel coordinates; did you mean 440,180 (120,0 from "orbit")?`. A warning, not a move: a child at the corner can be meant. Tests (relative child warns; a child placed in reel coordinates does not; a child near 0,0 whose parent is near 0,0 does not).
- docs/LANGUAGE.md in=: say children use reel coordinates (one sentence if not already). DECISIONS. `node tools/eval.mjs --write`, `node tools/warning-counts.mjs --write` (a kind for it), README counts (`tools/readme-numbers.mjs --check`).
- Fewer than 5: record the count in evals/NOTES.md and stop (step done, no code).

## Out of scope
Moving children automatically; guide changes.
