# phase-86/02 — Start sooner, if needed

## Do
- Read bench/START-TIME.md. If any gallery file takes over 1 s (CPU slowed 4×) to be ready, make it start sooner: for example decode the first seconds first and the rest in the background, or let a click play as soon as the part it needs is decoded. Decoded samples stay byte-identical (a test compares them), SVG output changes only in the player, player tests and tools/touch-check.mjs pass, `node tools/player-min.mjs --write-src --write`, gallery rebuilt, README player size updated if it moves.
- Else change nothing and record why (D-083).
- Either way, D-083 in docs/DECISIONS.md with the numbers.

## Out of scope
Changing the audio format or its quality.
