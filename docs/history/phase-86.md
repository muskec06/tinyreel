# Phase-86 handoffs

### phase-86/01-start-time — done (3bcacf2)
- What exists: tools/start-time.mjs (Chromium, median of 3, CPU normal and 4× slower; ready = player controls on screen, decode = first decode at the click) → bench/START-TIME.md. No SVG change.
- Numbers (4× slower): every file is ready in ≤ 170 ms; decode 160–535 ms; slowest open-to-sound is passwords, ~0.7 s, under the 1 s bar.
- Next step will use: bench/START-TIME.md for D-083 (below 1 s: likely change nothing). Run: `node tools/start-time.mjs [names] [--write]` (about 4 min for all).

### phase-86/02-start-sooner — done (3891d62)
- What exists: D-083 (no change): the slowest open-to-sound, CPU 4× slower, is 0.71 s (passwords), under the 1 s bar; player and SVGs unchanged.
- Open: a scene several times longer than passwords would pass 1 s; re-run `node tools/start-time.mjs --write` when a gallery file grows past ~1 MB.
- Next step will use: phase-86/03 gate. Left: none.

### phase-86/03-phase86-gate — done (1b3c042)
- What exists: report docs/reports/2026-12-18-phase-86.md, 0.87.0, phase-87 step files (build from a file over MCP; gate).
- Next step will use: bin/tinyreel-mcp.js, test/mcp.test.js, AGENTS.md, evals/ agent transcripts, bench/EDIT.md. Left: none.
