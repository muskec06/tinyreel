# phase-17/01 — What else should have changed

## Goal
All 48 one-pass edits passed their checks, but the stills show follow-ups the checks miss: Haiku added a fifth bar and left the dashed arrow pointing at the fourth; a dark page hid a dark phone frame. Count how often an edit leaves the rest of the scene out of step, and why.

## Do
- tools/edit-judge.mjs: for each saved edit (evals/edits/), show a vision model the before and after stills at the poster frame (tools/poster-stills.mjs) with the request; ask for 1–5 "the rest of the scene follows the change" and one short reason. Reuse tools/agent-judge.mjs's call and cost handling. One judge model, `--max-usd 1`, results in evals/edits/<model>/<id>.judge.json.
- Read the low scores by hand and sort them by cause (coordinates tied to another shape, colors, timing, text). bench/EDIT.md gets a judge column; evals/EDIT-NOTES.md the causes with counts.

## Out of scope
Changing the language or prompt (02), new edit cases.
