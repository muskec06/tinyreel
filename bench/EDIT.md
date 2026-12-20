# Edit eval

<!-- written by: node tools/edit-eval.mjs --write -->

A working reel from examples/ and a one-sentence change request, one pass, no tools: the model gets [`ai/SYSTEM_PROMPT.md`](../ai/SYSTEM_PROMPT.md) and returns the whole edited scene. The change **landed** when a check written with the case passes (a regex on the result, or the count of voices); lines changed count trimmed lines added and removed against the original (comments and blank lines included in the reel, blank lines ignored). Cases: [`evals/edits.jsonl`](../evals/edits.jsonl); answers: [`evals/edits/`](../evals/edits/).

| All answers | landed | median lines added / removed |
| --- | ---: | ---: |
| 160 | 146 | 3 / 3 |

| model | answered | compile | change landed | landed, no new warnings | median lines changed (+/−) | median answer tokens | rest follows (judge, mean 1–5) | judge ≤ 3 | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | 40/40 | 38 | 36 | 36 | 3.5 / 2.5 | 1821 | – | 0 | $0.050 |
| google/gemini-3.8-flash | 40/40 | 40 | 38 | 38 | 3 / 2.5 | 3222.5 | – | 0 | $0.773 |
| openai/gpt-6.2-sol | 40/40 | 40 | 38 | 38 | 4 / 3 | 913.5 | – | 0 | $0.498 |
| qwen/qwen3.8-flash | 40/40 | 35 | 34 | 34 | 3 / 3 | 4461 | – | 0 | $0.132 |

