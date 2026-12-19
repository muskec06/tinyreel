# Edit eval

<!-- written by: node tools/edit-eval.mjs --write -->

A working reel from examples/ and a one-sentence change request, one pass, no tools: the model gets [`ai/SYSTEM_PROMPT.md`](../ai/SYSTEM_PROMPT.md) and returns the whole edited scene. The change **landed** when a check written with the case passes (a regex on the result, or the count of voices); lines changed count trimmed lines added and removed against the original (comments and blank lines included in the reel, blank lines ignored). Cases: [`evals/edits.jsonl`](../evals/edits.jsonl); answers: [`evals/edits/`](../evals/edits/).

| All answers | landed | median lines added / removed |
| --- | ---: | ---: |
| 104 | 91 | 3 / 3 |

| model | answered | compile | change landed | landed, no new warnings | median lines changed (+/−) | median answer tokens | rest follows (judge, mean 1–5) | judge ≤ 3 | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | 26/26 | 24 | 22 | 20 | 3 / 2 | 1362 | 4.36 | 2 | $0.028 |
| google/gemini-3.8-flash | 26/26 | 26 | 26 | 23 | 3 / 2 | 2681 | 4.36 | 3 | $0.430 |
| openai/gpt-6.2-sol | 26/26 | 26 | 21 | 20 | 4 / 4 | 821.5 | 4.71 | 1 | $0.320 |
| qwen/qwen3.8-flash | 26/26 | 22 | 22 | 21 | 2 / 3.5 | 5361 | 4.50 | 2 | $0.093 |

