# phase-5/02 — Chart shape

## Goal
Data stories in one line: `chart id x,y WxH bars 12,18,9,24 labels=Q1,Q2,Q3,Q4` (bars or line), drawn as plain shapes.

## Do
- Shape `chart` (bars, line); its parts get ids `<id>-1..n` so existing motions (`scale`, `draw`, `fade`) animate them.
- Rewrite data-story.reel with it; bench shows the token change honestly.
- SYSTEM_PROMPT row within budget, test.

## Done when
- Still looks right; bench updated; check.sh green.

## Out of scope
Axes with ticks, legends beyond labels.
