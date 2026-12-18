# Phase-100 handoffs

### phase-100/01-readme-run — done (968c551)
- What exists: tools/readme-run.mjs (about 30 s, in check.sh with Chromium), bench/README-RUN.md: 14 commands from README.md and docs/SOUND.md run in a fresh local clone, all pass (incl. render to MP4); 7 skipped with reasons; 102 relative links and anchors, none broken.
- Nothing to fix: the docs were right. The link check was tested with a missing file and a missing heading (both caught).
- Decision: D-090 (a clone, not the package: the README addresses a clone; pack-check covers the package).
- Next step will use: the phase-100 gate. Open: none. Left: nothing.
