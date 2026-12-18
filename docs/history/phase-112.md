# Phase-112 handoffs

### phase-112/01-warm-start — done (9440d3a)
- Where the time went (5 min, before): worker made and text posted within 10–50 ms of the click; the part came back at 210–230 ms (worker boot + cold decode). So: `warm()` on pointerenter / focus (once) calls askPart for the position a click would play.
- Result: click after a 0.8 s hover 6–10 ms; plain click ~210 ms (median); spread worst median 273 ms (1.8×). bench/LONG.md has an "after a hover" column.
- many-check: a 13th check, no worker on load for untouched videos. Gallery rebuilt, stills 21, tests 145, a11y/embed/damage ok. Player 13.5 KB.
- Note: a hover also starts the whole-mix decode once the file is in (off the main thread). Next step will use: the gate. Left: none.
