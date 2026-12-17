# Phase-73 handoffs

### phase-73/01-fix-eval — done (290fbd6)
- What exists: tools/fix-eval.mjs (`sample`, `keepsScene`, `sameLine`, old messages from git 7073f73 in a temp folder), answers in evals/fix/{old,new}, bench/FIX.md.
- Result (claude-haiku-5.5, 30 scenes, $0.06): 100 % clean both ways; keeps the scene 21 → 24, original line back 12 → 15. A lean, not proof.
- Found: the model rewrites `period=1.2s` as `period=1.2` (the system prompt's form), and some answers drop a line with the broken one.
- Run: `node tools/fix-eval.mjs --write` (no network) · Decision: messages stay as they are; no more prompt or message work for this.
- Left: none.
