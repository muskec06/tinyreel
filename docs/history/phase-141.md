# Phase-141 handoffs

### phase-141/01-pendulum-clock — done (72221a7)
- What exists: examples/pendulum-clock.reel (21 s, 5 voice lines, `sub=words`): pendulum `spin … swing=19`, escape wheel (an 8-tooth poly) `spin … 45 repeat=12 ease=out` in step with the swings, ticks as `drums "h." bpm=60`, a second gear, hands. 1,019 tokens (`tinyreel tokens`), bench 984 vs 6,767 (6.9×). Gallery cell, bench row, stills (29); other scenes byte-identical.
- Bench: nineteen scenes 15,343 vs 94,736 (6.2×). Open: a hand that ticks round (a turn in steps that add up) needs a line per step; the second hand sweeps instead. Repeat only fakes it on symmetric shapes.
- Next step will use: phase-141/02 gate (0.142.0). Left: none.
