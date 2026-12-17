# phase-28/01 — Icons on centred text: would re-anchoring fix them?

## Do
- For every covered-text warning in saved answers (bench/WARNINGS.md covers-text) where an icon covers a text with `anchor=middle` (the default): the text's box if it were `anchor=start` at the icon's right edge + 0.25 × icon size. Count where that box clears the icon, stays in the frame and inside its parent (`in=`), and covers no other text or icon.
- Render 10 of them before/after (tools/render.mjs) and look: is the fixed one what the author meant?
- evals/OVERLAP-NOTES.md "Re-anchor". No spend.

## Out of scope
Changing the compiler (02).
