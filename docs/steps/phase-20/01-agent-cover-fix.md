# phase-20/01 — Do agents fix covered words?

## Goal
The covers-text warning (D-053) names the fix ("anchor=start after the icon, or move one"). Check that an agent with build only reaches a scene without it, and in how many builds.

## Do
- tools/agent-eval.mjs with `--plain` on compare, login and steps (evals/prompts.jsonl), the three models of evals/agent-v4, cap $0.5, runs in evals/agent-v5/. Count per run: covers-text in the first build, builds until none, warnings left.
- bench/AGENT.md section and evals/AGENT-V5-NOTES.md; LOOK at the last still of two runs that fixed it (tools/poster-stills.mjs).

## Out of scope
Prompt changes (02).
