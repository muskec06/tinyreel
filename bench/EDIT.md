# Edit eval

<!-- written by: node tools/edit-eval.mjs --write -->

A working reel from examples/ and a one-sentence change request, one pass, no tools: the model gets [`ai/SYSTEM_PROMPT.md`](../ai/SYSTEM_PROMPT.md) and returns the whole edited scene. The change **landed** when a check written with the case passes (a regex on the result, or the count of voices); lines changed count trimmed lines added and removed against the original (comments and blank lines included in the reel, blank lines ignored). Cases: [`evals/edits.jsonl`](../evals/edits.jsonl); answers: [`evals/edits/`](../evals/edits/).

| All answers | landed | median lines changed (added + removed) |
| --- | ---: | ---: |
| 48 | 48 | 4 |

| model | answered | compile | change landed | landed, no new warnings | median lines changed (+/−) | median answer tokens | cost |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | 12/12 | 12 | 12 | 12 | 2 / 2 | 966 | $0.009 |
| google/gemini-3.8-flash | 12/12 | 12 | 12 | 11 | 1.5 / 1.5 | 1444 | $0.120 |
| openai/gpt-6.2-sol | 12/12 | 12 | 12 | 12 | 2 / 2 | 608.5 | $0.099 |
| qwen/qwen3.8-flash | 12/12 | 12 | 12 | 12 | 2 / 2 | 1091 | $0.018 |

| case | request | reel tokens | landed | median lines changed |
| --- | --- | ---: | ---: | ---: |
| hello-title | Change the title text to "tinyreel demo". | 599 | 4/4 | 2 |
| hello-led | Make the LED turn orange (#ff8a3d) instead of green. | 599 | 4/4 | 2 |
| greeting-french | Add French: "Bonjour" for the big word, and translate the note and both voice lines too. | 388 | 4/4 | 12 |
| greeting-spin | Make the globe's lines spin half as fast. | 388 | 4/4 | 2 |
| data-q5 | Add a fifth quarter, Q5, at 2.9k, growing in like the others. | 430 | 4/4 | 11.5 |
| data-orange | Highlight the fourth bar and its value in orange (#ff8a3d) instead of green. | 430 | 4/4 | 4 |
| flow-latency | The request now takes about 80 ms; update the label. | 534 | 4/4 | 2 |
| flow-voice | Add a third voice line at the end: "All in under a tenth of a second." | 534 | 4/4 | 3 |
| ohm-slow | Make the three electrons travel twice as slowly (their moves take twice as long). | 764 | 4/4 | 6 |
| ohm-no-r | Remove the "R" label above the resistor. | 764 | 4/4 | 2 |
| tap-rename | Rename the app to "Plant check" and the button to "Check now". | 783 | 4/4 | 4 |
| tap-dark | Make the page background dark (#0e1726) and keep the three captions readable on it. | 783 | 4/4 | 8 |

## Not landed, or with warnings

- google/gemini-3.8-flash · flow-voice: line 34: voice starts at 6.20s while line 33 speaks until 7.63s; move it to 7.8s or later (or write say +0.2s)
