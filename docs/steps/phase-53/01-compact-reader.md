# phase-53/01 — Readers accept the compact form

Waits for the owner: start only after a yes on spec/proposals/compact-frames.md.

## Do
- `xmlToModel` and `domToModel` read `form="2"` (the forms in tools/compact-frames.mjs); spec/CODEAUDIO.md documents both forms; every old file decodes as before (test on the gallery).

## Out of scope
Writing the form (02).
