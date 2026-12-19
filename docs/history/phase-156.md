# Phase-156 handoffs

### phase-156/01-reel-times-in-parts — done (fa39b2a)
- What exists: parse.js `wholeReelParts` pre-pass; such parts read from the reel start with a note (parse returns `notes`, compile merges them); mixed parts' warning hints the local time (D-132). Test: whole vs local SVG identical.
- Rescored: long v20 17 valid / 14 clean (was 10); WARNINGS voice-late 14, motion-late 1, never-seen 21. README, LANGUAGE.md parts, evals/NOTES.md.
- Next step will use: the gate. Left: none.
