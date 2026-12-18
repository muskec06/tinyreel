# Phase-97 handoffs

### phase-97/01-playground-fuzz — done (74c73fb)
- What exists: tools/playground-fuzz.mjs (9 inputs, about 30 s, in check.sh when Chromium exists), bench/PLAYGROUND-FUZZ.md: 0 uncaught, longest freeze 0.45 s.
- Fixed: Share and the problem list overflowed the stack on 1 MB scenes; broken/empty/not-deflate share links threw or said nothing (now a warning, the example opens); 84 s freeze on a 1 MB scene.
- Compiler: the text-cover check used a grid instead of all pairs and capped warnings at 50: 1 MB scene 102 s → 2.4 s (`tinyreel build`); gallery stills unchanged; test added.
- Decision: D-087 (playground builds up to 256 KB). Run: `node tools/playground-fuzz.mjs [--write]`.
- Next step will use: the phase-97 gate. Open: none. Left: nothing.

### phase-97/02-phase97-gate — done (eea0d9e)
- What exists: report docs/reports/2026-12-18-phase-97.md, 0.98.0, phase-98 step files (damaged built SVGs: CLI, decodeModel, page; gate).
- Next step will use: docs/gallery/*.svg (copies only), src/codeaudio.js decodeModel, bin/tinyreel.js stats/wav/vtt, tools/playground-fuzz.mjs (server + Playwright pattern). Left: none.
