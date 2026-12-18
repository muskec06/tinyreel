# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 856 | 4030 | 4.7× | 174.1 KB |
| app-tap.reel | 764 | 2080 | 2.7× | 116.3 KB |
| countdown.reel | 452 | 2418 | 5.3× | 81.8 KB |
| data-story.reel | 431 | 2714 | 6.3× | 130.9 KB |
| greeting.reel | 371 | 1254 | 3.4× | 96.7 KB |
| hello.reel | 579 | 2058 | 3.6× | 158.8 KB |
| jingle.reel | 679 | 2256 | 3.3× | 107.7 KB |
| ohms-law.reel | 746 | 2660 | 3.6× | 146.4 KB |
| passwords.reel | 1536 | 13560 | 8.8× | 556.2 KB |
| request-flow.reel | 514 | 2381 | 4.6× | 154.8 KB |
| sound-check.reel | 819 | 2785 | 3.4× | 150.5 KB |
| **total** | **7747** | **38196** | **4.9×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
