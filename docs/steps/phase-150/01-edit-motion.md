# phase-150/01 — Agents edit motion

Showing that a scene is easy to change with an agent: the edit eval (tools/edit-eval.mjs, evals/edits.jsonl) has cases for text, color, languages…, none for the repeating and path motion added since phase 138.

## Do
- Six cases with bases copied to evals/edit-bases/ (water-cycle, pendulum-clock, delivery-route, projectile, heartbeat): more rain (repeat), a slower pendulum (swing span), a longer wait at the school (follow legs), drop the 60° throw (remove lines cleanly), a faster heartbeat in step with its drum (swing + drums), the river drop twice as many times (repeat). Regex checks for each; `node tools/edit-eval.mjs --self` shows every check fails before the edit.
- Live: the four models, `--max-usd 1 --max-tokens 16000`. Write bench/EDIT.md; README edit numbers (`tools/readme-numbers.mjs --check`); evals/EDIT-NOTES.md: landed, lines changed, mistakes.

## Out of scope
Language or guide changes (note what the misses suggest).
