# Phase-32 handoffs

### phase-32/01-think-cap — done (3518a34)
- What exists: tools/eval.mjs `--think N` (OpenRouter `reasoning.max_tokens`); Qwen v13b with 6,000: no empty answer, but valid 18, clean 14 (v13: 18, 18), $0.02. evals/NOTES.md "v13b"; spend $13.08.
- Next step will use: those counts: the cap does not help, so 02 keeps runs as they are.
- Run: `node tools/eval.mjs --live --model … --think 6000`. Left: none.

### phase-32/02-think-default — done, not default (28443d7)
- What exists: D-064: live evals keep full thinking; `--think` stays for trials. "Tried and rejected" has the line.
- Next step will use: phase-32 numbers (v13 vs v13b) for the report. Left: none.

### phase-32/03-phase32-gate — done (9e9f2d2)
- What exists: report docs/reports/2026-12-17-phase-32.md, 0.33.0, phase-33 step files (launch posts checked like the README, then brought up to date, gate).
- Next step will use: the entries list in tools/readme-numbers.mjs, docs/launch/*.md. Left: none.
