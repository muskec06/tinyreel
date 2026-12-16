# phase-12/02 — Pick a poster when none is given and the middle is empty

## Goal
An empty poster (10 answers) is often the default middle frame of a scene that clears itself. When the author gave no `poster=`, the compiler may choose.

## Do
- Count how many empty-poster answers set `poster=`. Without `poster=`: if the middle frame is empty, use the time with the most visible shapes (ties: nearest the middle), with a note. With `poster=`: keep the warning.
- Test; gallery byte-identical (every gallery scene sets poster= or has a full middle).

## Out of scope
Pixel analysis.
