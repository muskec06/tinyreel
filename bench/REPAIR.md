# One round of repair (v13)

Every v13 answer (20 short and 6 long briefs, four models) that failed or warned, sent back once to the same model with its compiler messages, as `tinyreel check` prints them. Answers with no reel line are not sent. Regenerate with `node tools/repair-eval.mjs --write`.

| model | sent back | now valid | now clean | empty, not sent | cost |
| --- | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | 3 (1 failed, 2 warned) | 3 | 3 | 0 | $0.004 |
| openai/gpt-6.2-sol | 2 (1 failed, 1 warned) | 2 | 2 | 0 | $0.033 |
| google/gemini-3.8-flash | 6 (3 failed, 3 warned) | 6 | 4 | 0 | $0.141 |
| qwen/qwen3.8-flash | 0 (0 failed, 0 warned) | 0 | 0 | 6 | $0.000 |
| **all** | 11 (5 failed, 6 warned) | 11 | 9 | 6 | $0.177 |

## The loop: write, check, fix once

| briefs | answers | clean in one pass | clean after one repair | empty |
| --- | ---: | ---: | ---: | ---: |
| short | 80 | 74 | 78 | 2 |
| long | 24 | 13 | 18 | 4 |
