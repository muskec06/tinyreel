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

## The warning (phase-19/02)
The compiler now warns `icon "x" covers text "msg" (line 4) at 1s; text is centred on x: anchor=start after the icon, or
move one` (D-053). It estimates boxes from the source (no browser): where each shape rests (place plus the sum of its
and its parents' move offsets), only once their moves have ended, per line for code, a fifth of the smaller box, both
more than half visible, one warning per covered text; text inside the other (`in=`) is meant to sit on it.
Against the browser counts above: 110 warned pairs, 106 of them also found in the browser (96 %); 33 of the 139 browser
pairs are not warned (76 % found), mostly where the estimate of a proportional font is short or a label sits just
above another. No example or gallery scene warns. Clean answers after it: v6 71 → 67, v7 72 → 68, v8 73 → 66 of 80;
long videos 29 → 27 of 30. bench/WARNINGS.md: covers-text in 52 answers.

## Re-anchor (phase-28/01)
`node tools/reanchor-count.mjs` (no model calls): every "icon covers text" warning in saved answers, with the text rewritten to `anchor=start` at the icon's right edge + 0.15 × its size (`anchor=end` before it when the icon is on the right) and the answer compiled again.
- 106 such warnings in 58 answers; every covered text was centred (the default anchor). The icon is on the left in 104, on the right in 2.
- Re-anchored, the warning goes away in all 106, with no new warning in 105, and the text stays inside its parent rect in 102 (96 %).
- Ten answers rendered before and after at their poster frame: in eight the fixed frame is plainly what the author meant ("✓ Welcome back", "☁ Uploading", "✕ Incorrect password", a lock beside the password dots); in two the pair is not on screen at the poster. In comparison tables the tool fixed one row per run, leaving its siblings covered: a compiler fix must take every pair.

## What is left (phase-29/01)
`node tools/covers-causes.mjs` (no model calls) sorts every covers warning left after D-062 by cause from the two lines.
- 70 warnings in 42 answers. Icon on a centred text inside one moving parent (a card that shakes or slides in): 22 warnings in 19 answers, the largest group. D-062 skipped them because a parent moves, though both move together.
- Then: one text stacked on another at the same point (16 warnings, 3 answers: faked tickers that hold two values at once); text rows that touch inside a moving card (12, 4); same-row texts inside a moving card (7, 5) or not (5, 5); pairs that move apart (7, 5); rows that touch (1).
- The re-anchor of tools/reanchor-count.mjs on the 25 icon warnings left: gone in all 25, no new warning in 24, inside the parent in 21 (84 %). Rendered 4 (Sonnet, Gemini ×2, GPT error cards): each moved text reads "✕ Login failed", "🔒 ••••", "🔒 Access Denied", "✕ Incorrect password" and shakes with its card.
- So 02 lets the fix through when icon and text move only with the same parents.
