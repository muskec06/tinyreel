# phase-90/01 — Edits without tools

bench/EDIT.md: in a one-pass edit a model returns the whole scene (median 604–1,446 answer tokens) to change a line or two. Over MCP, `edits` ({old, new}) cut agent cost (D-085). Does the same help a plain chat edit?

## Do
- tools/edit-eval.mjs `--edits` (with `--live`): the same cases and models as bench/EDIT.md; the user message gives the scene and the change and asks for a JSON list of {"old", "new"} pairs in one ```json block (each old copied exactly from the scene and found once), not the whole scene. Answers and usage go to evals/edits-pairs/<model>/<id>.txt; `--max-usd 0.5`.
- Scoring: parse the JSON, apply with `applyEdits` (bin/tinyreel-mcp.js); an answer that does not parse or does not apply counts as not compiled, with the reason. Then the case's checks as for whole-scene answers (compile, landed, no new warnings).
- bench/EDIT.md (`--write`): a section with pairs against whole scene per model: answered, applied, landed, landed with no new warnings, median answer tokens, cost.
- D-086 in docs/DECISIONS.md: if answer tokens fall by 30 % or more and no fewer changes land, AGENTS.md and docs/EDITS.md say to ask for pairs in chat edits (ai/SYSTEM_PROMPT.md stays as it is); else say why not.

## Out of scope
Changing ai/SYSTEM_PROMPT.md or the language; new cases.
