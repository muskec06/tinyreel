# phase-122/01 — An algorithm explainer in the gallery

The owner asked for a new showcase example. The gallery has codec explainers, a data story, product demos and an agent edit, but no algorithm explainer, a common ask for teaching videos.

## Do
- `examples/binary-search.reel`: a narrated explainer of binary search, about 25–35 s, one voice (as the other English gallery scenes), subtitles. A sorted row of numbered boxes; low, mid and high markers that move; the dropped half fades; a step counter; the closing point (about 20 steps for a million items).
- Written as an agent would write it, with today's language only; keep it under 1,000 tokens (`tinyreel tokens`). If something cannot be written, note it and leave it for its own step.
- `tinyreel check` clean; look at stills (`node tools/render.mjs … --still N`); add it to the gallery build, README showcase and stills (`node tools/stills-check.mjs --update` for the new one only); bench and readme-numbers.

## Out of scope
New commands or player changes.
