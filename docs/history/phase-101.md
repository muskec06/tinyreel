# Phase-101 handoffs

### phase-101/01-long-check — done (a56ac7a)
- What exists: tools/long-check.mjs (exports longScene), bench/LONG.md: 1/3/5/10 min = 1.2/3.7/6.2/12.4 MB, build 0.7–5.8 s, click to sound 0.4–2.1 s, longest task ≤ 78 ms (was 2.2 s at 10 min). 5 min runs in check.sh.
- Player: decodeLater() sends ac.outerHTML to a Blob worker (tiny tag parser + domToModel + decodeModel); AudioContext made in the click; a stop/play token guards the await; fallback: decode on the page. decode() stays sync for tools. D-091.
- Samples identical: test/player.test.js (worker reader vs DOM path on 3 gallery files) and the tool (worker vs fresh page). Player 10,642 B; README/launch say 10 KB; gallery rebuilt, stills unchanged.
- Next step will use: the phase-101 gate. Open: click to sound is still ~2 s at 10 min (decode time; only the freeze is gone). Left: nothing.

### phase-101/02-phase101-gate — done (66bb024)
- What exists: report docs/reports/2026-12-18-phase-101.md, 0.102.0, phase-102 step files (sound within 0.5 s at any length; gate).
- Next step will use: src/runtime.js decodeLater (worker), src/codeaudio.js decodeModel (per-track seed, peak scaling at the end), tools/long-check.mjs. Left: none.
