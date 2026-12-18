# phase-131/01 — Stacked bars

Phase 130's compound-interest scene needed three `chart` lines on top of each other, with box heights computed by hand (240, 101.38, 48.96), because each chart scales to its own largest value. A model would not find that.

## Do
- A bars chart whose values come in parts draws stacked bars: the smallest clear form is your choice (for example `bars 1000/0/0,1000/350/53`, bottom to top, `fill=#a,#b,#c` one color per part); one scale for the whole bar; parts have their own ids (for example `id-1`, `id-1b`, `id-1c`) so they can grow or change color on their own; the value shown over a bar is its total unless `values=` says otherwise. Record the form in DECISIONS.
- A part grows from the top of the part below it (`scale id-1b … 0..1` keeps its foot on the part below).
- Old charts compile byte-identical (gallery md5 unchanged except compound-interest).
- LANGUAGE.md: a short paragraph in `### chart` with an example and its still; a parse test (ids, heights on one scale, an error for an uneven number of parts).
- compound-interest rewritten with one chart line: tokens before and after in the handoff; its still matches or is updated on purpose.
- ai/SYSTEM_PROMPT.md only if it stays under 1,300 tokens; otherwise LANGUAGE.md only, noted.

## Out of scope
Line charts; other scenes.
