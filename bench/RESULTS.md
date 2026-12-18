# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 856 | 4030 | 4.7× | 174.0 KB |
| app-tap.reel | 764 | 2080 | 2.7× | 116.2 KB |
| countdown.reel | 452 | 2418 | 5.3× | 81.6 KB |
| data-story.reel | 431 | 2714 | 6.3× | 130.7 KB |
| greeting.reel | 371 | 1254 | 3.4× | 96.6 KB |
| hello.reel | 579 | 2058 | 3.6× | 158.7 KB |
| jingle.reel | 679 | 2256 | 3.3× | 107.5 KB |
| ohms-law.reel | 746 | 2660 | 3.6× | 146.3 KB |
| passwords.reel | 1536 | 13560 | 8.8× | 556.0 KB |
| request-flow.reel | 514 | 2381 | 4.6× | 154.7 KB |
| sound-check.reel | 819 | 2785 | 3.4× | 150.3 KB |
| **total** | **7747** | **38196** | **4.9×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