| case | request | reel tokens | landed | median lines changed | rest follows (judge) |
| --- | --- | ---: | ---: | ---: | ---: |
| hello-title | Change the title text to "tinyreel demo". | 599 | 4/4 | 2 | 5.00 |
| hello-led | Make the LED turn orange (#ff8a3d) instead of green. | 599 | 4/4 | 2 | 5.00 |
| greeting-french | Add French: "Bonjour" for the big word, and translate the note and both voice lines too. | 388 | 4/4 | 12 | 4.25 |
| greeting-spin | Make the globe's lines spin half as fast. | 388 | 4/4 | 2 | 5.00 |
| data-q5 | Add a fifth quarter, Q5, at 2.9k, growing in like the others. | 430 | 4/4 | 11.5 | 2.25 |
| data-orange | Highlight the fourth bar and its value in orange (#ff8a3d) instead of green. | 430 | 4/4 | 4 | 4.00 |
| flow-latency | The request now takes about 80 ms; update the label. | 534 | 4/4 | 2 | 5.00 |
| flow-voice | Add a third voice line at the end: "All in under a tenth of a second." | 534 | 4/4 | 3 | 3.25 |
| ohm-slow | Make the three electrons travel twice as slowly (their moves take twice as long). | 764 | 4/4 | 6 | 5.00 |
| ohm-no-r | Remove the "R" label above the resistor. | 764 | 4/4 | 2 | 5.00 |
| tap-rename | Rename the app to "Plant check" and the button to "Check now". | 783 | 4/4 | 4 | 5.00 |
| tap-dark | Make the page background dark (#0e1726) and keep the three captions readable on it. | 783 | 4/4 | 8 | 4.25 |
| trend-q5 | Add a fifth quarter, Q5, at 2.9k, growing in like the others. | 397 | 4/4 | 9 | 5.00 |
| trend-orange | Highlight the fourth bar and its value in orange (#ff8a3d) instead of green. | 397 | 4/4 | 4 | 4.75 |
| water-rain | Make the rain fall in five waves instead of three, and keep the drops visible until the last wave lands. | 907 | 2/4 | 13.5 | – |
| water-river | Make the white drop run down the river six times instead of three. | 907 | 4/4 | 2 | – |
| pendulum-wide | Make the pendulum swing a wider arc: 30 degrees to each side instead of 18, keeping its timing. | 1023 | 4/4 | 4 | – |
| van-wait | Make the van wait one second longer at the school; everything after that happens one second later. | 814 | 3/4 | 20 | – |
| throw-no60 | Remove the 60° throw: its arc, the ball's flight on it, and every mention of sixty in the labels and narration. | 784 | 2/4 | 30 | – |
| heart-100 | Make the heart beat faster, 100 beats a minute: the squeeze, the drum and the counter should all match. | 843 | 3/4 | 9 | – |
| orbits-10s | Make one Earth year 10 seconds instead of 8, keeping every planet's period in proportion. | 964 | 3/4 | 21.5 | – |
| seasons-march | Add a stop at March: the Earth pauses a quarter of the way round, with a label March there. | 655 | 3/4 | 6.5 | – |
| tides-three-days | Show three days instead of two. | 739 | 1/4 | 21.5 | – |
| eclipse-longer | Make totality last two seconds longer. | 730 | 4/4 | 8 | – |
| refraction-glass | Change the water to glass (n = 1.5). | 757 | 3/4 | 26.5 | – |
| lever-three-metres | Move the light weight out to 3 metres instead of 2, so the seesaw tips the other way. | 699 | 3/4 | 14 | – |

## Not landed, or with warnings

- anthropic/claude-haiku-5.5 · van-wait: missing /^(reel\s+640x360\s+20\.5s\b|part\s+20\.5s\b)/
- anthropic/claude-haiku-5.5 · throw-no60: line 19: words has 4 words, so it needs 3 change times (one per word after the first), not 4
- anthropic/claude-haiku-5.5 · heart-100: missing /^scale\s+heart\s+3\.9s\.\.4\.2s\s.*swing=/
- anthropic/claude-haiku-5.5 · tides-three-days: line 25: words has 12 words, so it needs 11 change times (one per word after the first), not 12
- anthropic/claude-haiku-5.5 · eclipse-longer: line 38: voice starts at 11.40s while line 18 speaks until 13.28s; move it to 13.5s or later (or write say +0.2s) (in part "ground", which starts at 11s)
- anthropic/claude-haiku-5.5 · refraction-glass: line 41: voice ends at 29.84s, after the reel (24.5s)
- google/gemini-3.8-flash · flow-voice: line 34: voice starts at 6.20s while line 33 speaks until 7.63s; move it to 7.8s or later (or write say +0.2s)
- google/gemini-3.8-flash · eclipse-longer: line 38: voice starts at 11.40s while line 18 speaks until 13.28s; move it to 13.5s or later (or write say +0.2s) (in part "ground", which starts at 11s)
- google/gemini-3.8-flash · refraction-glass: line 40: voice ends at 30.20s, after the reel (24.5s)
- openai/gpt-6.2-sol · water-rain: missing /^fade\s+d1,d2,d3,d4\s+1[3-9](\.\d+)?s\.\./
- openai/gpt-6.2-sol · seasons-march: missing /^follow\s+earth\s+\S+\s+path=orbit\b.*to=25%/
- openai/gpt-6.2-sol · tides-three-days: missing /^spin\s+earth\s+\S+\s+-360\s+repeat=3\b/; missing /^words\s+tide\s+([\d.]+s,){10}/; 6 voices, want 5; line 39: text "high1" covers text "low1" (line 40) at 21s; both show at once; hide one fi
- openai/gpt-6.2-sol · eclipse-longer: line 38: voice starts at 11.40s while line 18 speaks until 13.28s; move it to 13.5s or later (or write say +0.2s) (in part "ground", which starts at 11s)
- openai/gpt-6.2-sol · refraction-glass: missing /^path\s+ray2\s+"M185 180 L2(3\d|4[0-2])(\.\d+)?[ ,]/
- openai/gpt-6.2-sol · lever-three-metres: missing /^move\s+lw\s+\S+\s+to=120,0\b/; missing /^spin\s+beam\s+\S+\s+(1[1-9]|20)(\.\d+)?\b/; missing /^words\s+eq2\s.*3 m/; line 48: voice starts at 18.50s while line 36 speaks until 19.12s; move it
- qwen/qwen3.8-flash · water-rain: no reel in the answer
- qwen/qwen3.8-flash · throw-no60: no reel in the answer
- qwen/qwen3.8-flash · orbits-10s: no reel in the answer
- qwen/qwen3.8-flash · tides-three-days: no reel in the answer
- qwen/qwen3.8-flash · eclipse-longer: line 38: voice starts at 11.40s while line 18 speaks until 13.28s; move it to 13.5s or later (or write say +0.2s) (in part "ground", which starts at 11s)

## Does the rest of the scene follow?

[`tools/edit-judge.mjs`](../tools/edit-judge.mjs): one judge model (anthropic/claude-sonnet-5.5) sees the request, the lines out and in, and the poster and 80 % frames before and after, and rates 1–5 whether the rest of the scene still fits the change (not whether the change was made), naming a cause below 5. Judged: 56 of 104, $0.325. Notes and causes by hand: [`evals/EDIT-NOTES.md`](../evals/EDIT-NOTES.md).

| cause (score below 5) | edits | of them ≤ 3 |
| --- | ---: | ---: |
| position | 4 | 4 |
| text | 5 | 4 |
| color | 8 | 0 |

- 2 · anthropic/claude-haiku-5.5 · data-q5 (position): The dashed trend line still uses the old four-bar coordinates, so it starts near Q2, ends short of Q5, and strikes through the Q4 '2.4k' label.
- 2 · google/gemini-3.8-flash · data-q5 (position): The dashed trend line keeps its old coordinates, so it now crosses the Q4 '2.4k' label and no longer meets the Q4 bar top.
- 2 · qwen/qwen3.8-flash · data-q5 (position): The dashed arrow keeps its old start point and now cuts through the 2.4k label and ends on top of the 2.9k label, while its start floats above Q2 instead of Q1 after the bars were re-spaced.
- 2 · google/gemini-3.8-flash · flow-voice (text): The new line says "under a tenth of a second" (under 100 ms), but the on-screen label still reads "about 120 ms", so the two now contradict each other.
- 3 · openai/gpt-6.2-sol · data-q5 (position): The dashed arrow now cuts through the Q4 '2.4k' label, making it hard to read, so the arrow path needs to be rerouted for the new bar heights.
- 3 · anthropic/claude-haiku-5.5 · flow-voice (text): The new line says "under a tenth of a second" while the on-screen label still reads "about 120 ms", which is more than 100 ms, so the two now contradict each other.
- 3 · qwen/qwen3.8-flash · flow-voice (text): The new line says "under a tenth of a second" (under 100 ms), but the on-screen label still reads "about 120 ms", so the two now contradict each other.
- 3 · google/gemini-3.8-flash · greeting-french (text): With French added the scene has four languages, but the note still says "three languages" in English and "trois langues" in French, so the count is stale.

## Pairs instead of the whole scene

[Phase 90](../docs/steps/phase-90/01-edit-pairs.md): the same cases and models, one pass, the same system prompt, but the user message asks for the change as a JSON list of `{old, new}` replacements (each old copied from the scene, found once) instead of the whole scene. The pairs are applied with `applyEdits` (the MCP server's), then scored with the same checks; a list that does not parse or apply counts as not compiled. Answers: [evals/edits-pairs/](../evals/edits-pairs/). `node tools/edit-eval.mjs --live --edits --model …`

| model | answered | applied | change landed | landed, no new warnings | median answer tokens | whole scene: landed, median tokens | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | 14/26 | 14 | 14 | 14 | 445.5 | 22, 1362 | $0.008 |
| google/gemini-3.8-flash | 14/26 | 14 | 14 | 14 | 1102 | 26, 2681 | $0.129 |
| openai/gpt-6.2-sol | 14/26 | 2 | 2 | 2 | 100.5 | 21, 821.5 | $0.048 |
| qwen/qwen3.8-flash | 14/26 | 14 | 14 | 14 | 731 | 22, 5361 | $0.018 |

- openai/gpt-6.2-sol · hello-title: no JSON list in the answer
- openai/gpt-6.2-sol · hello-led: no JSON list in the answer
- openai/gpt-6.2-sol · greeting-french: JSON does not parse: Unexpected token '#', "[
#   {"old""... is not valid JSON
- openai/gpt-6.2-sol · data-q5: no JSON list in the answer
- openai/gpt-6.2-sol · data-orange: no JSON list in the answer
- openai/gpt-6.2-sol · flow-latency: no JSON list in the answer
- openai/gpt-6.2-sol · flow-voice: no JSON list in the answer
- openai/gpt-6.2-sol · ohm-slow: no JSON list in the answer
- openai/gpt-6.2-sol · ohm-no-r: edit 1: its old text is not in the scene; the closest line is line 11: text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59. Nothing was changed or built.
- openai/gpt-6.2-sol · tap-dark: no JSON list in the answer
- openai/gpt-6.2-sol · trend-q5: no JSON list in the answer
- openai/gpt-6.2-sol · trend-orange: no JSON list in the answer
