# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 773 | 3562 | 4.6× | 59.6 KB |
| app-tap.reel | 762 | 2158 | 2.8× | 45.7 KB |
| data-story.reel | 651 | 1894 | 2.9× | 50.4 KB |
| greeting.reel | 371 | 1261 | 3.4× | 39.0 KB |
| hello.reel | 579 | 2063 | 3.6× | 58.8 KB |
| jingle.reel | 671 | 2248 | 3.4× | 33.7 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 54.4 KB |
| **total** | **4553** | **15838** | **3.5×** | |
