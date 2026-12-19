# Phase-145 handoffs

### phase-145/01-follow — done (26a7e78)
- What exists: `follow id 0s..2s path=road` (D-125): flattenPath (M L H V C S Q T A Z, abs/rel, arcs via centre form), centreOf per shape kind, followKf (time-even samples, ease on distance, ~2 px, ≤800; repeat=/swing=). Errors: no path=, unknown id, not a path, no length, steps=. Tests (line, arc within 0.15 px, swing end); LANGUAGE `### follow` + still.
- water-cycle: a drop follows the river (`follow flow 13.8s..15s path=river repeat=3`), 907 tokens. bench.mjs counts a follow as offset-path + one keyframe pair (else water-cycle read 12.3×); compile() returns `follows`. Bench 16,204 vs 104,282 (6.4×).
- Next step will use: phase-145/02 gate (0.146.0). Open: follow is not in the guide; no rotation along the path. Left: none.

### phase-145/02-phase145-gate — done (7e8d55b)
- What exists: report docs/reports/2026-12-19-phase-145.md, 0.146.0, phase-146 step files (turn with the path; delivery-route showcase; gate).
- Next step will use: followKf, flattenPath and centreOf in src/compile.js, the follow branch in tools/bench.mjs, LANGUAGE `### follow`. Left: none.
