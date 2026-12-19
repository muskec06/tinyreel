# phase-168/01 — Doppler

A showcase of sound in the scene: the effect is heard, not only seen.

## Do
- examples/doppler.reel: 20–30 s, one voice, `sub=words`, a wide audience. A road, a listener, a car with a siren moving past (`move`); rings leaving the car at even times from where it was (circles that `scale` up and `fade` out), so they bunch up ahead and spread out behind. A two-tone siren with `notes` (low volume under the voice): higher while the car comes, lower after it passes. Four or five voice lines, `say +0.3s`.
- Gallery routine: build with the Piper voice, other scenes byte-identical, stills (`--update` for the new one), bench row, README gallery cell, intro ratio and launch counts (`tools/readme-numbers.mjs --check`). LOOK at stills; listen check: `node bin/tinyreel.js wav` and compare the siren pitch before and after the pass (a short script or the spectrum in tools/ if there is one).

## Out of scope
Language changes (a pitch glide would be one: note it if it was missed).
