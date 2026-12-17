# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 773 | 3474 | 4.5× | 131.6 KB |
| app-tap.reel | 764 | 2072 | 2.7× | 101.9 KB |
| countdown.reel | 452 | 2410 | 5.3× | 70.7 KB |
| data-story.reel | 431 | 2708 | 6.3× | 117.3 KB |
| greeting.reel | 371 | 1248 | 3.4× | 88.9 KB |
| hello.reel | 579 | 2050 | 3.5× | 139.8 KB |
| jingle.reel | 679 | 2248 | 3.3× | 67.3 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 129.8 KB |
| passwords.reel | 1536 | 13554 | 8.8× | 498.7 KB |
| request-flow.reel | 514 | 2373 | 4.6× | 129.2 KB |
| **total** | **6845** | **34789** | **5.1×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
