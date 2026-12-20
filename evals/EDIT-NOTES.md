# Edit eval notes

Run on 2026-12-17 (phase-16/01): four models, 12 cases from six examples, one pass, temperature 0, $0.25 in all. Table: [bench/EDIT.md](../bench/EDIT.md).

## What happened
- All 48 answers compiled and all 48 changes landed. The README heading said "editing is a one-line change"; measured, the median answer rewrites 2 lines (2 out, 2 in) and a pure text or color change rewrites 1, so it now says "a line or two".
- The bigger edits are the ones that need more lines by nature: French for four lines (6 rewritten), a fifth bar with its value and motions (up to 9 added, 7 removed), three moves twice as long (some models also moved the pulses that follow, which keeps them in step).
- Models kept the comments and order of the original. The four comment lines that changed were updated to match the edit (the build-with-languages line in greeting, the data-story header), so the diff a person reviews is the change itself.
- One answer has a new warning: Gemini placed the added voice at 6.2 s over the voice before; `say +0.3s` or the warning's own fix would have placed it. A one-pass edit does not see the voice lengths; an agent sees the warning and fixes it in one rebuild (bench/AGENT.md).

## Cost
- Each answer returns the whole reel: median 600 to 1,450 answer tokens (reasoning included) for reels of 390 to 780 tokens. Answering with only the changed lines would cost less; coding agents already do this with their file edit tools, so no diff format is added to the language (D-050).

## Does the rest follow? (phase-17/01, judge)
Judge: Claude Sonnet 5.5 through tools/edit-judge.mjs, four frames per edit (poster and 80 %, before and after), $0.27 recorded (three answers cut off at 400 tokens were asked again with room for 1,200; their first cost, about $0.03, is not recorded). 32 of 48 edits score 5; 8 score 3 or lower. Read by hand, the 8 are:
- **A shape placed by coordinates next to a chart (4, every model, one case).** data-q5 adds a fifth bar; the bars get narrower and move, but the dashed trend arrow is a `path` with fixed points, so it now crosses the 2.4k label and misses the new bar. Three models left it as it was; GPT-6.2 Sol moved it and still crossed the label. Nothing in the language ties a point to a bar, so a correct edit means working out the new bar positions by hand.
- **The case itself (3).** flow-voice asks to add "All in under a tenth of a second." while the scene's label says "about 120 ms". Three models added the line as asked; the judge is right that the two now disagree. That is my case, not the models': a better request would not contradict the scene. GPT-6.2 Sol also added it as asked and scored 4.
- **A stale count (1).** greeting-french: the note still says "three languages" after a fourth was added (Gemini; Haiku also, scored 4).
- Below 5 but above 3: the green trend arrow beside a bar turned orange (4, minor), the dark phone frame on a page made dark (3).
So one cause, coordinates that depend on another shape's place, covers 4 of the 5 low scores that are the model's to fix, all from one case. Step 02 decides whether that is worth a language form.

