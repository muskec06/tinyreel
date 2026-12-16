# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 773 | 3562 | 4.6× | 61.6 KB |
| app-tap.reel | 762 | 2158 | 2.8× | 47.7 KB |
| data-story.reel | 407 | 1975 | 4.9× | 51.6 KB |
| greeting.reel | 371 | 1261 | 3.4× | 39.3 KB |
| hello.reel | 579 | 2063 | 3.6× | 59.9 KB |
| jingle.reel | 679 | 2248 | 3.3× | 54.1 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 54.8 KB |
| passwords.reel | 1536 | 13642 | 8.9× | 211.8 KB |
| request-flow.reel | 514 | 2461 | 4.8× | 60.2 KB |
| **total** | **6367** | **32022** | **5.0×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
