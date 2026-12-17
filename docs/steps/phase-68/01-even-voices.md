# phase-68/01 — Even voices

After D-077 every voice is brought to −19 dBFS, but a voice whose peak would pass −1 dBFS gets less gain: bench/LOUDNESS.md shows app-tap and explain-windowing about 2 dB under the rest.

## Do
- List each gallery voice track: active level, peak, crest factor, gain given (tools/loudness.mjs).
- A look-ahead peak limiter for `say` samples before encoding (src/compile.js), deterministic, touching only peaks above what VOICE_DB needs (attack ~1 ms, release ~50 ms). Measure against the Piper original with tools/voice-fidelity.mjs: adopt only if SNR and band error move by at most 0.1 dB; listen to a pair (tools/listen.mjs). Re-voice the scenes it changes; record the decision.
- If it does not pass: a DECISIONS line and a Tried-and-rejected line.

## Out of scope
The player's mix normaliser.
