# phase-8/01 — One motion line for many shapes

## Goal
`fade a,b,c 0s..0.5s stagger=0.2` replaces three lines: the commonest repetition in model answers.

## Do
- Motions accept a comma list of ids; `stagger=` shifts each next id's times. Parser expands to plain motions (old files byte-identical).
- Measure on saved eval answers how many lines it would save (tools/ script); prompt row within 1,300 tokens; test; rewrite one example with it and show the bench change.

## Out of scope
Wildcards (`fade q-*`).
