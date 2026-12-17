# phase-15/01 — What models make, on one page

## Goal
The eval has 700 saved one-pass answers, but nobody sees them. A page of real answers (not picked by hand for beauty: one rule for all) shows what a model writes from one line of brief.

## Do
- tools/models-page.mjs: for the v7 answers (four models × 20 briefs), write docs/MODELS.md: per brief, the brief text and one row of four stills (one per model) with tokens, warnings and a playground link (tools/share.mjs). Stills are rendered on Pages like the language stills (media/models/*.png), not committed; `--check` compiles all and checks the links. Pages workflow step.
- LOOK at a few stills locally; README links the page from the eval paragraph.

## Out of scope
Ranking or judging the answers (bench/EVAL.md and the judge do that).
