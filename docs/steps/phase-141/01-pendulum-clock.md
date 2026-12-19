# phase-141/01 — The pendulum clock

A showcase for `swing=` (phase 140) and `repeat=` (phase 138): a clock that keeps time is mostly motion that repeats.

## Do
- examples/pendulum-clock.reel: about 20–30 s, one voice with `say +…`, subtitles, a title. A pendulum swinging (`spin … swing=`), an escape wheel that steps one tooth per swing, gears turning the hands, a second hand that ticks; ticks with `sfx`. One label with `words` on the voices' start times (`tinyreel vtt`).
- `tinyreel check` with no warnings; look at stills at three times.
- Gallery: README cell, bench row (alphabetical), stills `--update` for the new scene only; other scenes byte-identical.
- Handoff: tokens (`tinyreel tokens`), seconds, lines that use `swing`/`repeat`.

## Out of scope
Language changes; note anything missing for a later phase.
