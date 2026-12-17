# Shapes on top of words (phase-19/01)

`node tools/overlap-count.mjs` (Chrome, about a minute, no spend): every saved scene (examples/, evals/responses*/) is
compiled and sampled every 0.25 s in the browser. A pair is an icon, text or code box covering at least 15 % of a text
or code box (of the smaller of the two; code and multi-line text by line, blank lines skipped) while both are more
than half visible. Typed text counts once its typing ends. Subtitles are not scene text.

## Counts (2026-12-17)
- 140 pairs in 62 of 752 scenes: icon on text 82, text on text 58. Examples: none.
- By run: first runs 15 scenes, v2 14, v3 5, v5 7, v6 4, v7 5, v8 8 (of 80: 10 %, more than the 7 v8 answers with a warning), long videos 4.
- By brief: compare 41 pairs, progress 28, error 17, login 17, steps 15; the rest 1–5 each.

## Looked at by hand (every 7th pair, 20 stills at the time found)
- Mistakes, 17: check and cross icons laid on the start of their feature text (compare, 7 of them), a number badge over its step title (steps, 3), a toast or icon over a heading or greeting (login, 5), two percent labels showing at once while one fades into the next (progress, 2).
- Meant or harmless, 2: a "recommended" badge touching a plan name; the minus sign of a battery symbol on its "V".
- Unclear, 1: an icon hidden under the start of its text, so faint it is hard to see either way.

So 17 of 20 found pairs (85 %) are mistakes a person would fix. The common shape: an icon placed at the left of a
row whose text is centred on the same x (`text` defaults to `anchor=middle`), and crossfades of two labels in one place.
Step 02 may add a warning.
