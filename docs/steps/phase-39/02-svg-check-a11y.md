# phase-39/02 — svg-check keeps them named

## Do
- tools/svg-check.mjs: every docs/gallery SVG has `role="img"` and a non-empty `<title>`; one with voice tracks has a `<desc>`; a `*.preview.svg` has the reduced-motion rule. A failure names the file.

## Out of scope
Compiler changes.
