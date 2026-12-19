# Phase-140 handoffs

### phase-140/01-back-and-forth — done (5548d3a)
- What exists: `swing=n` (1–500) on move/fade/scale/spin: cycles alternate start→end, end→start with no jump; holds where the last ends; with `repeat=` on one line it is an error; a swung fade must be its shape's only fade. repeatKf(…, back). Test; LANGUAGE `### repeat` gains a pendulum example and `swing` still. D-122.
- sound-waves: `move cone 0.9s..1.1s to=6,0 swing=16` (was repeat=13, jumped back); same 1,098 tokens; other scenes byte-identical; stills 28 match.
- Next step will use: phase-140/02 gate (0.141.0). Open: not in the guide (1,299 tokens). Left: none.

### phase-140/02-phase140-gate — done (9867b65)
- What exists: report docs/reports/2026-12-19-phase-140.md, 0.141.0, phase-141 step files (pendulum-clock showcase; gate).
- Next step will use: `swing=`/`repeat=` (LANGUAGE `### repeat`), `words` on cue, examples/sound-waves.reel as a model. Left: none.
