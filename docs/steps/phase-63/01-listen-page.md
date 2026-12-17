# phase-63/01 — A listening page

The owner wants to hear the coded sound against its original. tools/listen.mjs writes WAV pairs, but nobody opens a folder of WAVs; a page in the browser can make the same pairs on the spot, since src/synth.js and src/codeaudio.js run there.

## Do
- playground/listen.html (+ a small module beside it): for each row of `sounds()` in tools/sfx-fidelity.mjs (move what the page needs into src/ or a shared module without Node imports), render, encode as the compiler does (HITS / VOICE, short frames), decode; buttons "source", "coded", "A/B" (source then coded); bytes per second and band error per row. Web Audio, no dependencies.
- Link it from the README sound section and from the playground.
- Test: the module computes the same band errors as bench/SFX-FIDELITY.md (Node). Look at a still of the page (tools/render.mjs or playwright screenshot).

## Out of scope
Voices (their Piper originals are not in git); changes to the codec.
