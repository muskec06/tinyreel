# phase-146/01 — Facing the way

`follow` (D-125) slides a shape along a path but keeps it upright: a car or a plane drives sideways round a bend.

## Do
- An option on `follow` that turns the shape with the path (for example `follow van 0s..4s path=road turn`): the shape is drawn facing right (0°) and rotates about its centre to the path's direction at each sample; angles unwrapped so a turn never goes the long way; with `swing=` it faces the way it moves. Same keyframe name, translate then rotate in one transform. Record the form in DECISIONS.
- Old lines byte-identical (follow without the option too).
- A test (a straight path keeps 0°, a quarter arc ends at 90°, a swing cycle back faces 180°); LANGUAGE.md `### follow`: a sentence, an example with its still.
- The bench counts it as `offset-rotate:auto` on the hand-written form.

## Out of scope
The showcase (step 02).
