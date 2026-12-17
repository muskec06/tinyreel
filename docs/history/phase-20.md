# Phase 20 handoffs

### phase-20/01-agent-cover-fix — done (fa4220b)
- What exists: evals/agent-v5 (9 runs, judged), `covers` per build in tools/agent-eval.mjs, bench/AGENT.md phase-20 section, evals/AGENT-V5-NOTES.md.
- Result: 9/9 end clean; covered text in 2 of 20 builds, both fixed next build. Gemini login ended as a blank button (judge 1.33): zero warnings by losing the scene.
- Open: runs keep only the last scene, so how the content was lost cannot be seen; keeping every build's reel would show it. Left: none.

### phase-20/02-cover-hint — done (23aeba1)
- What exists: ai/SYSTEM_PROMPT.md example with icon + `anchor=start` (1,298 tokens, D-054), evals/responses/*@v9 (80, full run instead of five briefs: same cap), evals/NOTES.md "v9", MODELS.md on v9.
- Result: clean 66 → 71 of 80, covered texts 7 → 5, `anchor=start` 6 → 13 answers.
- Next step will use: bench/EVAL.md, evals/NOTES.md v9 for the report. Left: none.

### phase-20/03-phase20-gate — done (8ffc7b9)
- What exists: report docs/reports/2026-12-17-phase-20.md, 0.21.0, phase-21 step files (build history, dropped-content note if it pays, gate).
- Next step will use: tools/agent-eval.mjs (`run()`, `--plain`, `--dir`), tools/agent-judge.mjs, bin/tinyreel-mcp.js build result.
- Left: none.
