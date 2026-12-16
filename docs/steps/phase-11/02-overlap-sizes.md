# phase-11/02 — Bigger voice overlaps, only if the data says so

## Goal
Voice overlaps > 0.5 s are still warnings (52 answers). Moving a voice further may break its sync with the picture.

## Do
- Histogram of overlap sizes in saved answers; look at five rendered cases around 0.5–1.5 s.
- Raise the nudge limit only if those cases look right after moving; otherwise keep 0.5 s and record why (DECISIONS.md).

## Out of scope
Moving picture motions with the voice.
