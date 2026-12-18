# Phase-110 handoffs

### phase-110/01-steady-checks — done (6bf3446)
- What exists: tools/check-spread.mjs (`--runs N --write`, ~9 min for 5) and bench/SPREAD.md; long-check click to sound = median of 3 fresh pages; damage-fuzz prints its longest page answer (D-098).
- Spread over 5 runs: click to sound (median) 289–351 ms of 500 (1.4×); longest task ≤ 51 of 1000; playground freeze ≤ 530 of 2000; damage answer ≤ 8 of 2000.
- Proof: a player delayed 1.5 s (by hand, reverted) measured 1,882 ms and failed long-check.
- Open: the first check.sh after a container restart measured a median of 542 ms (343, 552, 542); not reproduced in 4 later runs (283–335). Watch it; a slower machine needs its own spread run. Next: the gate.
