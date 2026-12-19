# Phase-168 handoffs

### phase-168/01-doppler — done (d1a446c)
- What exists: examples/doppler.reel (24 s, 1,331 bench tokens): car `move`s at a steady 40 px/s (`ease=linear`), 10 rings (scale 0.01..1 at 60 px/s, fade in/out) left from where the car was; siren `notes` B4/G4 then A4/F4 after the pass at 12.2 s (checked in the WAV); gallery, stills (39), bench row, README cell next to lever.
- Next step will use: the 168/02 gate (report, 0.169.0, plan phase 169).
- Decision: the move needs `ease=linear` (the default eased move put the car ahead of its own rings).
- Open: the rings are 30 of the 65 lines; a way to send out rings from a moving shape (or a pitch glide) is missing from the language.
- Left: none.

### phase-168/02-phase168-gate — done (5ae5b60)
- What exists: report docs/reports/2026-12-19-phase-168.md, 0.169.0, phase-169 step files (DNS lookup example; gate).
- Next step will use: type, move/follow, the gallery routine. Left: none.
