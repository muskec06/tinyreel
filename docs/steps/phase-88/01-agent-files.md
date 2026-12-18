# phase-88/01 — Do agents rebuild by path

bench/MCP-FILE.md estimates from saved runs that building by path sends 22 % fewer tokens, but those agents had no file tools and always sent the whole scene. A live run shows whether agents given file tools edit in small steps.

## Do
- tools/agent-eval.mjs `--files`: besides the MCP tools (which now take `file`), offer `write_file {path, text}` and `edit_file {path, old, new}` (old must occur once; an error says so) working in a fresh temp folder per run; paths stay inside it. The system note adds one line: keep the scene in a .reel file, edit it with edit_file, build with `tinyreel_build {file}`.
- Each run records, as agent-v6 does (`reels`, `holds`, overlaps, covers), plus: output tokens of the model, number of rebuilds by path and by `reel`, and the edit sizes.
- Run the six phase-21 briefs with the three models of evals/agent-v6 (temperature 0, up to 12 turns), `--max-usd 1`, into evals/agent-v7 (`NODE_USE_ENV_PROXY=1`).
- bench/AGENT.md: a phase-88 section (agent-v7 against agent-v6: clean builds, output tokens per run, turns, rebuilds by path); evals/AGENT-V7-NOTES.md with what happened.
- D-084 in docs/DECISIONS.md: lead with `file` in AGENTS.md and the tool descriptions only if output tokens per run drop and clean builds do not; else say why not.

## Out of scope
Changing the language or the compiler; other models.
