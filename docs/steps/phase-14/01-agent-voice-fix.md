# phase-14/01 — Agents fixing voice overlaps

## Goal
The overlap warning now lists every voice's real times and suggests `say +0.2s` (phase 12/03, 13/02). One-pass models never use it (v7); agents fixing their own scene might. Measure it.

## Do
- tools/agent-eval.mjs, new dir evals/agent-v4: the three briefs whose answers overlap most (request, steps, timeline), Claude Haiku 5.5 and GPT-6.2 Sol, build-only; cap $1. Count per run: builds, overlap warnings left at the end, `say +` lines in the final scene. Compare with the same briefs in evals/agent-v3 where they exist (or say there is no baseline).
- bench/AGENT.md table, evals/NOTES.md section; README only if the result is clear.

## Out of scope
Prompt changes (that is a separate step if the data asks for it).
