# Phase-63 handoffs

### phase-63/01-listen-page — done (61cce21)
- What exists: playground/listen.html (17 sounds made, encoded and decoded in the browser in about 0.5 s; source / coded / A-B; bytes/s, band error, pre-echo) and tools/fidelity.mjs (bandError, measure, padded, sounds, roundTrip; no Node imports; quality.mjs and sfx-fidelity.mjs re-export).
- Checked: a Chromium run shows the same numbers as bench/SFX-FIDELITY.md (test checks one row in Node); links in the playground header and README Sound.
- Open: voices are not on the page (their Piper originals are not in git). Left: none.

### phase-63/02-phase63-gate — done (e388990)
- What exists: report docs/reports/2026-12-17-phase-63.md, 0.64.0, phase-64 step files (loudness across scenes: measure, then fix or record why not; gate).
- Next step will use: `decodeModel` (the 0.98 peak normalisation at its end), xmlToModel, track `kind`/labels in the model, docs/gallery/*.svg. Left: none.
