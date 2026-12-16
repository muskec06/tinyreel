# phase-11/01 — A voice past the end lengthens the reel

## Goal
"voice ends after the reel" is in 49 saved answers, the most common warning with voice overlaps. Most miss by a fraction of a second.

## Do
- Measure how far voices run past the end in saved answers (tools/warning-counts.mjs or a small script).
- If most are short: when the last voice ends ≤ N s after the reel (N from the data), lengthen the reel to voice end + 0.3 s with a note; longer stays a warning. `part`/`auto` reels: lengthen the last part. Test; gallery byte-identical.

## Out of scope
Cutting or speeding up speech.
