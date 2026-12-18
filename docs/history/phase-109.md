# Phase-109 handoffs

### phase-109/01-gzip-wire — done (f04b506)
- What exists: tools/slow-check.mjs `--gzip` (Content-Encoding gzip, default zlib level) writing bench/SLOW-GZIP.md (a separate file, linked from SLOW.md, so each run writes one file); docs/EMBED.md "Serving" (MIME, compression, cache, a curl check).
- Result: no hold-back by the decompressor; 10 min no repeats (8.9 MB, ~2.6 MB on the wire) first sound 1.3 s, in at 14 s (46 s plain); gallery sound ≤ 0.7 s; seeks and hand-over pass (drift 72 ms of 116 allowed).
- Measured, not assumed: GitHub Pages and raw.githubusercontent.com send the gallery SVG as image/svg+xml with gzip (curl, 2026-12-18).
- Next step will use: the gate. Left: none.

### phase-109/02-phase109-gate — done (40bc4ab)
- What exists: report docs/reports/2026-12-18-phase-109.md, 0.110.0, phase-110 step files (timing checks steady: spread tool, medians; gate).
- Next step will use: scripts/check.sh, tools/long-check.mjs, playground-fuzz, damage-fuzz. Left: none.
