# phase-92/01 — An agent demo you can repeat

The owner asked for an example that shows how easy it is to change a video with an agent. The agent-edit scene draws it; a real, recorded run shows it.

## Do
- tools/mcp-demo.mjs: `--edit "<request>"`: after the first task ends (the scene built), the same conversation gets the change request (e.g. "Make the title orange and add a last line that says Thanks."). `--save evals/demo/<name>.json` keeps the whole run (messages, tool calls with arguments, replies, usage per turn); `--write docs/AGENT-DEMO.md` builds the page from a saved run with no model call (`--from evals/demo/<name>.json`).
- docs/AGENT-DEMO.md: the two requests; a table of turns (tool, arguments shortened: a whole scene as "N lines" with a playground link from tools/share.mjs, edits shown in full, other arguments as they are; the reply's first line); totals (turns, output tokens, cost) for making and for changing; playground links to the scene before and after the change.
- Run once with Claude Haiku 5.5 (temperature 0, `NODE_USE_ENV_PROXY=1`), cap $0.10 (stop and keep what ran if it is passed). If the model rebuilds the whole scene instead of using `edits`, keep the run and say so on the page.
- README: a link to the page in the MCP paragraph. CHANGELOG line. The saved run counts in the README spend line (tools/readme-numbers.mjs).

## Out of scope
New MCP tools; other models; video files in git.
