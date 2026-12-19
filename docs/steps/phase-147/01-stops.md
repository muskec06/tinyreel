# phase-147/01 — Stops along the way

Two `follow` lines on one shape add up (each is its own wrapper), and one line runs the whole path, so delivery-route's van cannot stop at a house.

## Do
- `to=35%` (and `from=`, default: where the previous follow on that shape ended, else 0%) on `follow`: the part of the path a line covers, by distance. Pick the form (percent of length; maybe also an id of a shape the path passes) and record it in DECISIONS.
- Several `follow` lines on one shape make one keyframe timeline in time order; between them it holds where it stopped (and its angle with `turn`). Overlapping spans: an error that names both lines. `repeat=`/`swing=` only on a shape's single follow (error otherwise).
- Old lines byte-identical (a lone follow without from=/to=).
- A test; LANGUAGE.md `### follow`: a sentence and an example.
- delivery-route: the van stops at each house for the voice (`to=` per leg); tokens before and after; stills.
- The bench's hand-written form for a chain: offset-distance keyframes on one offset-path.

## Out of scope
The guide.
