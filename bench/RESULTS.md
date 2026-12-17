# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 773 | 3474 | 4.5× | 62.0 KB |
| app-tap.reel | 764 | 2072 | 2.7× | 48.0 KB |
| data-story.reel | 407 | 1975 | 4.9× | 52.3 KB |
| greeting.reel | 371 | 1261 | 3.4× | 39.9 KB |
| hello.reel | 579 | 2063 | 3.6× | 60.5 KB |
| jingle.reel | 679 | 2248 | 3.3× | 54.7 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 55.4 KB |
| passwords.reel | 1536 | 13554 | 8.8× | 212.1 KB |
| request-flow.reel | 514 | 2373 | 4.6× | 60.6 KB |
| **total** | **6369** | **31672** | **5.0×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