## The fix (phase-17/02)
- `chart … trend=#color` (bars) adds `id-trend`, a dashed line over the bar tops and values, laid out with the bars. examples/data-story.reel uses it instead of a hand-placed `path arrow`. The edit bases are frozen copies in evals/edit-bases/, so the first 12 cases keep the scene the answers were written for.
- Two new cases ask the data-q5 and data-orange requests of the trend version (same four models, with today's prompt, $0.05). Judge on the fifth-quarter edit: 5, 5, 5, 5 (the hand-placed arrow had 2, 2, 2, 3). The orange case: three 5s and one 4 (green trend beside an orange bar, as before).
- Found on the way: `draw` on a `dash=` path wrote `stroke-dasharray` twice, so the SVG did not parse and showed nothing, with no warning. 18 of 729 saved scenes did that (answers of seven models, none in v7 or the edit eval). Now a solid copy in a mask is drawn and the dashes stay; tools/svg-check.mjs checks every saved scene for a repeated attribute (check.sh, CI).

## Motion edits (phase-150/01)
- Six cases on the motion scenes of phases 138–149 (water-cycle, pendulum-clock, delivery-route, projectile, heartbeat): slower rain, more river loops, a wider swing, a longer van stop, drop the 60° throw, a faster heart. Same four models, one pass, about $0.22.
- 17 of 24 landed (water-river 4/4, pendulum-wide 4/4, heart-100 3/4, water-rain, van-wait, throw-no60 2/4). Misses: the reel length not raised with a longer stop (2), one `words` cue count wrong, a fade start left early, `swing=` dropped from the heart, Qwen sending no reel twice.
- Found on the way: GPT-6.2 Sol wrapped scenes in `part`s, and inside a part a `words` cue list (`words t 4.2s,7.5s`) was shifted as one time and failed. Every time in the list is now shifted (test/parse.test.js).
- Phase 151: the van-wait length check also takes `reel … auto` with a 20.5 s part (GPT-6.2 Sol's answer was right): 74 of 80 landed. Haiku left the reel at 19.5 s; its last voice now ends late and the compiler lengthens the reel (D-042), so the video is right but the check still counts it as missed.

## The new scenes (phase-162/01)
- Four cases on orbits, seasons, tides and eclipse (bases frozen), four models, one pass, about $0.24. 11 of 16 landed: eclipse-longer 4/4, orbits-10s 3/4, seasons-march 3/4, tides-three-days 1/4. All answers: 85 of 96.
- orbits-10s: Claude Haiku 5.5 scaled the whole timeline by 1.25 (every period right, every start at 1.25 s); the check takes that reading too. Qwen sent no reel twice (thinking to the cap).
- seasons-march: GPT-6.2 Sol rebuilt the trip from new paths (`to-march`, `to-june`) instead of a `to=25%` leg; it may work, but the check wants the leg.
- tides-three-days is hard: the label's cue list has to grow from 7 to 11 times in step with the turn. Haiku wrote 12 times for 12 words (one too many: a clear compiler message); GPT split the Earth into three spinning copies.
- eclipse-longer: all four landed, but every answer (and the base) warns with estimated voice lengths: part 1's second voice runs past its part by the 0.36 s-a-word estimate, not with the Piper voice. The gallery file is right; the frozen base keeps the case honest.

## Refraction and lever (phase-166/01)
- Two cases, bases frozen in evals/edit-bases/, four models, one pass, $0.11. 6 of 8 landed: refraction-glass 3/4, lever-three-metres 3/4. All answers: 91 of 104.
- refraction-glass: Haiku, Gemini and Qwen all put the ray at 28° with the right end point (about 237,278) and changed the label and the voice lines. None made the photon slower in glass than in water; the request did not ask for it.
- lever-three-metres: Haiku, Gemini and Qwen moved the weight to `to=120,0`, tipped the beam the other way (`spin … 20`) and lengthened the beam so the weight at 3 m still sits on it.
- GPT-6.2 Sol rebuilt both scenes in `part`s with new ids. Both versions may be right (its ray ends at 28°, its weight moves 3 m on its own scale), but they are not edits, so the checks miss them.
- Haiku's and Gemini's refraction answers warn only with estimated voices: the base's last voice already ends 4.6 s past the reel by the estimate (the `say +` grace is 5 s), and a few more words cross it. With the Piper voice both are clean.

## Doppler and dns (phase-172/01)
- Two cases, bases frozen, four models, one pass, $0.08. 8 of 8 landed: doppler-three-semitones 4/4, dns-wikipedia 4/4. All answers: 99 of 112.
- doppler-three-semitones: every model changed only the second `notes` line (A4,F4 → G#4,E4): a sound edit is one line out, one line in.
- dns-wikipedia: Haiku and Gemini changed the name, the .org box, the name server (ns0.wikimedia.org, ns1.wikipedia.org), a real Wikipedia address and the voice in about 20 lines; GPT-6.2 Sol rewrote the scene again (88 lines), still right.

## Photosynthesis and supply-demand (phase-175/01)
- Two cases, bases frozen, four models, one pass, $0.06. 7 of 8 landed: leaf-third-co2 4/4 (median 5 lines changed), market-demand-falls 3/4. All answers: 106 of 120.
- market-demand-falls: GPT-6.2 Sol rebuilt the scene in parts with a new line `demand2` moved left; right, but not an edit, so the check misses it (as before).

## The edit asks to keep the form (phase-177/01)
- The edit message (and the MCP build tool) now ends: "Change only what is asked: keep the reel line, parts and ids." All 120 answers were asked again; the earlier ones, with their frame-judge files, are in evals/trials/phase-177/before.
- GPT-6.2 Sol: 24 → 28 landed, part-less scenes split into parts 11 → 0. Haiku 26 → 27, Gemini 30 → 29, Qwen 26 → 25. All: 106 → 109 of 120; median lines out 3 → 2.
- The system prompt for new scenes is unchanged (D-140), so the short set needs no rerun.

## Bubble sort (phase-179/01)
- bubble-orange (every sorted bar orange, no green `color` left) and bubble-slow-swaps (all twelve swap moves 0.8 s): 8 of 8 landed, no warnings.
- The slow-swaps edit touches 12 lines (median 24 changed); every model changed only the swap moves' end times and left compares, voices and counters alone.

## Half-life (phase-181/01)
- half-red (decayed atoms red, no grey left): 4 of 4, four lines each. half-four-seconds (half-lives at 10, 14, 18, 22 s): 3 of 4, 12–14 lines each, colours, `words` cues and voices moved together, no warnings.
- Gemini 3.8 Flash's half-four-seconds answer stopped at the length limit (16,000 tokens) after five lines, a repeat loop: the only miss, not a wrong edit.

## Neural network (phase-184/01)
- nn-dog (dog wins: fills, percents, voice): 4 of 4, 8–20 lines each; Gemini, GPT and Qwen also re-lit the strong output weights toward dog (Haiku left them on cat).
- nn-fifth-hidden: 3 of 4. Each landed answer moved the hidden layer to make room, so every hidden circle, fill and weight line changed (33–34 out, 41–42 in): the cost of a layout written as coordinates. Qwen 3.8 Flash ran out of length (16,000 tokens) before any reel.

## Gradient descent (phase-186/01)
- gd-loss-04 (last loss 0.4): 4 of 4, one line. gd-two-more-steps (stop at 50 %): 4 of 4, the same five lines everywhere: two `follow` steps on the 1.2 s beat, two more cues in the loss `words` list and two clicks; none was asked for the cues or clicks.

## Binary count (phase-188/01)
- bin-green (lit lamps green): 4 of 4, the four lamp lines. bin-stop-12: 3 of 4, 8–12 lines out: the three last show/hide and click lines go and the decimal cue list ends at 12. Haiku cut the words but kept one cue time too many, so its scene does not compile (a `words` list needs one time per word after the first).
- The first check for bin-stop-12 also matched cue times such as 13.5s, and failed every answer; it now looks only inside the quoted words, and the saved answers were scored again (no new calls).
