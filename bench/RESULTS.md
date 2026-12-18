# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 856 | 4030 | 4.7× | 175.2 KB |
| app-tap.reel | 764 | 2080 | 2.7× | 117.4 KB |
| binary-search.reel | 906 | 9290 | 10.3× | 425.0 KB |
| countdown.reel | 452 | 2418 | 5.3× | 82.8 KB |
| data-story.reel | 431 | 2714 | 6.3× | 131.9 KB |
| git-branch.reel | 853 | 5907 | 6.9× | 323.8 KB |
| greeting.reel | 371 | 1254 | 3.4× | 97.8 KB |
| hello.reel | 579 | 2058 | 3.6× | 159.9 KB |
| jingle.reel | 679 | 2256 | 3.3× | 108.7 KB |
| ohms-law.reel | 746 | 2660 | 3.6× | 147.5 KB |
| passwords.reel | 1536 | 13560 | 8.8× | 557.2 KB |
| request-flow.reel | 514 | 2381 | 4.6× | 155.9 KB |
| sound-check.reel | 819 | 2785 | 3.4× | 151.5 KB |
| **total** | **9506** | **53393** | **5.6×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
