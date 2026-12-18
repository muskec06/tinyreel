# Phase-103 handoffs

### phase-103/01-many-check — done (ecc08bd)
- What exists: tools/many-check.mjs (12 checks, about 10 s, in check.sh with Chromium), bench/MANY.md: 12 of 12 (before: 21 shared keyframe names, every inline video on a 36 s clock, two titles wrong).
- Compiler: scopeNames() after the picture is built: keyframes and animation-name lists, ids that url(#)/href point to, `#P .a{`/`#P .w{`; root id P; title/desc ids P_title/P_desc. P = r + FNV(picture+name+said) base36 (D-093).
- Tests read output through test/plain.js (strips the prefix); a new raw test checks the prefixing. MCP build and svg-check find the title by element. The token bench counts the SVG through `unprefixed()` (a hand-written SVG needs no prefix), so 7,747 / 38,114 is unchanged. Gallery rebuilt, stills and a11y unchanged.
- Next step will use: the phase-103 gate. Open: plain shape ids still repeat across inline videos (valid enough: nothing refers to them). Left: nothing.

### phase-103/02-phase103-gate — done (6f83c53)
- What exists: report docs/reports/2026-12-18-phase-103.md, 0.104.0, phase-104 step files (docs/EMBED.md with tested snippets; gate).
- Next step will use: tools/many-check.mjs (inline/object/iframe/img page in Chromium), tools/render.mjs (poster + MP4), README gallery section. Left: none.
