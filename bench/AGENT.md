# Agent loop eval

Models drive the tinyreel MCP server through OpenRouter tool calling (temperature 0, up to 12 turns), once with build/check/guide only and once also with `tinyreel_still`, which returns a frame as an image. Briefs: bars, timeline, request from evals/prompts.jsonl. "Warnings left" counts warnings in the last successful build. Runs in evals/agent/. Regenerate: `node tools/agent-eval.mjs --write`.

| model | tools | runs | built | warnings left (mean) | turns (mean) | frames looked at | cost (mean) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic/claude-haiku-5.5 | build only | 3 | 3 | 0.00 | 4.0 | 0 | $0.0031 |
| anthropic/claude-haiku-5.5 | with still | 3 | 3 | 0.00 | 6.0 | 16 | $0.0070 |
| google/gemini-3.8-flash | build only | 3 | 3 | 0.00 | 10.3 | 0 | $0.0689 |
| google/gemini-3.8-flash | with still | 3 | 3 | 0.33 | 12.0 | 11 | $0.0862 |
| openai/gpt-6.2-sol | build only | 3 | 3 | 0.00 | 3.0 | 0 | $0.0146 |
| openai/gpt-6.2-sol | with still | 3 | 3 | 0.00 | 6.0 | 12 | $0.0391 |

With `tinyreel_still`, Claude Haiku 5.5 and GPT-6.2 Sol looked at frames in every run and rebuilt after looking in 5 of 6 (builds 6 → 14 across the six runs); runs cost about 2.3–2.7× more. Gemini 3.8 Flash rebuilds until the turn limit either way. Every run ended with a built file. Whether the frames made the videos better is not scored here.
