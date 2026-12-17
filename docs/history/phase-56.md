# Phase-56 handoffs

### phase-56/01-sfx-fidelity — done (98ca383)
- What exists: tools/sfx-fidelity.mjs (`measure`, `padded`, `sounds`, `run`) → bench/SFX-FIDELITY.md, deterministic; test on a made-up burst before a click.
- Found: no added sound after tails (−51 dB or lower); pre-echo is the issue: click −9.4, snare −8.7, hi-hat −9.3, pop −15 dB against the sound's loudest 5 ms (46 ms windows spread an attack backwards); click and hi-hat lose about 4 dB of peak; notes tri at speech preset 5.4 dB band error (music 3.0).
- Next step will use: per-kind encoder options in compile (src/compile.js encodeTrack call) and this tool to judge them. Left: none.

### phase-56/02-sfx-fix — done (736f831)
- What exists: `HITS = { kMax: 128, relDb: -50, knot: 1 }` for sfx and drums unless audio=small (D-072); bench/SFX-FIDELITY.md shows as built and before; spec encoder bullet; test; gallery rebuilt (voices reused, deterministic).
- Result: hi-hat peak −3.8 → +0.6 dB, click −4.2 → −1.4, band error about 2.6 → 1.5 dB; jingle 67 → 88 KB.
- Open: pre-echo (click −12, snare −11 dB in the 30 ms before) is a format limit (19-step values over a 46 ms window); notes tri at the speech preset has 5.4 dB band error (music 3.0).
- Next step will use: the phase-56 gate. Left: none.

### phase-56/03-phase56-gate — done (6d0fdd0)
- What exists: report docs/reports/2026-12-17-phase-56.md, 0.57.0, phase-57 step files (tone/notes setting; listening pack; gate).
- Next step will use: tools/sfx-fidelity.mjs (`sounds`, `run`), the encodeTrack call in src/compile.js, PRESETS. Left: none.
