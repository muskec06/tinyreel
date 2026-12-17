# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 773 | 3474 | 4.5× | 137.4 KB |
| app-tap.reel | 764 | 2072 | 2.7× | 108.1 KB |
| countdown.reel | 452 | 2410 | 5.3× | 82.3 KB |
| data-story.reel | 431 | 2708 | 6.3× | 120.9 KB |
| greeting.reel | 371 | 1248 | 3.4× | 91.7 KB |
| hello.reel | 579 | 2050 | 3.5× | 143.3 KB |
| jingle.reel | 679 | 2248 | 3.3× | 102.1 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 132.6 KB |
| passwords.reel | 1536 | 13554 | 8.8× | 531.0 KB |
| request-flow.reel | 514 | 2373 | 4.6× | 146.0 KB |
| **total** | **6845** | **34789** | **5.1×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
