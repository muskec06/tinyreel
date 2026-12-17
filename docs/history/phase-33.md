# Phase-33 handoffs

### phase-33/01-launch-numbers — done (3bb1501)
- What exists: `launchNumbers()` in tools/readme-numbers.mjs: 11 numbers in the four posts checked like the README's (check.sh fails on a stale one). Fixed: nine → ten scenes, 6,393/32,379 → 6,845/34,789, 7 → 8 KB player.
- Next step will use: docs/launch/*.md as they are now.
- Run: `node tools/readme-numbers.mjs --check`. Left: none.

### phase-33/02-launch-news — done (6b75ce2)
- What exists: the posts now give the model eval (155 of 160 compile, 74 of 80 clean), the edit eval and `count … pop` (Show HN); r/LocalLLaMA lost its stale "no eval yet". 18 launch numbers are checked; phase-5/04 says so.
- Next step will use: the phase-33 commits for the report. Left: none.

### phase-33/03-phase33-gate — done (00ab7b6)
- What exists: report docs/reports/2026-12-17-phase-33.md, 0.34.0, phase-34 step files (the long briefs with today's prompt, sort what goes wrong, gate).
- Next step will use: tools/eval.mjs `--set long`, evals/responses-long/, evals/NOTES.md "Long videos, wider" (phase 6). Left: none.
