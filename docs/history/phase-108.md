# Phase-108 handoffs

### phase-108/01-same-tracks — done (3478225)
- What exists: `sameOnce()` in src/compile.js writes a repeated track as `<track … same="sK"></track>` (after the start-order sort, K the first full copy); xmlToModel and domToModel copy K's data; a bad reference is silent; the player sends referenced tracks with a part; voiceCache skips references; spec v0.3 (D-097).
- Result: long 10 min 12.4 MB → 0.64 MB (gzip 158 KB), countdown 89 → 81 KB; slow-check: first sound 3.6 s, file in 3.5 s; LONG.md updated (all lengths pass).
- `longScene(min, { vary: true })` (a drum tempo per part, 8.9 MB) keeps the streaming and seek checks honest. Tests 144 (decode equality written-out vs references, damaged reference, sameOnce, voiceCache).
- Next step will use: the gate. Left: none. Open: a sound that differs slightly (a voice line said twice with different timing) is not matched.

### phase-108/02-phase108-gate — done (e7610db)
- What exists: report docs/reports/2026-12-18-phase-108.md, 0.109.0, phase-109 step files (gzip on the wire, a "Serving" note; gate).
- Next step will use: tools/slow-check.mjs (server, seek pass), docs/EMBED.md. Left: none.
