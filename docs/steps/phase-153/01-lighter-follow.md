# phase-153/01 — Lighter follow

orbits (phase 152) shows `follow` costs 40–80 KB a planet: followKf writes one keyframe row per 2 px of path for every cycle, up to 800, and keeps the rows of a repeat that runs past the reel end (all at 100 %).

## Do
- followKf: choose rows by error. Keep a sample only when dropping it would move the shape more than 0.25 px from the path (and, with `turn`, the angle more than 2°) between its neighbours; ease is applied before choosing, so eased legs keep their timing. Straight paths need two rows a leg.
- Rows at or after the reel end: drop them and end on the value at the end (as clipEnd does for kf).
- Test: for a circle, an eased leg, a swing and a turn, positions sampled every 0.01 s from the old and new keyframes differ by at most 0.3 px (write the old sampler in the test from the rows). Deterministic.
- Rebuild the gallery: only scenes with follow change (water-cycle, delivery-route, projectile, orbits); stills check passes (update only if a cell changes within tolerance, say why); report sizes before/after in the handoff; README size column (bench).

## Out of scope
offset-path output; language changes.
