# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 773 | 3474 | 4.5× | 146.9 KB |
| app-tap.reel | 764 | 2072 | 2.7× | 115.8 KB |
| countdown.reel | 452 | 2410 | 5.3× | 86.8 KB |
| data-story.reel | 431 | 2708 | 6.3× | 131.9 KB |
| greeting.reel | 371 | 1248 | 3.4× | 94.2 KB |
| hello.reel | 579 | 2050 | 3.5× | 155.8 KB |
| jingle.reel | 679 | 2248 | 3.3× | 104.7 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 144.5 KB |
| passwords.reel | 1536 | 13554 | 8.8× | 557.1 KB |
| request-flow.reel | 514 | 2373 | 4.6× | 155.0 KB |
| sound-check.reel | 819 | 2777 | 3.4× | 151.0 KB |
| **total** | **7664** | **37566** | **4.9×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
