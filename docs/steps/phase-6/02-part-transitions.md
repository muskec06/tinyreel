# phase-6/02 — Part transitions

## Goal
`part 8s name in=fade|slide|wipe` gives a cut between parts without extra motion lines.

## Do
- Parser adds the motions (0.4 s) to the part's own shapes; old files byte-identical; prompt row inside 1,300 tokens; test.
- passwords.reel uses it; stills at a boundary.

## Out of scope
Transitions that need the previous part's pixels (cross-dissolve of screenshots).
