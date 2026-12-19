# phase-162/01 — Agents edit the new scenes

Phases 152–160 added orbits, seasons, tides and eclipse. The edit eval (tools/edit-eval.mjs) shows agents changing scenes; these four are the most motion-heavy so far.

## Do
- Copy the four .reel files to evals/edit-bases/. Four cases in evals/edits.jsonl, one sentence each, with regex checks that fail on the unedited reel (`node tools/edit-eval.mjs --self`):
  - orbits-10s: "Make one Earth year 10 seconds instead of 8, keeping every planet's period in proportion." (Earth span 2.5 s longer per cycle, Mercury/Venus/Mars spans scaled, counter span to match).
  - seasons-march: "Add a stop at March: the Earth pauses a quarter of the way round with a label March." (a follow leg to=25%, a text March).
  - tides-three-days: "Show three days instead of two." (repeat=3 on the Earth's spin, the label cues extended).
  - eclipse-longer: "Make totality last two seconds longer." (the second Moon move and the sky return two seconds later).
  Set `voices` to the voice count each answer must keep.
- Live: the four models, `--max-usd 1 --max-tokens 16000`; `--write`; `node tools/edits-page.mjs --write`; README edit numbers (`tools/readme-numbers.mjs --check`); evals/EDIT-NOTES.md: landed, misses.

## Out of scope
Language or guide changes (note what the misses suggest).
