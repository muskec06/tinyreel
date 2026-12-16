# phase-11/04 — Warning counts as a checked table

## Goal
The counts behind compiler changes should not go stale.

## Do
- tools/warning-counts.mjs `--write` → bench/WARNINGS.md (kind, answers, share); check.sh fails when it is out of date, like the gallery check.

## Out of scope
New warning kinds.
