# Phase-114 handoffs

### phase-114/01-long-parts — done (7b66ca3)
- What exists: `inParts()` in src/compile.js writes a drums line over 8 s as parts of round(4 s/bar) whole bars, at to the µs (D-100; the step said 15 s parts over 30 s, but the 30 s lines would not split); `wholeLines` compile option for tools; tools/parts-check.mjs → bench/PARTS.md; spec "Parts" note.
- Numbers: 10-min long scene 0.64 → 0.33 MB; 5-min bytes before first sound 562 → 196 KB; slow link first sound 3.6 → 1.7 s. Band error vs synthesized drums within +0.11 dB of the whole line (grid luck moves it ±0.15 dB); no click at seams.
- Open: slow-check --gzip "PageDown" times the next source start, which can be the whole-mix hand-over (1.5–2.1 s); one of two runs read 93.3 s and failed. Left: none.

### phase-114/02-phase114-gate — done (7149e0d)
- What exists: report docs/reports/2026-12-18-phase-114.md, 0.115.0, phase-115 step files (seeks while the whole mix decodes; gate).
- Next step will use: src/runtime.js worker jobs and askPart, tools/slow-check.mjs seek pass, test/player.test.js. Left: none.
