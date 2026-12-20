# phase-183/01 — Many lines, measured

neural-net spends about a quarter of its tokens (24 %) on twenty `line`s that share end points. Before any language change, measure whether that pattern is common (the rule from phase 9: a shorthand only if it saves at least 1 %).

## Do
- tools/line-share.mjs: over every saved eval answer (evals/responses*, evals/edits) and examples/*.reel, count `line` commands, those whose start or end point is shared with another line in the same reel, their tokens, and the tokens a fan-out form (one line command per shared point, e.g. `lines id x,y to a,b c,d …`) would save. Print a table; no spend.
- Write the result and the decision (build or not) in DECISIONS; if built later, it is its own phase.

## Out of scope
Changing the language in this step.
