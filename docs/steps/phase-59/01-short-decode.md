# phase-59/01 — The decoder reads short frames

spec/proposals/short-windows.md (adopted, D-074); prototype in tools/short-windows.mjs (`codec`: window shapes, block placement 224 + 64 j, inverse with 2/N scale; check how src/codeaudio.js scales its own inverse before reusing anything).

## Do
- src/codeaudio.js: `xmlToModel` and `domToModel` (both embedded: self-contained) keep `short` and a list of offsets on a frame; `decodeModel` decodes a short frame as 8 inverse MDCTs of 64 and gives its long neighbours start/stop windows. A model without short frames must decode to exactly the samples it does today (test over every gallery file: decoded PCM hash before and after).
- A test that a hand-made model with one short frame (from the prototype's quantised coefficients) decodes as the prototype does.
- spec/CODEAUDIO.md: `short` and per-block `gainOffsetDb` (format v0.2; v0.1 files read as before). Player size through tools if it changes README numbers.

## Out of scope
The encoder (02).
