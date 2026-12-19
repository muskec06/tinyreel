# phase-157/01 — Tides

A showcase of motions working together: a spin with `repeat=`, a child `in=` a spinning shape, a slow `follow`, and `words` keeping a label in step.

## Do
- examples/tides.reel: 20–30 s, one voice, `sub=words`, a wide audience. Seen from above the North Pole: the ocean as an ellipse (long axis toward the Moon), the Earth on top of it turning once a day (`spin earth … 360 repeat=`), a harbour dot and label on the Earth (`in=earth`), the Moon on a large orbit (`follow`, slow, partly off to the side is fine) with the ellipse turning to follow it (`spin` with the same span). A tide label (`words`: high, low, high, low) in step with the harbour passing the bulges. Four or five voice lines: the Moon pulls the near side most, the far side least, so the water stretches into two bulges; the Earth turns through both every day: two high tides and two low ones.
- Gallery routine: build with the Piper voice, other scenes byte-identical, stills (`--update` for the new one), bench row, README gallery cell (next to seasons), intro ratio and launch counts (`tools/readme-numbers.mjs --check`). LOOK at stills at a high and a low tide.

## Out of scope
Language changes (note any form that was missing).
