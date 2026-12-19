# phase-139/01 — How sound travels

A showcase that leans on `repeat=` (phase 138): rings leaving a speaker are one line each instead of a copy per wave.

## Do
- examples/sound-waves.reel: about 20–30 s, one voice with `say +…`, subtitles, a title. A speaker with rings that grow and fade (`scale` + `fade` with `repeat=`), air dots that bunch and spread, a wave line for loud/soft and high/low pitch, an ear at the end. One label with `words` on the voices' start times (`tinyreel vtt`).
- `tinyreel check` with no warnings; look at stills at three times.
- Gallery: README cell, bench row (alphabetical), stills `--update` for the new scene only; other scenes byte-identical.
- Handoff: tokens (`tinyreel tokens`), seconds, lines that use `repeat`.

## Out of scope
Language changes. If something is missing from the language, note it in the handoff for a later phase.
