# Model eval

20 briefs in evals/prompts.jsonl; answers in evals/responses/<model>/. Valid = compiles; clean = no warnings (voice lengths estimated at 0.36 s a word, no voice engine). Tokenizer: o200k_base. Live answers: OpenRouter, temperature 0, ai/SYSTEM_PROMPT.md as the system message, one pass.
Regenerate with `node tools/eval.mjs --write`.

| model | answered | valid | clean (no warnings) | mean .reel tokens | warnings per answer | cost of the answers |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| anthropic--claude-haiku-5.5 | 20/20 | 20 | 16 | 371 | 0.4 | $0.021 |
| anthropic--claude-opus-5.5 | 20/20 | 20 | 14 | 699 | 0.75 | $0.758 |
| anthropic--claude-sonnet-5.5 | 20/20 | 20 | 16 | 530 | 0.5 | $0.366 |
| deepseek--deepseek-v4.1-flash | 20/20 | 18 | 12 | 506 | 0.7 | $0.035 |
| google--gemini-3.8-flash | 20/20 | 18 | 13 | 629 | 0.65 | $0.336 |
| meta-llama--llama-4-maverick | 20/20 | 17 | 13 | 220 | 0.45 | $0.010 |
| openai--gpt-6.2-sol | 20/20 | 20 | 17 | 387 | 0.35 | $0.086 |
| qwen--qwen3.8-flash | 20/20 | 18 | 17 | 310 | 0.05 | $0.045 |

## First problem per answer

- anthropic--claude-haiku-5.5/request: line 50: voice starts at 2.60s while line 49 speaks until 2.86s; move it to 3.1s or later
- anthropic--claude-haiku-5.5/code: line 15: voice ends at 12.26s, after the reel (8s)
- anthropic--claude-haiku-5.5/steps: line 37: voice starts at 2.40s while line 36 speaks until 3.26s; move it to 3.5s or later
- anthropic--claude-haiku-5.5/compare: line 38: voice starts at 6.40s while line 37 speaks until 8.66s; move it to 8.9s or later
- anthropic--claude-opus-5.5/ohm: line 117: voice starts at 4.60s while line 116 speaks until 4.92s; move it to 5.1s or later
- anthropic--claude-opus-5.5/login: line 59: voice starts at 2.10s while line 58 speaks until 2.40s; move it to 2.6s or later
- anthropic--claude-opus-5.5/request: line 56: voice starts at 2.30s while line 45 speaks until 2.40s; move it to 2.6s or later
- anthropic--claude-opus-5.5/code: line 40: voice starts at 7.20s while line 39 speaks until 7.48s; move it to 7.7s or later
- anthropic--claude-opus-5.5/compare: line 52: voice starts at 3.70s while line 40 speaks until 5.12s; move it to 5.3s or later
- anthropic--claude-opus-5.5/timeline: line 50: voice starts at 3.60s while line 49 speaks until 4.38s; move it to 4.6s or later
- anthropic--claude-sonnet-5.5/bars: line 49: voice starts at 2.40s while line 48 speaks until 3.06s; move it to 3.3s or later
- anthropic--claude-sonnet-5.5/request: line 56: voice starts at 2.20s while line 55 speaks until 2.70s; move it to 2.9s or later
- anthropic--claude-sonnet-5.5/compare: line 39: voice starts at 5.20s while line 38 speaks until 6.10s; move it to 6.3s or later
- anthropic--claude-sonnet-5.5/timeline: line 45: voice starts at 6.10s while line 44 speaks until 6.26s; move it to 6.5s or later
- deepseek--deepseek-v4.1-flash/bars: line 61: voice starts at 1.70s while line 60 speaks until 2.04s; move it to 2.2s or later
- deepseek--deepseek-v4.1-flash/ohm: no reel line in the answer
- deepseek--deepseek-v4.1-flash/request: line 54: voice starts at 1.90s while line 53 speaks until 2.40s; move it to 2.6s or later
- deepseek--deepseek-v4.1-flash/code: line 24: voice ends at 8.24s, after the reel (8s)
- deepseek--deepseek-v4.1-flash/steps: line 55: voice starts at 1.80s while line 54 speaks until 3.06s; move it to 3.3s or later
- deepseek--deepseek-v4.1-flash/progress: line 39: bad time "click"
- deepseek--deepseek-v4.1-flash/compare: line 41: voice starts at 2.00s while line 40 speaks until 2.14s; move it to 2.3s or later
- deepseek--deepseek-v4.1-flash/timeline: line 52: voice starts at 2.20s while line 51 speaks until 3.10s; move it to 3.3s or later
- google--gemini-3.8-flash/countdown: line 8: a second color on "spinring" overrides line 7 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash/pie-less: line 40: voice starts at 4.00s while line 38 speaks until 4.50s; move it to 4.7s or later
- google--gemini-3.8-flash/request: line 44: a second color on "card_db" overrides line 43 for the whole timeline; use one color per object and property (or pulse/show/hide)
- google--gemini-3.8-flash/code: line 4: expected a WxH size, got "440,165"
- google--gemini-3.8-flash/steps: line 30: voice starts at 2.80s while line 17 speaks until 3.06s; move it to 3.3s or later
- google--gemini-3.8-flash/compare: line 39: expected a time span like 1s..2.5s, got "0"
- google--gemini-3.8-flash/timeline: line 48: voice starts at 3.30s while line 34 speaks until 5.56s; move it to 5.8s or later
- meta-llama--llama-4-maverick/countdown: line 6: duplicate id "num"
- meta-llama--llama-4-maverick/bars: line 26: voice starts at 2.60s while line 25 speaks until 4.76s; move it to 5.0s or later
- meta-llama--llama-4-maverick/ohm: line 5: bad id "bat+"
- meta-llama--llama-4-maverick/request: line 23: voice starts at 2.20s while line 16 speaks until 2.80s; move it to 3.0s or later
- meta-llama--llama-4-maverick/code: line 4: voice ends at 7.62s, after the reel (6s)
- meta-llama--llama-4-maverick/bilingual: line 9: say needs a start time and an argument
- meta-llama--llama-4-maverick/compare: line 11: voice ends at 6.54s, after the reel (6s)
- openai--gpt-6.2-sol/ohm: line 41: voice starts at 3.20s while line 40 speaks until 3.48s; move it to 3.7s or later
- openai--gpt-6.2-sol/request: line 43: voice starts at 2.25s while line 42 speaks until 2.50s; move it to 2.7s or later
- openai--gpt-6.2-sol/code: line 13: voice ends at 8.62s, after the reel (8s)
- qwen--qwen3.8-flash/ohm: no reel line in the answer
- qwen--qwen3.8-flash/request: no reel line in the answer
- qwen--qwen3.8-flash/compare: line 32: voice starts at 2.10s while line 31 speaks until 2.18s; move it to 2.4s or later
