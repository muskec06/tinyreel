# Phase-30 handoffs

### phase-30/01-eval-v13 — done (07a90c0)
- What exists: eval v13 (v11 prompt, $0.41): 74 of 80 without warnings; v11 rebuilt today 72. evals/NOTES.md "v13"; README runs line lists v6–v13 with today's compiler; spend $13.06.
- Next step will use: bench/EVAL.md v13 failures: 3 voice overlaps, 1 late voice, 2 Qwen answers with no reel line (16,000-token cap).
- Run: `node tools/eval.mjs --write` · `node tools/readme-numbers.mjs --check`. Left: none.

### phase-30/02-v13-causes — done, no fix (f206ddb)
- What exists: evals/NOTES.md v13 causes: 3 voice overlaps at fixed times 0.5–1.1 s early (D-043 case), 2 empty Qwen answers (thinking used the 16,000 tokens), 1 late voice. No compiler fix is right for most.
- Next step will use: v13 numbers for the phase-30 report.
- Decision: none new (D-043 holds). Left: none.
