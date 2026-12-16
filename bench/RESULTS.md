# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| app-tap.reel | 762 | 2158 | 2.8× | 45.7 KB |
| data-story.reel | 651 | 1894 | 2.9× | 50.4 KB |
| hello.reel | 579 | 2063 | 3.6× | 58.8 KB |
| jingle.reel | 668 | 2248 | 3.4× | 30.6 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 54.4 KB |
| **total** | **3406** | **11015** | **3.2×** | |
