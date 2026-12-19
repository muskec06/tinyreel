# Phase-169 handoffs

### phase-169/01-dns — done (ca94964)
- What exists: examples/dns.reel (27 s, 850 bench tokens): browser types example.com, one `msg` dot makes 8 trips with `move`, the resolver's label changes with one `words` line (cue times 14s,16.5s), the address lands in a cache; gallery, stills (40), bench row, README cell after lever.
- Next step will use: the 169/02 gate (report, 0.170.0, plan phase 170).
- Decision: each trip is a step (`to=dx,dy` from where the dot is), because moves on one id add up.
- Open: written the other way (`from=` = the last `to=`) the dot flew off the frame; 106 of 1,878 saved model answers chain moves that way (scratch count): phase 170.
- Left: none.

### phase-169/02-phase169-gate — done (81be743)
- What exists: report docs/reports/2026-12-19-phase-169.md, 0.170.0, phase-170 step files (moves that add up; gate).
- Next step will use: move compilation in src/compile.js, tools/warning-counts.mjs, the stills tools. Left: none.
