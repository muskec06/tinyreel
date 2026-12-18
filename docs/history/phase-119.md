# Phase-119 handoffs

### phase-119/01-cold-worker — done (11bbe69)
- Found (probe at a quarter core): worker start 60–170 ms; first decode the rest (3 s part 489 ms cold, 361 warm; 1 s part 250 ms); a warm-up job did not help (138 + 352 ms).
- What exists: first part 1 s, each next part twice as long up to 15 s (D-106, replaces D-103); fix: a play from 1e-15 s before a part's first sample threw on a negative offset and hung on "…" (1 in 5 runs of three quick seeks; test added, fails on the old player).
- Numbers: quarter core click 1.2–1.5 → 0.78–1.06 s, after a hover 0.3–0.5 → 0.06–0.12 s, waits 0; 1× long-check 10 min ~60 ms; slow-check both pass.
- Next step will use: phase-119/02 (first frame's layout). Left: none.
