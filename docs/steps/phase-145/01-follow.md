# phase-145/01 — Along a path

Shapes can move in straight lines (`move`) or round a centre (`spin`), not along a curve: no ball on an arc, no car on a road, no blood along a vessel.

## Do
- `follow id 0s..2s path=road`: the shape's centre (its `_origin` or bounding-box centre) runs along the `path` named, start to end, with `ease=`; it holds at the end. Works with `repeat=` and `swing=`. Pick and record the form in DECISIONS.
- Compile to `translate` keyframes sampled along the path (enough points that a straight chord never strays more than about 0.5 px from the curve; deterministic numbers, fixed decimals). Path length and points in plain JS for M L H V C S Q T A Z (absolute and relative). No CSS offset-path.
- Errors naming the line: unknown path id, not a path, a path with no length.
- Old lines byte-identical. A test (points on a known line and arc); LANGUAGE.md: a section with an example and its still.
- Use it in one gallery scene where it reads better (for example water-cycle's river or heartbeat's blood); look at stills.
- The guide only if it stays under 1,300 tokens (D-124's keep rule if it changes).

## Out of scope
Rotating the shape to the path's direction (note it for later).
