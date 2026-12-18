# Phase-100 handoffs

### phase-100/01-readme-run — done (968c551)
- What exists: tools/readme-run.mjs (about 30 s, in check.sh with Chromium), bench/README-RUN.md: 14 commands from README.md and docs/SOUND.md run in a fresh local clone, all pass (incl. render to MP4); 7 skipped with reasons; 102 relative links and anchors, none broken.
- Nothing to fix: the docs were right. The link check was tested with a missing file and a missing heading (both caught).
- Decision: D-090 (a clone, not the package: the README addresses a clone; pack-check covers the package).
- Next step will use: the phase-100 gate. Open: none. Left: nothing.

### phase-100/02-phase100-gate — done (01465d2)
- What exists: report docs/reports/2026-12-18-phase-100.md, 0.101.0; readme-run now copies the working tree (catches a broken README command before the commit); phase-101 step files (long videos: build, size, click-to-sound, main-thread blocks; gate).
- Next step will use: tools/start-time.mjs (click-to-sound timing), src/runtime.js decode(), src/codeaudio.js decodeModel. Left: none.
