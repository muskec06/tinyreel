# phase-21/01 — What does each rebuild remove?

## Goal
In phase 20 one agent (Gemini 3.8 Flash, login) reached zero warnings by cutting its scene to a blank button over seven builds. Runs keep only the last scene, so it is not known how often this happens or at which build.

## Do
- tools/agent-eval.mjs: keep the reel of every successful build in the run (`reels`), and per build the count of shapes, voices and text characters.
- Build-only runs on six briefs (compare, login, steps, error, progress, request), the three models of evals/agent-v5, cap $0.5, in evals/agent-v6/; judge them (tools/agent-judge.mjs).
- Count runs where a rebuild drops more than a third of the shapes or all voices, and whether the judge score is lower for them; bench/AGENT.md section, evals/AGENT-V6-NOTES.md.

## Out of scope
Changing the MCP server (02).
