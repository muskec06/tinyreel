# Phase-86 handoffs

### phase-86/01-start-time — done (3bcacf2)
- What exists: tools/start-time.mjs (Chromium, median of 3, CPU normal and 4× slower; ready = player controls on screen, decode = first decode at the click) → bench/START-TIME.md. No SVG change.
- Numbers (4× slower): every file is ready in ≤ 170 ms; decode 160–535 ms; slowest open-to-sound is passwords, ~0.7 s, under the 1 s bar.
- Next step will use: bench/START-TIME.md for D-083 (below 1 s: likely change nothing). Run: `node tools/start-time.mjs [names] [--write]` (about 4 min for all).
