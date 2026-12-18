# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 856 | 4022 | 4.7× | 169.7 KB |
| app-tap.reel | 764 | 2072 | 2.7× | 112.0 KB |
| countdown.reel | 452 | 2410 | 5.3× | 85.4 KB |
| data-story.reel | 431 | 2708 | 6.3× | 126.5 KB |
| greeting.reel | 371 | 1248 | 3.4× | 92.5 KB |
| hello.reel | 579 | 2050 | 3.5× | 154.6 KB |
| jingle.reel | 679 | 2248 | 3.3× | 103.4 KB |
| ohms-law.reel | 746 | 2652 | 3.6× | 142.0 KB |
| passwords.reel | 1536 | 13554 | 8.8× | 550.0 KB |
| request-flow.reel | 514 | 2373 | 4.6× | 150.5 KB |
| sound-check.reel | 819 | 2777 | 3.4× | 149.3 KB |
| **total** | **7747** | **38114** | **4.9×** | |

sub=words on hello.reel: +2221 bytes of CSS and markup for 7.4 s of speech (302 B/s).
