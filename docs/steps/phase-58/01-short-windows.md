# phase-58/01 — Short windows for attacks, prototyped

bench/SFX-FIDELITY.md: pre-echo before a click is about −12 dB and before a snare −11 dB against the sound's loudest 5 ms; more coefficients barely move it (D-072). The frame holding the attack spreads its quantisation error over a 46 ms window.

## Do
- tools/short-windows.mjs (no src/ change): detect attack frames (energy jump), code them as N short MDCTs with window-shape transitions (a known MDCT block-switching scheme, written from its description; no copied code), quantise with the same q9 ladder, decode, and measure with tools/sfx-fidelity.mjs `measure` on every sfx and drum hit and with tools/voice-fidelity.mjs `compare` on a voice (Piper if set). Bytes from a candidate text form.
- spec/proposals/short-windows.md: the candidate form (how a short frame is written, how old decoders would see it), numbers, status "proposal". bench/SHORT-WINDOWS.md. A test of the prototype's perfect reconstruction without quantisation.

## Out of scope
Changing src/ or the format (59, if adopted).
