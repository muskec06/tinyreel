# Phase-104 handoffs

### phase-104/01-embed-guide — done (f2a38a7)
- What exists: docs/EMBED.md (snippets for inline, object, iframe, img, Markdown + MP4 link) with a table between markers written by tools/embed-check.mjs (5 ways in Chromium; check.sh fails if the page drifts). README links it near the gallery.
- Fix: `<img src="x.svg">` showed the 0 s frame (countdown: empty). The `.a` rule now has animation-delay:-poster; the player calls updateTiming({delay:0}) before seeking (D-094). Stills, a11y, many-check unchanged.
- readme-run builds scene.svg from a copy of hello so EMBED's commands run (16 run, 0 fail). Bench SVG tokens 38,114 → 38,196 (the delay), ratio 4.9× unchanged.
- Next step will use: the phase-104 gate. Open: the Markdown/GitHub row is stated, not tested. Left: nothing.
