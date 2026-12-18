# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 856 | 4030 | 4.7× | 175.2 KB |
| app-tap.reel | 764 | 2080 | 2.7× | 117.4 KB |
| binary-search.reel | 906 | 9290 | 10.3× | 425.0 KB |
| countdown.reel | 452 | 2422 | 5.4× | 82.8 KB |
| data-story.reel | 431 | 2722 | 6.3× | 131.9 KB |
| git-branch.reel | 827 | 5795 | 7.0× | 323.5 KB |
| greeting.reel | 371 | 1254 | 3.4× | 97.8 KB |
| hello.reel | 579 | 2058 | 3.6× | 159.9 KB |
| jingle.reel | 679 | 2260 | 3.3× | 108.7 KB |
| ohms-law.reel | 746 | 2668 | 3.6× | 147.5 KB |
| passwords.reel | 1536 | 13564 | 8.8× | 557.2 KB |
| pythagoras.reel | 1084 | 6760 | 6.2× | 493.3 KB |
| request-flow.reel | 514 | 2385 | 4.6× | 155.9 KB |
| sound-check.reel | 819 | 2785 | 3.4× | 151.5 KB |
| **total** | **10564** | **60073** | **5.7×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
