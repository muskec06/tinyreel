# Phase-137 handoffs

### phase-137/01-words-on-cue — done (d7986a2)
- What exists: `words id 4.2s,7.5s "a,b,c"` gives each change time (n − 1 for n words), the span form byte-identical (D-120); test (keyframes, wrong count, times backwards); LANGUAGE.md sentence.
- water-cycle: narration on `say +0.4s`, label on the voices' start times from `tinyreel vtt`, visuals shifted with their voice; 21 s → 18 s; 954 → 978 bench tokens (the time list costs 24); stills 27 match.
- Not in the guide (1,299 tokens). Bench total seventeen scenes 13,439 vs 80,804 (6.0×).
- Next step will use: phase-137/02 gate (0.138.0).

### phase-137/02-phase137-gate — done (168200b)
- What exists: report docs/reports/2026-12-19-phase-137.md, 0.138.0, phase-138 step files (`repeat=n` on move, fade, scale, spin; gate).
- Next step will use: motionCss and kf in src/compile.js (move offsets add up: check how repeats meet the running sum), docs/LANGUAGE.md motion section, examples/water-cycle.reel. Left: none.
