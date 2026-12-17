# phase-26/02 — One fix for voice overlaps, only if it covers most

## Do
- From 01, pick the one rule that covers most overlaps without moving voices away from their motions: e.g. the prompt's example uses `say +0.3s`, the compiler moves a voice and the motions timed with it together, or the warning names the line to change. Test; DECISIONS line.
- A prompt change needs an eval run of the four models (cap $0.5) and stays under 1,300 tokens. None covers most: "skipped" with the counts.

## Out of scope
Voice engines and speech rate.
