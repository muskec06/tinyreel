# phase-142/01 — Steps that add up

`repeat=` restarts each cycle, so a clock hand that ticks round, a counter wheel or stairs climbed need a line per step (pendulum-clock's second hand sweeps instead).

## Do
- A stepping repeat (for example `steps=7 every=1s`): the span's change happens n times, each adding to the last, cycle k starting at t0 + k·every (every defaults to the span length); holds the total after. On `move` (offsets add), `spin` (degrees add); decide for `scale` and `fade` (likely refused with a clear error). Keyframes only (D-121). Record the form in DECISIONS; errors name the line (both with repeat=/swing=, every shorter than the span).
- Old lines byte-identical.
- A test; LANGUAGE.md `### repeat`: a sentence, an example and its still.
- pendulum-clock: the second hand ticks with it in step with the pendulum; look at stills.
- The guide only if it stays under 1,300 tokens.

## Out of scope
`color`, `pulse`, `draw`, `type`, `count`, `words`.
