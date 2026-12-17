# phase-12/03b — op=0 with a fade-in

## Goal
Found in 02b: 28 of 487 saved answers (100 shapes) write `rect x … op=0` and then `fade x 0s..1s`, `show x 1s` or `pulse`. `op=` is an attribute and multiplies with the motion's wrapper, so the shape never shows.

## Do
- `op=0` (≤ 0.02) on a shape whose own fade goes up, or that has a show or pulse: drop `op=` with a note. Other `op=` values stay.
- Test; LANGUAGE.md paint line; gallery byte-identical.

## Out of scope
op= values between 0 and 1 with fades (ambiguous).
