# Phase-71 handoffs

### phase-71/01-fuzz — done (4ee20a5)
- What exists: tools/fuzz.mjs (`mutations`, `fuzz`, `handWritten`; each compile in a worker with 5 s and 512 MB, so hangs are counted; `--list`), bench/FUZZ.md.
- Numbers: 5,777 broken scenes: 2,504 compile, 728 with warnings, 2,506 name their line, 24 crash, 15 hang (4 kinds: negative pulse period hangs; negative reel length → TypeError 'ln'; bad note name without a line; negative notes/tone length → RangeError).
- Next step will use: the kinds above; src/compile.js `motionCss` (pulse), `synthPcm`, src/synth.js `noteHz`, src/parse.js reel line. Left: none.

### phase-71/02-fuzz-fix — done (124f963)
- What exists: line-naming checks for reel length, pulse period (≥ 0.05 s), tone length / note step (0 < x ≤ 60 s), bpm (20–400); synth errors (bad note) get their line (`synthPcm` wraps `synthLine`). Test with one case per class; a fuzz test on countdown.reel (0 crashes, 0 hangs).
- Numbers: bench/FUZZ.md 5,777 broken scenes: 24 crashes + 15 hangs → 0; 2,550 name their line.
- Left: none.

### phase-71/03-phase71-gate — done (7073f73)
- What exists: report docs/reports/2026-12-17-phase-71.md, 0.72.0, phase-72 step files (error kinds and examples; gate).
- Next step will use: tools/fuzz.mjs (`fuzz` returns counts; extend with named-error kinds), `num`/`span`/`pair` in src/parse.js, error sites in src/compile.js. Left: none.
