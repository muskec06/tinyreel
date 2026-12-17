# phase-27/02 — `count … pop`, only if most countdowns pop each digit

## Do
- Only if 01 finds a pop on each value in most countdowns: `count n 0s..2s 3..1 pop` scales each new value in (as `scale 0..1 ease=back` over 0.3 s or a fraction of its step), one keyframe animation, deterministic. Test; docs/LANGUAGE.md; prompt mention under 1,300 tokens; DECISIONS line.
- Eval v12 of the four models (cap $0.5): do countdowns move to `count`, and clean answers against v11 (69 of 80).
- Otherwise "skipped" with 01's counts.

## Out of scope
Sounds per value (an `sfx` line stays its own line).
