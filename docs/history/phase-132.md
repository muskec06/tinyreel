# Phase-132 handoffs

### phase-132/01-moon-phases — done (8a24d35)
- What exists: examples/moon-phases.reel (30 s, 1,318 tokens vs 7,051 for its SVG + CSS, 304 KB): sunlight from the left, the Moon orbits the Earth (`spin moon … -360 origin=200,180`) with its lit half in it (`in=moon`) spun back `360` about the Moon's centre, so the lit half always faces the Sun; on the right eight phases as paths and texts taking turns; gallery row, bench, stills (26).
- Hard with today's language: each phase is its own path and its own label with two fades (14 shapes, 32 fade lines); a shape whose path changes over time (or a lit fraction of a circle) would make it a few lines. The counter-spin trick worked first time.
- Bench total sixteen scenes 12,679 vs 74,552 (5.9×); readme-numbers words up to twenty.
- Next step will use: phase-132/02 gate (0.133.0).
