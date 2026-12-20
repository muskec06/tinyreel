# Phase-189 handoffs

### phase-189/01-cue-lists — done (bc76ff6)
- What exists: the count in D-143 (scratch script, not kept: one-off). 2,141 saved answers: 96 `words` cue lists, 93 right, 3 one-time-per-word (Haiku, 2 edit answers), 0 other; 29 more use a span.
- Decision: no change to the compiler (fewer than two models make the mistake); the error message stays the fix.
- Next step will use: the gate (0.190.0, plan phase 190: release preparation, as agreed with the owner). Left: none.

### phase-189/02-phase189-gate — done (38892c8)
- What exists: report docs/reports/2026-12-20-phase-189.md, 0.190.0, phase-190 step files (release check + checklist, first screen, gate).
- Decision: with the owner, no more example + edit rounds before the release.
- Next step will use: tools/pack-check.mjs, .github/workflows (Pages media), docs/launch/. Left: none.
- Fix (4e1b2fd): GitHub CI was red since 2026-12-17 (render --no-subs test needs ffmpeg, CI test job has none: now skipped there) and Pages failed since dns (WebP over 1.5 MB: two more steps, 8 fps and 6 fps at 480 px). Local check.sh could not see either.
