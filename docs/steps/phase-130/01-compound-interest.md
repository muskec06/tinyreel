# phase-130/01 — Money over time

The gallery has a data story (bars by quarter) but nothing that makes a number grow in a way everyone feels. Compound interest is the classic: slow at first, then steep.

## Do
- examples/compound-interest.reel: about 20–30 s, one voice (`say`), subtitles. 1,000 saved at 7 % a year; bars for every fifth year (0, 5, … 30) grow one after another; the total counts up with `count`; the interest earned on earlier interest is a second color stacked on each bar (simple interest below, the rest above). Numbers computed (1,000 × 1.07^n, simple 1,000 × (1 + 0.07 n)) and listed in the handoff, rounded to whole units.
- Today's language only (`chart` or `rect` + `scale`, `count`, `color`, `fade`); note what was hard.
- Gallery (README cell, docs/gallery), bench row, stills (`--update` for the new scene), README numbers; Piper voices.
- pythagoras: add back `pulse ec` after the equation appears (a pulse now rests at full); its stills stay matching or are updated on purpose.

## Out of scope
Language changes; other scenes.
