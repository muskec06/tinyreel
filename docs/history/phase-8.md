# Phase 8 handoffs (older)

### phase-8/01-stagger — done (6164767)
- What exists: `kind a,b,c time … stagger=s` expands in src/parse.js (one motion per id; also inside parts and with aliases); test in test/parse.test.js
- Measured: tools/stagger-savings.mjs — 439 saved answers, 175 with repeated lines, 825 lines / 8,080 tokens (3.3 %) saveable
- Prompt: one example in "Style that works" (1,299 tokens; trimmed "Start the next after it", easing default wording)
- Example: request-flow 577 → 514 tokens, SVG byte-identical; bench total 6,367 (5.0×) · Decision: D-034
- Next: phase-8/02 pill-and-subs


