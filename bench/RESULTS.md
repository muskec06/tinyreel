# Token benchmark

Tokenizer: o200k_base (js-tiktoken). Comment lines are not counted.
Regenerate with `npm run bench`.

| scene | .reel tokens | SVG + CSS tokens (picture and motion only) | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit.reel | 856 | 4030 | 4.7× | 175.2 KB |
| app-tap.reel | 764 | 2080 | 2.7× | 117.4 KB |
| binary-count.reel | 1493 | 9259 | 6.2× | 432.7 KB |
| binary-search.reel | 906 | 9288 | 10.3× | 425.0 KB |
| bubble-sort.reel | 1403 | 8602 | 6.1× | 391.0 KB |
| compound-interest.reel | 778 | 8295 | 10.7× | 388.1 KB |
| countdown.reel | 452 | 2396 | 5.3× | 82.8 KB |
| data-story.reel | 431 | 2707 | 6.3× | 131.9 KB |
| delivery-route.reel | 787 | 4610 | 5.9× | 282.1 KB |
| dns.reel | 850 | 7071 | 8.3× | 463.9 KB |
| doppler.reel | 1331 | 7274 | 5.5× | 549.7 KB |
| eclipse.reel | 679 | 8140 | 12.0× | 448.4 KB |
| git-branch.reel | 827 | 5748 | 7.0× | 323.4 KB |
| gradient-descent.reel | 882 | 6132 | 7.0× | 434.7 KB |
| greeting.reel | 371 | 1175 | 3.2× | 97.6 KB |
| half-life.reel | 817 | 7805 | 9.6× | 414.6 KB |
| heartbeat.reel | 814 | 9245 | 11.4× | 398.5 KB |
| hello.reel | 579 | 1848 | 3.2× | 159.5 KB |
| jingle.reel | 679 | 2024 | 3.0× | 108.3 KB |
| lever.reel | 649 | 5866 | 9.0× | 439.4 KB |
| moon-phases.reel | 1100 | 6580 | 6.0× | 302.1 KB |
| neural-net.reel | 1791 | 9955 | 5.6× | 447.4 KB |
| ohms-law.reel | 746 | 2518 | 3.4× | 147.2 KB |
| orbits.reel | 921 | 6812 | 7.4× | 523.8 KB |
| passwords.reel | 1540 | 13536 | 8.8× | 557.2 KB |
| pendulum-clock.reel | 988 | 6911 | 7.0× | 358.0 KB |
| photosynthesis.reel | 896 | 6743 | 7.5× | 452.8 KB |
| projectile.reel | 745 | 5399 | 7.2× | 354.1 KB |
| pythagoras.reel | 1103 | 6869 | 6.2× | 493.6 KB |
| refraction.reel | 719 | 6103 | 8.5× | 423.0 KB |
| request-flow.reel | 514 | 2385 | 4.6× | 155.9 KB |
| seasons.reel | 612 | 5666 | 9.3× | 456.8 KB |
| sound-check.reel | 819 | 2575 | 3.1× | 151.1 KB |
| sound-waves.reel | 1067 | 7487 | 7.0× | 377.9 KB |
| supply-demand.reel | 727 | 5569 | 7.7× | 430.0 KB |
| tides.reel | 699 | 7213 | 10.3× | 500.6 KB |
| water-cycle.reel | 874 | 6582 | 7.5× | 290.7 KB |
| **total** | **32209** | **222498** | **6.9×** | |

sub=words on hello.reel: +2227 bytes of CSS and markup for 7.8 s of speech (286 B/s).
