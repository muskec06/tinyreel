# phase-176/01 — Edits keep the form

GPT-6.2 Sol splits a part-less scene into parts in 11 of its 13 edits of such bases (phase 175). The guide (ai/SYSTEM_PROMPT.md line 11) says "Over 15 s: `reel 640x360 auto`, then `part …`", and the newer gallery scenes run 24–27 s without parts, so an edit request reads as a call to restructure.

## Do
- Reword the line so it is about new scenes, and say an edit changes only what is asked (keeps reel, parts and ids). The guide must stay under 1,300 tokens (`node bin/tinyreel.js tokens ai/SYSTEM_PROMPT.md` or the test that checks it).
- Rerun the edit eval for GPT-6.2 Sol (every case) into a new answer folder so the old answers stay (add a folder option to tools/edit-eval.mjs if there is none), and the short eval (`--tag v21`) for the four models; cap `--max-usd 2` in total. Compare: GPT's edits landed and lines changed; clean answers on short scenes against v20.
- Keep the wording only if GPT's edits improve and short scenes stay as clean (within the run-to-run spread, about 2 of 80); otherwise revert it and note why. README and launch numbers from the tools; DECISIONS; ai/ changes need a test (the token check).

## Out of scope
Other guide changes.
