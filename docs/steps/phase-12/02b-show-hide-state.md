# phase-12/02b — show and hide as a state

## Goal
45 of 485 saved answers write `hide x 0s`, then `show x 1s` (countdowns, traffic lights, progress steps). Each show/hide is its own opacity wrapper and they multiply, so x stays hidden for the whole reel. Authors mean "the last switch wins".

## Do
- All `show`/`hide` lines of one id become one opacity animation: before the first switch the shape is in the opposite state of that switch; each switch sets the state from its time. Other opacity motions (fade, pulse) still multiply with it.
- Match emptyPoster's model to it. Files with one show/hide per id stay byte-identical; check the gallery stills.
- Count the answers that change (tools/ script or warning-counts), prompt line if needed (under 1,300 tokens), test, LANGUAGE.md.

## Out of scope
Changing how fade combines with show/hide.
