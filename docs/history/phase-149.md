# Phase-149 handoffs

### phase-149/01-projectile — done (fd0f9ab)
- What exists: examples/projectile.reel (19.5 s, 5 voice lines, `sub=words`): three quadratic parabolas for one speed (30°/60° land at 381 px, 45° at 440 px), drawn with `draw` while the ball follows each (three `follow … turn` legs on three paths, one timeline), an arrow `in=ball` turning with it, a gravity arrow, marks and a label that changes with `words`. 784 tokens; bench 745 vs 5,405 (7.3×). Gallery cell, bench row, stills (32); others byte-identical.
- Bench: 22 scenes 17,736 vs 114,297 (6.4×). Open: between legs the ball jumps back to the hand (fine here); a ball that stays hidden between throws needs a fade chain.
- Next step will use: phase-149/02 gate (0.150.0). Left: none.

### phase-149/02-phase149-gate — done (a147455)
- What exists: report docs/reports/2026-12-19-phase-149.md, 0.150.0, phase-150 step files (edit-eval cases on repeat/swing/follow, live; gate).
- Next step will use: tools/edit-eval.mjs (--self, --live, --write), evals/edits.jsonl, evals/edit-bases/, evals/EDIT-NOTES.md. Left: none.
