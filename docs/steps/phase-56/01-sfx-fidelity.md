# phase-56/01 — Effects and music against their source

The synths (src/synth.js) are exact sources, so each sound can be compared with what the player plays back. Voices were measured in phases 53–55; effects, drums and notes never were.

## Do
- tools/sfx-fidelity.mjs → bench/SFX-FIDELITY.md: for every sfx name, each drum hit (k s h) and one notes line per wave, render at SR, encode as compile does (knot 1 for sfx and drums; the scene preset), decode, and report: band error, peak level change, energy in the 30 ms before the onset against the source (pre-echo), level in the silence after the tail, bytes.
- A test for the tool's measures on a made-up case (a click with added noise before it is seen).

## Out of scope
Changing the encoder (02).
