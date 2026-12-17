# Phase-31 handoffs

### phase-31/01-countdown-example — done (976f5bd)
- What exists: examples/countdown.reel (6 s: `count n 0.4s..3.4s 3..1 pop`, tones on the beats, `say +0.5s`), in docs/gallery, stills (19 scenes), bench (452 vs 2,410 tokens, 5.3×) and the README gallery and bench tables.
- Next step will use: `EXAMPLES` in playground/index.html, the examples list in AGENTS.md if any.
- Run: `node bin/tinyreel.js check examples/countdown.reel`. Left: none.

### phase-31/02-show-it — done (c602e56)
- What exists: the playground's example menu lists countdown (after data-story). AGENTS.md lists no examples (it says not to copy one), so it stays as is.
- Next step will use: the phase-31 commits for the report. Left: none.

### phase-31/03-phase31-gate — done (c3eb8cb)
- What exists: report docs/reports/2026-12-17-phase-31.md, 0.32.0, phase-32 step files (cap model thinking in live evals, rerun Qwen, keep the cap only if it helps, gate).
- Next step will use: the request body in tools/eval.mjs (line ~81), evals/responses/qwen--qwen3.8-flash@v13. Left: none.
