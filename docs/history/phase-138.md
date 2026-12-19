# Phase-138 handoffs

### phase-138/01-repeat — done (a4f0410)
- What exists: `repeat=n` (1–500) on move/fade/scale/spin spans, written as keyframes that restart at the start value each cycle and hold the end value after; a repeated fade must be its shape's only fade. Compile test, LANGUAGE `### repeat` + still. D-121.
- water-cycle rain: 4 drops with `repeat=3`, was 7 drops (1,011 → 864 tokens by `tinyreel tokens`; bench 831). Bench 13,292 vs 80,484 (6.1×).
- Next step will use: the gate plans phase 139. Run: `bash scripts/check.sh`. Open: repeat is not in the guide (1,299 tokens). Left: none.
