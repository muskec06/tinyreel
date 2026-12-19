# Phase 176 trial: "Edits keep reel, parts, ids." in the guide

Not adopted (D-140). The guide stayed as it was; these answers are kept as evidence and are not scored into bench/.

| run | guide | result |
| --- | --- | --- |
| edits-a | A: "Over 15 s" → "New over 15 s", "Edits keep reel, parts, ids." added; for room: `spin` merged into the `scale` row, `server` (not an icon) and `poster=3` in the example dropped, "One command per line." dropped | GPT-6.2 Sol, 30 edit cases: 28 landed (was 24), 0 of 29 part-less scenes split into parts (was 11) |
| responses-a | A | short set, four models: 66 clean of 80 (v20: 72); Gemini put the reel line on the fence line in 2 answers, Qwen ran out of length in 4 |
| edits-b | B ([guide-b.md](guide-b.md)): A with "One command per line." back, `rate=150` and "`#fff` is a color" shortened | GPT: 27 landed, 0 splits |
| responses-b | B | 61 clean of 80; Gemini fence-line answers 3, Qwen length 5 |
| control-old-guide | today's guide, same day | Haiku 20 of 20 clean (B: 16) |

The control (the other three models were stopped when the OpenRouter credit ran out) points at the guide, not model drift.
Next try: say it in the edit request instead (evals' edit message, the MCP edit tool), so the system prompt for new scenes is untouched.
