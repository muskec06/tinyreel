# Phase-128 handoffs

### phase-128/01-pythagoras — done (417096c)
- What exists: examples/pythagoras.reel (29 s, one voice, `sub=words`, 1,084 tokens vs 6,760 for its SVG + CSS, 493 KB): four triangles in a square leave c², slide (three `move`s, no `spin` needed) and leave a² and b²; README gallery row, bench row, stills (24 scenes), Piper voices.
- Bench total fourteen scenes 10,564 vs 60,073 (5.7×); readme-numbers counts a scene over 15 s as long (D-114).
- Found: `pulse` holds its low opacity before its span (the c² on the right sat at 0.5 from its fade to the pulse); dropped the pulse. A model would not expect that.
- Next step will use: phase-128/02 gate (0.129.0); the pulse finding is a candidate for phase 129.

### phase-128/02-phase128-gate — done (166d460)
- What exists: report docs/reports/2026-12-18-phase-128.md, 0.129.0, phase-129 step files (pulse rests at full opacity before and after its span; gate).
- Next step will use: the pulse keyframes in src/compile.js, docs/LANGUAGE.md, tools/stills-check.mjs, evals/responses*. Left: none.
