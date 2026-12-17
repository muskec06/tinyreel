# Phase-23 handoffs

### phase-23/01-note-live — done (0fb7adb)
- What exists: evals/agent-v6b complete (3 Gemini runs, judged), note-replay counts (fires in 3 of 21, 2 grew after it), compiler fix for keyframes at the reel's end (`clipEnd()` in src/compile.js, D-057) and its warning, test in test/compile.test.js.
- Result: all three runs end on the whole scene, no warnings; judge login 3.67 (v6: 2), steps 4, progress 2.67 (the low score was the keyframe fault). Spend $0.17.
- Next step will use: evals/AGENT-V6-NOTES.md, bench/AGENT.md for the report. Left: none.

### phase-23/02-phase23-gate — done (2db7955)
- What exists: report docs/reports/2026-12-17-phase-23.md, 0.24.0, phase-24 step files (count faked counters, a `count` motion only if it pays, gate).
- Next step will use: evals/responses, evals/agent*, the bench token counter, src/parse.js text shapes. Left: none.
