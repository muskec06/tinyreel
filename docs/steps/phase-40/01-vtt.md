# phase-40/01 — Subtitles as WebVTT

## Do
- A function (src/node.js or a small module without dependencies) reads a compiled SVG's subtitle groups (`<g class="a sub">` text with `data-t="t0..t1"`, lines joined) and returns WebVTT; `tinyreel vtt <in.svg> [-o out.vtt]`. Same SVG, same bytes.
- Test with a two-voice scene; the CLI help line.

## Out of scope
The renderer (02).
