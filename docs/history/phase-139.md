# Phase-139 handoffs

### phase-139/01-sound-waves — done (b3f6004)
- What exists: examples/sound-waves.reel (23 s, 7 voice lines on `say +0.3s`, `sub=words`): cone shake (`move … repeat=13`), three rings (`scale`/`fade … repeat=3`), loud/soft and high/low waves drawn in turn, a wave reaching an ear; `words` on the voices' start times. 1,098 tokens (`tinyreel tokens`), bench 1,067 vs 7,569 (7.1×). Gallery cell, bench row, stills (28 scenes); other scenes byte-identical.
- Bench: eighteen scenes 14,359 vs 88,053 (6.1×). Open: a back-and-forth move (a swing) still needs two lines per cycle; `repeat=` restarts from the start value.
- Next step will use: phase-139/02 gate (0.140.0). Left: none.
