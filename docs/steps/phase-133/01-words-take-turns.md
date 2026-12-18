# phase-133/01 — Words that take turns

moon-phases needs nine texts and sixteen fade lines to show one label that changes (new moon, crescent, first quarter, …). A label that changes is common: phases, steps, states, years.

## Do
- One motion line makes a text show words one after another: your choice of form (for example `words id 9s..25s "new moon,crescent,first quarter"` evenly spaced across the span, the first shown before it and the last after it), each change a quick cross-fade (about 0.2 s). The text's own words are what shows before the span if none are given. Record the form in DECISIONS.
- Deterministic output; byte-identical output for scenes that do not use it.
- A test (the keyframes and the texts it makes; an error that names the line for an empty list), LANGUAGE.md section with an example and its still.
- moon-phases rewritten with it: tokens before and after in the handoff; its stills match or are updated on purpose.
- ai/SYSTEM_PROMPT.md only if it stays under 1,300 tokens; otherwise LANGUAGE.md only, noted.

## Out of scope
Numbers (that is `count`); other scenes.
