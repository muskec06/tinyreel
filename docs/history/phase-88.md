# Phase-88 handoffs

### phase-88/01-agent-files — done (236be7e)
- What exists: tools/agent-eval.mjs `--files` (write_file, edit_file on a temp folder; runs record output tokens, rebuilds by path/by text, scene tokens written); evals/agent-v7 (18 runs, $0.57); bench/AGENT.md phase-88 section; evals/AGENT-V7-NOTES.md.
- Result: all 39 builds by path, 18/18 clean; turns and cost per run up 5–13 %; scene tokens GPT −20 %, Haiku −5 %, Gemini +41 % (rewrites whole files).
- Decision: D-084, `reel` stays first; `file` stays an option. README spend now $14.61.
- Next step will use: phase-88/02 gate. Left: none.

### phase-88/02-phase88-gate — done (a13f854)
- What exists: report docs/reports/2026-12-18-phase-88.md, 0.89.0, phase-89 step files (edits in tinyreel_build; live eval; gate).
- Next step will use: bin/tinyreel-mcp.js (`lastBuild`, file handling), src/near.js `distance`, test/mcp.test.js. Left: none.
