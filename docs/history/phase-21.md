# Phase-21 handoffs

### phase-21/01-build-history — done (c32020d)
- What exists: tools/agent-eval.mjs keeps `reels` and `holds` (`holds()`: shapes, voices, text chars) per build; evals/agent-v6 (18 runs, judged); bench/AGENT.md phase-21 section; evals/AGENT-V6-NOTES.md.
- Result: 1 large drop in 18 runs (Gemini login: 11 shapes → 1, test scene left at the turn limit), the same brief and model as phase 20's: two runs in all.
- Next step will use: bin/tinyreel-mcp.js build tool (session state), test/mcp.test.js, AGENTS.md step 4. Left: none.
