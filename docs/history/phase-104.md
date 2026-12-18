# Phase-104 handoffs

### phase-104/01-embed-guide — done (f2a38a7)
- What exists: docs/EMBED.md (snippets for inline, object, iframe, img, Markdown + MP4 link) with a table between markers written by tools/embed-check.mjs (5 ways in Chromium; check.sh fails if the page drifts). README links it near the gallery.
- Fix: `<img src="x.svg">` showed the 0 s frame (countdown: empty). The `.a` rule now has animation-delay:-poster; the player calls updateTiming({delay:0}) before seeking (D-094). Stills, a11y, many-check unchanged.
- readme-run builds scene.svg from a copy of hello so EMBED's commands run (16 run, 0 fail). Bench SVG tokens 38,114 → 38,196 (the delay), ratio 4.9× unchanged.
- Next step will use: the phase-104 gate. Open: the Markdown/GitHub row is stated, not tested. Left: nothing.

### phase-104/02-phase104-gate — done (0acccb2)
- What exists: report docs/reports/2026-12-18-phase-104.md, 0.105.0, phase-105 step files (slow-connection check; gate).
- Next step will use: tools/long-check.mjs (`longScene`), tools/many-check.mjs (page setup), CDP network throttling. Left: none.
