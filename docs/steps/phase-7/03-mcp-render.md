# phase-7/03 — MCP: MP4 when the machine can

## Goal
`tinyreel_render` {name} → MP4 next to the SVG when Chrome and ffmpeg exist; a clear message when not.

## Do
- Reuse tools/render.mjs logic without playwright (Chrome --screenshot per frame is too slow: measure first; if so, require playwright-core and say how to install it).
- Test with fakes; e2e in this container.

## Out of scope
Uploading or hosting videos.
