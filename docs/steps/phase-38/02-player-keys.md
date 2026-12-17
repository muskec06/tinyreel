# phase-38/02 — The player from the keyboard

## Do
- runtime (attachPlayer): the SVG is focusable (`tabindex="0"`), Space or Enter plays and pauses, Left and Right seek 2 s, the play control has an accessible name; no change for mouse users.
- A headless-Chrome test (as tools/render.mjs drives it) presses the keys and reads the clock; player size stays within the README number (readme-numbers).

## Out of scope
Playground UI.