| case | request | reel tokens | landed | median lines changed | rest follows (judge) |
| --- | --- | ---: | ---: | ---: | ---: |
| hello-title | Change the title text to "tinyreel demo". | 599 | 4/4 | 2 | – |
| hello-led | Make the LED turn orange (#ff8a3d) instead of green. | 599 | 4/4 | 2 | – |
| greeting-french | Add French: "Bonjour" for the big word, and translate the note and both voice lines too. | 388 | 4/4 | 11 | – |
| greeting-spin | Make the globe's lines spin half as fast. | 388 | 4/4 | 2 | – |
| data-q5 | Add a fifth quarter, Q5, at 2.9k, growing in like the others. | 430 | 4/4 | 4 | – |
| data-orange | Highlight the fourth bar and its value in orange (#ff8a3d) instead of green. | 430 | 4/4 | 4 | – |
| flow-latency | The request now takes about 80 ms; update the label. | 534 | 4/4 | 2 | – |
| flow-voice | Add a third voice line at the end: "All in under a tenth of a second." | 534 | 4/4 | 1 | – |
| ohm-slow | Make the three electrons travel twice as slowly (their moves take twice as long). | 764 | 4/4 | 6 | – |
| ohm-no-r | Remove the "R" label above the resistor. | 764 | 3/4 | 2 | – |
| tap-rename | Rename the app to "Plant check" and the button to "Check now". | 783 | 4/4 | 4 | – |
| tap-dark | Make the page background dark (#0e1726) and keep the three captions readable on it. | 783 | 4/4 | 8 | – |
| trend-q5 | Add a fifth quarter, Q5, at 2.9k, growing in like the others. | 397 | 4/4 | 4 | – |
| trend-orange | Highlight the fourth bar and its value in orange (#ff8a3d) instead of green. | 397 | 4/4 | 4 | – |
| water-rain | Make the rain fall in five waves instead of three, and keep the drops visible until the last wave lands. | 907 | 4/4 | 4 | – |
| water-river | Make the white drop run down the river six times instead of three. | 907 | 4/4 | 2 | – |
| pendulum-wide | Make the pendulum swing a wider arc: 30 degrees to each side instead of 18, keeping its timing. | 1023 | 4/4 | 4.5 | – |
| van-wait | Make the van wait one second longer at the school; everything after that happens one second later. | 814 | 0/4 | 18 | – |
| throw-no60 | Remove the 60° throw: its arc, the ball's flight on it, and every mention of sixty in the labels and narration. | 784 | 3/4 | 12 | – |
| heart-100 | Make the heart beat faster, 100 beats a minute: the squeeze, the drum and the counter should all match. | 843 | 2/4 | 8 | – |
| orbits-10s | Make one Earth year 10 seconds instead of 8, keeping every planet's period in proportion. | 964 | 3/4 | 19 | – |
| seasons-march | Add a stop at March: the Earth pauses a quarter of the way round, with a label March there. | 655 | 4/4 | 6 | – |
| tides-three-days | Show three days instead of two. | 739 | 2/4 | 6 | – |
| eclipse-longer | Make totality last two seconds longer. | 730 | 4/4 | 6 | – |
| refraction-glass | Change the water to glass (n = 1.5). | 757 | 4/4 | 16 | – |
| lever-three-metres | Move the light weight out to 3 metres instead of 2, so the seesaw tips the other way. | 699 | 4/4 | 12 | – |
| doppler-three-semitones | Make the pitch drop three semitones instead of two. | 1367 | 4/4 | 2.5 | – |
| dns-wikipedia | Look up wikipedia.org instead of example.com. | 887 | 4/4 | 18 | – |
| market-demand-falls | Make demand fall instead, so the price drops to four dollars. | 759 | 4/4 | 16 | – |
| leaf-third-co2 | Add a third carbon dioxide molecule. | 928 | 4/4 | 5 | – |
| bubble-orange | Make the sorted bars turn orange instead of green. | 1447 | 4/4 | 8 | – |
| bubble-slow-swaps | Make every swap take 0.8 seconds instead of 0.5. | 1447 | 4/4 | 24 | – |
| half-red | Make the decayed atoms turn red instead of grey. | 841 | 4/4 | 8 | – |
| half-four-seconds | Make each half-life 4 seconds instead of 3.5, keeping the first decay at 10 s. | 841 | 3/4 | 24.5 | – |
| nn-dog | Make the network pick dog instead of cat. | 1817 | 4/4 | 22.5 | – |
| nn-fifth-hidden | Add a fifth hidden unit. | 1817 | 3/4 | 76 | – |
| gd-loss-04 | Make the final loss 0.4 instead of 0.5. | 913 | 4/4 | 2 | – |
| gd-two-more-steps | Add two more small steps so the yellow ball stops at 50%. | 913 | 4/4 | 6 | – |
| bin-green | Make the lit bits green instead of yellow. | 1532 | 4/4 | 8 | – |
| bin-stop-12 | Stop counting at 12 instead of 15. | 1532 | 3/4 | 14 | – |

## Not landed, or with warnings

- anthropic/claude-haiku-5.5 · van-wait: missing /^(reel\s+640x360\s+20\.5s\b|part\s+20\.5s\b)/
- anthropic/claude-haiku-5.5 · heart-100: missing /^scale\s+heart\s+3\.9s\.\.4\.2s\s.*swing=/
- anthropic/claude-haiku-5.5 · tides-three-days: line 25: words has 12 words, so it needs 11 change times (one per word after the first), not 12
- anthropic/claude-haiku-5.5 · bin-stop-12: line 56: words has 13 words, so it needs 12 change times (one per word after the first), not 13
- google/gemini-3.8-flash · van-wait: missing /^(reel\s+640x360\s+20\.5s\b|part\s+20\.5s\b)/
- google/gemini-3.8-flash · half-four-seconds: missing /^color\s+a4\b[^\n]*\s14s/; missing /^color\s+a6\b[^\n]*\s18s/; missing /^color\s+a9\b[^\n]*\s22s/; missing /^words\s+left\s+10s,14s,18s,22s\b/; 0 voices, want 7
- openai/gpt-6.2-sol · ohm-no-r: still /^\w+\s+rlab\b/
- openai/gpt-6.2-sol · van-wait: missing /^(reel\s+640x360\s+20\.5s\b|part\s+20\.5s\b)/
- qwen/qwen3.8-flash · van-wait: missing /^(reel\s+640x360\s+20\.5s\b|part\s+20\.5s\b)/
- qwen/qwen3.8-flash · throw-no60: no reel in the answer
- qwen/qwen3.8-flash · heart-100: no reel in the answer
- qwen/qwen3.8-flash · orbits-10s: no reel in the answer
- qwen/qwen3.8-flash · tides-three-days: no reel in the answer
- qwen/qwen3.8-flash · nn-fifth-hidden: no reel in the answer

## Does the rest of the scene follow?

[`tools/edit-judge.mjs`](../tools/edit-judge.mjs): one judge model (–) sees the request, the lines out and in, and the poster and 80 % frames before and after, and rates 1–5 whether the rest of the scene still fits the change (not whether the change was made), naming a cause below 5. Judged: 0 of 160, $0.000. Notes and causes by hand: [`evals/EDIT-NOTES.md`](../evals/EDIT-NOTES.md).

| cause (score below 5) | edits | of them ≤ 3 |
| --- | ---: | ---: |




## Pairs instead of the whole scene

[Phase 90](../docs/steps/phase-90/01-edit-pairs.md): the same cases and models, one pass, the same system prompt, but the user message asks for the change as a JSON list of `{old, new}` replacements (each old copied from the scene, found once) instead of the whole scene. The pairs are applied with `applyEdits` (the MCP server's), then scored with the same checks; a list that does not parse or apply counts as not compiled. Answers: [evals/edits-pairs/](../evals/edits-pairs/). `node tools/edit-eval.mjs --live --edits --model …`

| model | answered | applied | change landed | landed, no new warnings | median answer tokens | whole scene: landed, median tokens | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | 14/40 | 14 | 14 | 14 | 445.5 | 36, 1821 | $0.008 |
| google/gemini-3.8-flash | 14/40 | 14 | 14 | 14 | 1102 | 38, 3222.5 | $0.129 |
| openai/gpt-6.2-sol | 14/40 | 2 | 2 | 2 | 100.5 | 38, 913.5 | $0.048 |
| qwen/qwen3.8-flash | 14/40 | 14 | 14 | 14 | 731 | 34, 4461 | $0.018 |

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
