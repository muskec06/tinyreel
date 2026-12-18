# phase-89/02 — Do edits in the build save turns

## Do
- tools/agent-eval.mjs `--edits`: build only (no file tools); the brief adds "to change the scene after the first build, call tinyreel_build with edits ({old, new}) and the same name". Runs record output tokens, rebuilds by edits and by reel, the edit sizes and `sent` (scene tokens in tool arguments).
- The six phase-21 briefs with the three phase-21 models (temperature 0, up to 12 turns), `--max-usd 1`, into evals/agent-v8 (`NODE_USE_ENV_PROXY=1`); a run cut off by the network is run again.
- bench/AGENT.md: a phase-89 section, v8 against v6 and v7 (clean builds, turns, builds, scene tokens written, output tokens, cost per run); evals/AGENT-V8-NOTES.md; README spend line.
- D-085: if turns and cost per run drop against v6 with no loss in clean builds, AGENTS.md and the tool description lead with `edits`; else record why not.

## Out of scope
Other models; changing the compiler.
