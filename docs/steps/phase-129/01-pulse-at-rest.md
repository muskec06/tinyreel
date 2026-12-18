# phase-129/01 — Pulse at rest

Phase 128 found that `pulse id 26s..28s min=0.5` makes the shape sit at 0.5 opacity from 0 s to 26 s and again after 28 s: the keyframes start and end at `min`. A shape that fades in early and pulses later looks half-faded until then; a model would not expect it.

## Do
- In the compiler's pulse keyframes, the shape is at full opacity before the span and after it; inside the span it blinks as before (down to `min` and back, one period at a time).
- A compile test: the keyframes before the span and after it are 1.
- Count the saved model answers where a pulsed shape shows before or after its pulse (they looked half-faded); note it.
- Gallery: rebuild; for each scene whose SVG changes, look at a still before the pulse and update the stills on purpose (`node tools/stills-check.mjs --update`), saying which in the handoff. LANGUAGE.md's pulse line says it rests at full opacity.

## Out of scope
Other motions; the player.
