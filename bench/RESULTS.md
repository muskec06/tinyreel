# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| app-tap.reel | 762 | 2158 | 2.8× | 44.7 KB |
| data-story.reel | 651 | 1894 | 2.9× | 51.6 KB |
| hello.reel | 579 | 1939 | 3.3× | 58.6 KB |
| jingle.reel | 668 | 2248 | 3.4× | 30.6 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 53.7 KB |
| **total** | **3406** | **10891** | **3.2×** | |
