# phase-39/01 — Previews hold still for people who ask

## Do
- compile with `preview`: a `@media (prefers-reduced-motion: reduce)` rule pauses the loop at the poster frame (negative animation-delay of the poster time, so the still is the poster, not frame 0).
- Test; render a preview with reduced motion emulated (Playwright `reducedMotion: 'reduce'`) and look: the poster frame shows. Gallery rebuilt.

## Out of scope
The full player (it waits for a click already).
