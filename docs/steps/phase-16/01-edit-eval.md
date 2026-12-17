# phase-16/01 — Edit eval

## Goal
README says "editing is a one-line change", shown by one hand-made example. Measure it: given a working reel and a one-sentence change request, does a model change only a few lines, and does the change land?

## Do
- evals/edits.jsonl: about 12 cases from examples/ and saved clean answers, each a reel, a request ("make the title red", "add a second voice line after the first", "slow the chart by one second") and a machine check (a regex on the result or a field of `compile()`: a color, a duration, a text, a voice count).
- tools/edit-eval.mjs (or a mode of tools/eval.mjs): one pass with the system prompt; the model returns the whole edited reel. Score: compiles, warnings, check passed, lines changed (diff of lines), output tokens vs the input reel. Three models, `--max-usd 1`, saved answers under evals/edits/.
- bench/EDIT.md: the table and what failed; evals/EDIT-NOTES.md.

## Out of scope
Agent loops (bench/AGENT.md), a prompt change (note ideas only), README (02).
