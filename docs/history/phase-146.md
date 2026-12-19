# Phase-146 handoffs

### phase-146/01-turn — done (a2320e8)
- What exists: `follow id 0s..2s path=road turn` (D-126): rotate to the path's direction over ~6 px, unwrapped; swing back faces +180°; origin at the shape's centre (view-box). followKf now returns {css, origin, turn}; bench counts offset-rotate:auto. Unknown words after the span are an error. Test; LANGUAGE `### follow` + `follow-turn` still.
- Gallery byte-identical; bench unchanged (16,204 vs 104,282).
- Next step will use: phase-146/02 delivery-route showcase (`follow … turn`, `count`, `words` on cue). Left: none.
