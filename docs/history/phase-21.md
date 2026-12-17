# Phase-21 handoffs

### phase-21/01-build-history — done (c32020d)
- What exists: tools/agent-eval.mjs keeps `reels` and `holds` (`holds()`: shapes, voices, text chars) per build; evals/agent-v6 (18 runs, judged); bench/AGENT.md phase-21 section; evals/AGENT-V6-NOTES.md.
- Result: 1 large drop in 18 runs (Gemini login: 11 shapes → 1, test scene left at the turn limit), the same brief and model as phase 20's: two runs in all.
- Next step will use: bin/tinyreel-mcp.js build tool (session state), test/mcp.test.js, AGENTS.md step 4. Left: none.

### phase-21/02-dropped-note — done (cb1caaa)
- What exists: bin/tinyreel-mcp.js `dropped()` + per-name last build; note in build result; test in test/mcp.test.js; AGENTS.md step 4; D-055; evals/agent-v6b (one run).
- Result: Gemini login built tests (4 → 2 → 3 shapes), then the full scene (23 shapes) after the note. Progress/steps re-runs stopped: OpenRouter credit is used up (not judged).
- Next step will use: bench/AGENT.md, evals/AGENT-V6-NOTES.md for the gate report. Open: more live evals need OpenRouter credit (owner). Left: none.

### phase-21/03-phase21-gate — done (0fad57f)
- What exists: report docs/reports/2026-12-17-phase-21.md, 0.22.0, phase-22 step files (offline replay of the drop note, threshold only if needed, gate).
- Next step will use: bin/tinyreel-mcp.js `dropped()`, evals/agent-v6*/ `holds`, bench/AGENT.md. Open: OpenRouter credit is used up (owner). Left: none.
