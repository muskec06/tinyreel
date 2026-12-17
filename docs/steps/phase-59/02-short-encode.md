# phase-59/02 — The encoder writes short frames

## Do
- `encodeTrack` detects attacks (as tools/short-windows.mjs `attacks`) and codes those frames short, for every kind; noise bands as today. `trackToXml` writes `short="8"` and the offsets list.
- Gallery rebuilt (voices reused where the text is unchanged; voices re-encoded from their engines only if needed — note it), bench/SFX-FIDELITY.md, bench/VOICE-FIDELITY.md (needs Piper), bench/QUALITY.md and README numbers through tools; look at one still. A test that a click track has a short frame and less pre-echo than with long frames.

## Out of scope
Other short-block sizes.
