# Phase-105 handoffs

### phase-105/01-slow-check — done (d52a796)
- What exists: tools/slow-check.mjs (gallery files + long 5/10 min, 1.6 Mbit/s 150 ms, direct and inline, median of 3) and bench/SLOW.md; a compile test keeps shapes before `<audio-code>` before `<script>`; a slow-connection section in docs/EMBED.md.
- Result: the poster shows in 0.22–0.29 s (gallery, 14–30 KB in) and 0.7 s at 10 min; nothing to move (D-095). Looked at the still at picture time (hello: full poster, no player bar yet).
- Finding: the player is ready only after the whole file: 64 s for the 12 MB 10-minute scene. That is the next phase.
- Run: `node tools/slow-check.mjs --write` (about 8 min, not in check.sh). Next step will use: the gate. Left: none.
