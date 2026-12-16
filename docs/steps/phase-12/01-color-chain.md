# phase-12/01 — Several colors on one shape

## Goal
"a second color on X overrides line N" (6 answers in bench/WARNINGS.md): models change a shape's colour more than once (a countdown ring goes green → amber → red). Today only one `color` per id and property works.

## Do
- Merge all `color` motions of one id and property into one keyframe animation in time order (hold between them); overlapping spans stay a warning. Old files with one color stay byte-identical.
- Prompt: drop "one `color` per id and property" if the rule is gone (stays under 1,300 tokens); test; `warning-counts --write`.

## Out of scope
Colour spaces or gradients.
