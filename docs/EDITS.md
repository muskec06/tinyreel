# Edits, before and after

Every answer of the edit eval: a working scene from [examples/](../examples/), a one-sentence change request, four
models, one pass each, given only [ai/SYSTEM_PROMPT.md](../ai/SYSTEM_PROMPT.md) and the scene (temperature 0,
OpenRouter). None is picked or touched up: 146 of 155 changes landed (the case's own check passes).
Under each still: the lines the model took out (−) and put in (+); blank lines are not counted. Click a still to open
that scene in the playground. Scores: [bench/EDIT.md](../bench/EDIT.md). Regenerate: `node tools/edits-page.mjs --write`.

### hello-title

> Change the title text to "tinyreel demo".

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDshUI_pmiC6iA20WzaIACTbunJSoiIouCSMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozRU22HozVDiYexuw72G6CsE8BjS2bT3BB1fG_WAz7Hx0vssQ9tvoYmvDlPrgXWlfwXcWtWstSQZrWyhJj0JRaMIDtnfFFbUs5wq9D9EOBScySaI9RkwkAILTbKWRRtc9joQUwX2xhZA4WHfXxEJROhZoiyurra3zRW7uWtfZSa4V0n5uFj--L-2OT5eGx4PfdxV-fv12bnkpxeTC17UR2zoZbBmX2QCc0oxJCi7pkXGKoWCndphUShqEOPh7W1yxWhslcHBVbAqe9CY26F0Xbn2P9IYziZFzLblK4bpiLnASl2vDeb6IGUVlQlPITF8wb3xcMFy9HDN5KhvXY_SU04wpDS2PSmIo5AW0OCtZzeU86FH0fttCMJ5xukJ68_bT08rTBMUizCudr2VSuqFsLVo7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmL4bpfid05zt74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghAVCKNHh9GL54ilZBUIY4SHZ-QeL86dKp_x1QD34XUGznC7K5wkqJKVv_bBcD8CIDFhu4_XSaRIaf8D5WhhZhSchPoXypyExhdYh6fdtsM-EhEzLoLeD81UxNX5JOqH-mXSC_yEpCfVxdlA2bmeTYB5Bx2N6PW-x28YFtC6OUw2l7SxcgEFw3V1r8fHzu3l7pZNSEhqQ_n3xZZfNR7BpW_gaLo7E0lcj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-before.jpg" width="200" alt="hello-title: before"></a><br>[`hello.reel`](../evals/edit-bases/hello.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotHs_8Zr4ZZ66wxsbbvsTB3lPAvoNtSwT7GFBT03iGD64Y9j0l2PnB-TZB2G8GNzQUJtcH7wp6Bd8SKtcQi3qiBlrxY6o5DJMBm21-xUlkUqPzYaA-l0xF0UDHARMJQCp5cm0QD659nAgl7XyM4L5QniocyG3rIdecj1ma_IoMUZUtDLttXEsTw2jE3Vwxfnxfah6_LlWPB79vS_z8-u1c95JKqIVvKptuqqinYlgaBEjOE6E4pOJHITn6XJzKEUprZRGG3t9TfiUqY3WKgyuHOpdRZ4canWvDne8Q30qhMHJulNQxXJvPCU7BxcpKmS3BgqO0oc5VYi6YN35YMFK_HDNpKmrXYdSU8URoA6OOWqHP1QW0KCtEJdXc6DHo_aZBKmQi-TXi27efnmaeOpgugVlpspWKCtcXDaGhsYNKjNk0zO9ZUptWSs8KD_aBBID4VmkJYTTWwkAYcHAIjEYpVHwWmhZVtbKL0BSF7fJ-mu-Ebn1LF66cuZmCyDTWqUQqT9xMQcr_5KYz12iM8tZKQ-kT12jI9GXcqLIl4fxzcCYCY5yZcLpYXjxn14ExwWSIdv6BcH6qfPJfBVS93-U8yfgS-dxBh6jwje-X8QCCqYBlGq-XSqNQ-wPOYxHsOjwxycmUPTWlk2kVom7fBHoWyNi0ETrqnS_zqfCL0wn1T6cT_A9OUaiOs4KidjuKgn0EH4_xzbzK7moX0Lhh7GooqCW4AIvg2m1D-Pj53bzC4ilSMR4Q_337JZf1x7BuGvgKbhiJhS9HyC8"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDshUI_pmiFyrgdtEsGqBAf_a0RFlEaVEQ6cTpqofoXbrvUXqSQrJsJ0VRIN2Jo3nf8M1IM1rroSQ9CkWhCY_Y7qobalnJFYYQkx0rTmSWJXtMSC55C0BwWqw08uT6x3EiNHYfckT31VZC4sG6XZcqRSla5311Y7W1bbkwzM673s4MrZAPrk6H0eLnD-xDcqGfnuJhO9eK8yEc-ga_vn1H6O1EtEspJhe-bo3Yttlo64RtMGMDgFNaMEnBJT0yTjFW7HwdJpWSBjGN4YutblirjRJ4cE3qKp4NJnUYXB8_hgH5HWcSE-dWcpXD9dWpwFlcrw3n5SJmFI2JXSULfcW8DmnBcPVyzOyp7tyAyVNJC6Y0tDwqibGSV9DirGYtl6dGT6J3Ww_BeMHpCvndm09PK88dFIuwbHS5llntxtpbeDt1ULKpmoL-s4owopXq5PDB3FsGIL-TioNphQ3TYBoUFAxTkDOZX4yKum3XZjEqUJuhGuf5zug-9PbK5SduKcFKhY3gEPzMLSU4_0-uOHG1wmRvIxWkOnO1Ahcv42ataSwuPwclLBJCiY7nF8sXT8kqEsIIj9k-3FtcPlU6568j2jHsK1qUdFE-T1Axq4MP4zIegBEZsUzj1XLTLHbhAZexMLKKT0J8DpVPQ2IOrWM2HHy0z4SEzBthsKMLTTVf_Jp0Rv0z6Qz_S1IW2-PJQd25vc2ieQSdjvmt9T4QfOxchHdp6mqsbW_hIgyi63fe4sPnt_MqIPmslIRG5O9Pu6RYNklx3SMFTN_gPrjaEmy8R2jh0kSsQzNBfgM"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotHs_8Zr4ZZ66wxsbbvsTB3lPAvoNtSwT7GFBT03iGD64Y9j0l2PnB-TZB2G8GNzQUJtcH7wp6Bd8SKtcQi3qiBlrxY6o5DJMBm21-xUlkUqPzYaA-l0xF0UDHARMJQCp5cm0QD659nAgl7XyM4L5QniocyG3rIdecj1ma_IoMUZUtDLttXEsTw2jE3Vwxfnxfah6_LlWPB79vS_z8-u1c95JKqIVvKptuqqinYlgaBEjOE6E4pOJHITn6XJzKEUprZRGG3t9TfiUqY3WKgyuHOpdRZ4canWvDne8Q30qhMHJulNQxXJvPCU7BxcpKmS3BgqO0oc5VYi6YN35YMFK_HDNpKmrXYdSU8URoA6OOWqHP1QW0KCtEJdXc6DHo_aZBKmQi-TXi27efnmaeOpgugVlpspWKCtcXDaGhsYNKjNk0zO9ZUptWSs8KD_aBBID4VmkJYTTWwkAYcHAIjEYpVHwWmhZVtbKL0BSF7fJ-mu-Ebn1LF66cuZmCyDTWqUQqT9xMQcr_5KYz12iM8tZKQ-kT12jI9GXcqLIl4fxzcCYCY5yZcLpYXjxn14ExwWSIdv6BcH6qfPJfBVS93-U8yfgS-dxBh6jwje-X8QCCqYBlGq-XSqNQ-wPOYxHsOjwxycmUPTWlk2kVom7fBHoWyNi0ETrqnS_zqfCL0wn1T6cT_A9OUaiOs4KidjuKgn0EH4_xzbzK7moX0Lhh7GooqCW4AIvg2m1D-Pj53bzC4ilSMR4Q_337JZf1x7BuGvgKbhiJhS9HyC8"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotHs_8Zr4ZZ66wxsbbvsTB3lPAvoNtSwT7GFBT03iGD64Y9j0l2PnB-TZB2G8GNzQUJtcH7wp6Bd8SKtcQi3qiBlrxY6o5DJMBm21-xUlkUqPzYaA-l0xF0UDHARMJQCp5cm0QD659nAgl7XyM4L5QniocyG3rIdecj1ma_IoMUZUtDLttXEsTw2jE3Vwxfnxfah6_LlWPB79vS_z8-u1c95JKqIVvKptuqqinYlgaBEjOE6E4pOJHITn6XJzKEUprZRGG3t9TfiUqY3WKgyuHOpdRZ4canWvDne8Q30qhMHJulNQxXJvPCU7BxcpKmS3BgqO0oc5VYi6YN35YMFK_HDNpKmrXYdSU8URoA6OOWqHP1QW0KCtEJdXc6DHo_aZBKmQi-TXi27efnmaeOpgugVlpspWKCtcXDaGhsYNKjNk0zO9ZUptWSs8KD_aBBID4VmkJYTTWwkAYcHAIjEYpVHwWmhZVtbKL0BSF7fJ-mu-Ebn1LF66cuZmCyDTWqUQqT9xMQcr_5KYz12iM8tZKQ-kT12jI9GXcqLIl4fxzcCYCY5yZcLpYXjxn14ExwWSIdv6BcH6qfPJfBVS93-U8yfgS-dxBh6jwje-X8QCCqYBlGq-XSqNQ-wPOYxHsOjwxycmUPTWlk2kVom7fBHoWyNi0ETrqnS_zqfCL0wn1T6cT_A9OUaiOs4KidjuKgn0EH4_xzbzK7moX0Lhh7GooqCW4AIvg2m1D-Pj53bzC4ilSMR4Q_337JZf1x7BuGvgKbhiJhS9HyC8"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text title   320,58 "tinyreel" size=34 weight=600 fill=#e8eef7
+ text title   320,58 "tinyreel demo" size=34 weight=600 fill=#e8eef7

GPT-6.2 Sol
- # A board wakes up and says hello. Picture, motion, subtitles and voice: one file.
- text title   320,58 "tinyreel" size=34 weight=600 fill=#e8eef7
+ text title   320,58 "tinyreel demo" size=34 weight=600 fill=#e8eef7

Gemini 3.8 Flash
- text title   320,58 "tinyreel" size=34 weight=600 fill=#e8eef7
+ text title   320,58 "tinyreel demo" size=34 weight=600 fill=#e8eef7

Qwen 3.8 Flash
- text title   320,58 "tinyreel" size=34 weight=600 fill=#e8eef7
+ text title   320,58 "tinyreel demo" size=34 weight=600 fill=#e8eef7
```

</details>

### hello-led

> Make the LED turn orange (#ff8a3d) instead of green.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDshUI_pmiC6iA20WzaIACTbunJSoiIouCSMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozRU22HozVDiYexuw72G6CsE8BjS2bT3BB1fG_WAz7Hx0vssQ9tvoYmvDlPrgXWlfwXcWtWstSQZrWyhJj0JRaMIDtnfFFbUs5wq9D9EOBScySaI9RkwkAILTbKWRRtc9joQUwX2xhZA4WHfXxEJROhZoiyurra3zRW7uWtfZSa4V0n5uFj--L-2OT5eGx4PfdxV-fv12bnkpxeTC17UR2zoZbBmX2QCc0oxJCi7pkXGKoWCndphUShqEOPh7W1yxWhslcHBVbAqe9CY26F0Xbn2P9IYziZFzLblK4bpiLnASl2vDeb6IGUVlQlPITF8wb3xcMFy9HDN5KhvXY_SU04wpDS2PSmIo5AW0OCtZzeU86FH0fttCMJ5xukJ68_bT08rTBMUizCudr2VSuqFsLVo7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmL4bpfid05zt74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghAVCKNHh9GL54ilZBUIY4SHZ-QeL86dKp_x1QD34XUGznC7K5wkqJKVv_bBcD8CIDFhu4_XSaRIaf8D5WhhZhSchPoXypyExhdYh6fdtsM-EhEzLoLeD81UxNX5JOqH-mXSC_yEpCfVxdlA2bmeTYB5Bx2N6PW-x28YFtC6OUw2l7SxcgEFw3V1r8fHzu3l7pZNSEhqQ_n3xZZfNR7BpW_gaLo7E0lcj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-before.jpg" width="200" alt="hello-led: before"></a><br>[`hello.reel`](../evals/edit-bases/hello.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiC6iA20WzaIACTbunJcoiwoiCKMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozQobbIPpKxzMnY3YdzBthWgeIxrrfSD44Mph39sM92Fwoc0Q99vBDd7GKfUhuNK-QmgtauctSXprPZSkR6EoNOER212xopblXKELcbB9wYlMksEeB0wkAILT7EojHVz7OBJSRPfFFkLiYN2uGQpF6VjAFyurra3zRW523rV2kmuFtJubxY_vS7vj06Xh8RD2bYWfX7-dW15KMbnwdW3Etk56Ww7LbABOacYkBZf0yDhFX7BTO0wqJQ3i0Ic7W6xYrY0SOLhqaAqedGZo0Lk23oYO6Q1nEiPnWnKVwrXFXOAkLteG83wRM4rKxKaQmb5g3oRhwXD1cszkqWxch9FTTjOmNLQ8Kom-kBfQ4qxkNZfzoEfR-62HYDzj9ArpzdtPTytPExSLMK90vpZJ6frSW3g7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmK_rpfid0G1p74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghEVCKNHx9GL54im5ioQwwmNyHx4szp8qnfLXEXUf7gua5XRRPk9QMSmDD_1yPQAjMmK5jderutZGVElswgHna2HkKj4J8SmUPw2JKbSOSbf30T4TEjItg872LlTF1Pgl6YT6Z9IJ_oekJNbH2UHZuHubRPMIOh7T63mL3TYuwrthnGosbWvhIgyia3fe4uPnd_P2SielJDQi_fviyy6bj2DjPUINN4zEMlQj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiFyqQdtEsGqBAf_a0NLKJMqIgKrHTVQ_Ru3Tfo_QkhWTZToqiQLoTR_O-4ZuRZiAKMJoflOGwTCZsttWKkyilQR_TSEMlmc6ykQ4jRj8GAqAkL64s8tF3jwNRyJH8V6qUxp78djdWhnO0PoRqRZaoLRe52wbf0Sy3Bnnv6_F-IPz8gbs4-thNT-l-M5dJ8yHedw1-ffuO2NFEpKWU0Avftk5t2mygesQmuqEBIDkvhOaQmh-E5BgqcbqO0MZohzQO8QtVK9FaZxT2vhl3lcx6N-7Q-y59jD3yWyk0Js6NliaH76pjgZO4Xjspy0UsOBqXdpUu7AXzOo4LRpqXY2ZP9c73mDyVvBDGwuqD0RgqfQEtzmrRSn1s9CR6twlQQhaSXyG_ffPpaeW5g2oRlo0t1zqr_VAHQqCpg1pM1Qzsn1WUU602R4d790ACQH6rjYSwBtfCQlhwcAhMQSl0fjaq6rZdu8WoQu36apjnO6O72NGFK4_cUkOUBtdKQskTt9SQ8j-56si1BpO9a22gzYlrDaR6GTdrXUM4_xecicQYZzadXixfPGdXiTHBZMru4gPh_KnyOX-d0A7xruJFyRfl8wSTsjqGOCzjAQTTCcs0Xq3a1jrVZGkX9ziPRbCr9CQk51D5NKTm0Dpl_X1I9EzI2LwMehp8bKr54pekE-qfSSf4X5Ky1B6ODuqdv6MsuUfw6ZjfUAiR4ePOJwQ_Tl1NNXUEn-CQfLcNhA-f386rgOWzUjOekL8_7pJi2STFZY8UcF2Dh-hrYrgOAbGFHydiHZsJ8hs"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiC6iA20WzaIACTbunJcoiwoiCKMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozQobbIPpKxzMnY3YdzBthWgeIxrrfSD44Mph39sM92Fwoc0Q99vBDd7GKfUhuNK-QmgtauctSXprPZSkR6EoNOER212xopblXKELcbB9wYlMksEeB0wkAILT7EojHVz7OBJSRPfFFkLiYN2uGQpF6VjAFyurra3zRW523rV2kmuFtJubxY_vS7vj06Xh8RD2bYWfX7-dW15KMbnwdW3Etk56Ww7LbABOacYkBZf0yDhFX7BTO0wqJQ3i0Ic7W6xYrY0SOLhqaAqedGZo0Lk23oYO6Q1nEiPnWnKVwrXFXOAkLteG83wRM4rKxKaQmb5g3oRhwXD1cszkqWxch9FTTjOmNLQ8Kom-kBfQ4qxkNZfzoEfR-62HYDzj9ArpzdtPTytPExSLMK90vpZJ6frSW3g7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmK_rpfid0G1p74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghEVCKNHx9GL54im5ioQwwmNyHx4szp8qnfLXEXUf7gua5XRRPk9QMSmDD_1yPQAjMmK5jderutZGVElswgHna2HkKj4J8SmUPw2JKbSOSbf30T4TEjItg872LlTF1Pgl6YT6Z9IJ_oekJNbH2UHZuHubRPMIOh7T63mL3TYuwrthnGosbWvhIgyia3fe4uPnd_P2SielJDQi_fviyy6bj2DjPUINN4zEMlQj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiC6iA20WzaIACTbunJcoiwoiCKMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozQobbIPpKxzMnY3YdzBthWgeIxrrfSD44Mph39sM92Fwoc0Q99vBDd7GKfUhuNK-QmgtauctSXprPZSkR6EoNOER212xopblXKELcbB9wYlMksEeB0wkAILT7EojHVz7OBJSRPfFFkLiYN2uGQpF6VjAFyurra3zRW523rV2kmuFtJubxY_vS7vj06Xh8RD2bYWfX7-dW15KMbnwdW3Etk56Ww7LbABOacYkBZf0yDhFX7BTO0wqJQ3i0Ic7W6xYrY0SOLhqaAqedGZo0Lk23oYO6Q1nEiPnWnKVwrXFXOAkLteG83wRM4rKxKaQmb5g3oRhwXD1cszkqWxch9FTTjOmNLQ8Kom-kBfQ4qxkNZfzoEfR-62HYDzj9ArpzdtPTytPExSLMK90vpZJ6frSW3g7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmK_rpfid0G1p74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghEVCKNHx9GL54im5ioQwwmNyHx4szp8qnfLXEXUf7gua5XRRPk9QMSmDD_1yPQAjMmK5jderutZGVElswgHna2HkKj4J8SmUPw2JKbSOSbf30T4TEjItg872LlTF1Pgl6YT6Z9IJ_oekJNbH2UHZuHubRPMIOh7T63mL3TYuwrthnGosbWvhIgyia3fe4uPnd_P2SielJDQi_fviyy6bj2DjPUINN4zEMlQj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- color led     1.4s #3a3f46>#3cff9a
+ color led     1.4s #3a3f46>#ff8a3d

GPT-6.2 Sol
- # A board wakes up and says hello. Picture, motion, subtitles and voice: one file.
- color led     1.4s #3a3f46>#3cff9a
+ color led     1.4s #3a3f46>#ff8a3d

Gemini 3.8 Flash
- color led     1.4s #3a3f46>#3cff9a
+ color led     1.4s #3a3f46>#ff8a3d

Qwen 3.8 Flash
- color led     1.4s #3a3f46>#3cff9a
+ color led     1.4s #3a3f46>#ff8a3d
```

</details>

### greeting-french

> Add French: "Bonjour" for the big word, and translate the note and both voice lines too.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBI8H39-v2Zw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw8xgA-nhUbOAqKF1ULc5ysBBV8SlBs5E5gW2QpaTxGDzAcmyRjmGhmrTKgswsb6EiHPxDxdCigE1MZaOUsXebasgGLwW5SzvCq0voKd0bGRGUNrTUsIdxjOo7mYFwKMkyNxwDjfP-tfjJQvmTUOAb9AtpwIV-P3zPjv5JS9NQ7yfjgTUEzB63qtcs0i3kdozJAuW2WQXKO1PgEyB5T5GnZoNk2UhTg9GNeIdQExyOQ9hkaVKgGNMrlW_dzIcz6OqrKrDBJ_qgx-fv-ztOmidDHR17XKy3qgR9wCqWYcO_44fgNt7HgX9kJuDxNSBzRw2wZVNegSxqhS574EcS54QSA4TwEVoSxVtWXUK-lbEXxJnA9_QpEJ8MFsjJNTVxOqP5sS5ylf_AVqO0vTCb44kVoMxmuZsrhvsbeb8myYXxOrlcZRUL-V8RUxRvU9pAStbxmpPQi-oqmIC_jYIJC6OymkFtWWYO-7cLbIk9d1XMDbvXt-nNwROuN6c8YZ2HrXvTx0ex_4q9Iu4J1BQluenFIbTNVE0KPn0SxPhmyLIduNs3uIDcLOB01QNcqdY3xW1j0_HioFdHw6VMcfW4sBND4_mJcH8_vuD10AbRA-HZ9CxADHr05jcECmanjCfgE"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-before.jpg" width="200" alt="greeting-french: before"></a><br>[`greeting.reel`](../evals/edit-bases/greeting.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZM7j9NAFIV7_4qz3jaM_EjiLJILEAUFj2KREOXEcx0PmcyYuWN2s39mGyQQHQ00VGT5X8iPhEVAZWk095xzzzc-x0tL4IoszVC7zsNIu-nkhvgh1p02Clc6NHjwoD9H8DMogvOovYg8kcFynlznywSFWDDWm_I8obTIlmgdB_JlPghyGfxM0az2UVRpXxnCxrg1Ic-SWbpIUCSotTHleTrPs0UFDt5tqTzPq0KpC1xpFZoyi8gY3TJhR_40miezIoG25ag4yFjXb_UvjVQsIqMtgd4hW0wKF-P3pPHfySl7qy3yfjhLUEzB63olcxUFug5o9JAuW2aIn5IxLgbrGyrzFa5Ib5pQFslxYVoR1QWCL-Pn5Bu5ljEUlfFTOczVvowfO_vWdT4exa0LY2_ZRYbYHfHhxzeExhP9Jji5pvPJalXLfF0PVoG2YNmMY4fvh49Q2ozG1LdzeTNJKk8al62XVUN2jNMNlodPk6d3mkdP4jiKuJInugkLkYiCkQiRgiRTuZbVNuK-wJ5hIhYsxPB0iiyB83qjbTmRnaT6uykLkYr5X0JtZ3i6IeZHpZa8dqpMo7BvqWeRimyYX3FUS0Vjg_1RJpYcRVxfI2W0ro1Y7pGIJU_YzvCqIbDcHTvmluSWsb__o4j4PrwzPNrbuy9TuUxW275abTW2znY_b7u98-Ie4jM80cRk1sfSufW6agLUCGKsXvzxEs7wTGJ3-Lw7gWilN4T3LviJP4l42GY-bPPSmj1CQ7hyXjGqRtpT8DfS2LsvN5UEH77eVIfvW0Meiu5u9c9b_Tvti85DacLrw1cfyOPwwSryFqyrZop3SZ1hGGLsXDja2CDi6Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dVK7ktMwFO39FWe9bdD4kcRZZlzAUFDwKJYZhlKxrmMRRTK6MrvZn9mGgqGjgYaKLP_F-JGwvCrLmnse9xx5IoPlPLnOlwkKsWCsN-V5QmmRLdE6DuTLHEbaDZfBzxTNah-d46UlcEWWZqhd54eBTm6IH2LdaaNwpUODBw_6ewQ_Ox4VzeD88a_2Iooq7StD2Bi3JuRZMksXCYoEtTamPE_nebaowMG7LZXneVUodYErrUJTZhEZo1sm7MifoHkyKxJoW46MA411vd9_caRiERltCfQO2WJiuBi_J47_IifvrbbIe3CWoJiM1_VK5ioKdB3Q6MFdtswQPyVjXAzWN1TmK1yR3jShLJLjwrQiqgsEX8bPyTdyLWMoKuOncsDVvowfO_vWdT4eya0LY27ZRYbYHYvB969_VDOJpvNJaVXLfF0PSoG2YNmMKHX44gOUNqMw9elc3kyU7zV5XLZeVg3Z0U43SB4-jgPvOhk8jarEcRRxJU_1JixEIgpGIkQKkkzlWlbbiPsE-xITsWAhhndYZAmc1xtty6naiaqfTVmIVMz_Imo7w9OEmB-ZWvLaqTKNwr6lvoxUZAN-xVEtFY0R9leZWHIUcX2NlNG6NmK5RyKWPPV2hlcNgeXuGDK3JLeM_f2gRXy_vTM82tu7z1O8TFbbPlttNbbOdj9uu73z4l7HZ3iiicmsj6lz63XVBKixiTF78dtTwBmeSewOn3anKlrpDeG9-1WGiId15sM6L63ZIzSEK-cVo2qkPTl_I429-3xTSfDhy011-LY15KHo7lb_uNW_7L7oPJQmvO4fDHkcPlhF3oJ11Uz-LqkzDEOMnQtHGRtEHP0E"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dVK7jhMxFO3nK87OtsGaR5LJIk0BoqDgUSwSonTGdzImjj34etjN_sw2SCA6GmioyPJfaB4J78qy5fO459xzPLcErsjSDKHxRDDSbjq5Ib6PdaeNwpUODe7d698RPJw_XhSJyBMZLOfJdb5MUIgFY70pzxNKi2yJ1nEgX-YDJ5fBzxTNah9FlfaVIWyMWxPyLJmliwRFglobU56n8zxbVODg3ZbK87wqlLrAlVahKbOIjNEtE3bkT9A8mRUJtC1HxoHGun6yf3GkYhEZbQn0BtliYrgYzxPHf5GT91Zb5D04S1BMxut6JXMVBboOaPTgLltmiB-TMS4G6xsq8xWuSG-aUBbJcWBaEdUFgi_jp-QbuZYxFJXxYzngal_GD5197Tofj-TWhTG37CJD7I4V4tuXP0ucVNP5JLWqZb6uB6lAW7BsRtjh6-E9lDajMPXpXN5MlMqTxmXrZdWQHe10g-Thw6TpneZRkziOIq7kqd2EhUhEwUiESEGSqVzLahtxH2DfYSIWLMSwOkWWwHm90bacmp2o-r8pC5GK-V9EbWd4-iHmR6aWvHaqTKOwb6nvIhXZgF9xVEtFY4L9UyaWHEVcXyNltK6NWO6RiCVPtZ3hRUNguTtmzC3JLWPvOn-KWcS_lneGB3t792kKl8lq20errcbW2e77bbd3XvxS8RkeaWIy62Po3HpdNQFqLGKMXvy2CTjDE4nd4ePu1EQrvSG8dcFPC0AiHsaZD-M8t2aP0BCunFeMqpH25PyVNPbu000lwYfPN9Xh69aQh6K7W_39Vv-0-6zzUJrw8vDZB_I4vLOKvAXrqpn8XVJnGIYYOxeOMjaIOPoB"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +5 −5 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dVK7jhMxFO3nK87OtsGaR5LJIk0BoqDgUSwSonTGdzImjj34etjN_sw2SCA6GmioyPJfaB4J78qy5fO459xzPLcErsjSDKHxRDDSbjq5Ib6PdaeNwpUODe7d698RPJw_XhSJyBMZLOfJdb5MUIgFY70pzxNKi2yJ1nEgX-YDJ5fBzxTNah9FlfaVIWyMWxPyLJmliwRFglobU56n8zxbVODg3ZbK87wqlLrAlVahKbOIjNEtE3bkT9A8mRUJtC1HxoHGun6yf3GkYhEZbQn0BtliYrgYzxPHf5GT91Zb5D04S1BMxut6JXMVBboOaPTgLltmiB-TMS4G6xsq8xWuSG-aUBbJcWBaEdUFgi_jp-QbuZYxFJXxYzngal_GD5197Tofj-TWhTG37CJD7I4V4tuXP0ucVNP5JLWqZb6uB6lAW7BsRtjh6-E9lDajMPXpXN5MlMqTxmXrZdWQHe10g-Thw6TpneZRkziOIq7kqd2EhUhEwUiESEGSqVzLahtxH2DfYSIWLMSwOkWWwHm90bacmp2o-r8pC5GK-V9EbWd4-iHmR6aWvHaqTKOwb6nvIhXZgF9xVEtFY4L9UyaWHEVcXyNltK6NWO6RiCVPtZ3hRUNguTtmzC3JLWPvOn-KWcS_lneGB3t792kKl8lq20errcbW2e77bbd3XvxS8RkeaWIy62Po3HpdNQFqLGKMXvy2CTjDE4nd4ePu1EQrvSG8dcFPC0AiHsaZD-M8t2aP0BCunFeMqpH25PyVNPbu000lwYfPN9Xh69aQh6K7W_39Vv-0-6zzUJrw8vDZB_I4vLOKvAXrqpn8XVJnGIYYOxeOMjaIOPoB"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +5 −5 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # One scene, three languages: build with --lang tr or --lang de.
- reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de
- text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo"
- text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen"
- say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache."
- say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich."
+ # One scene, four languages: build with --lang tr, de or fr.
+ reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de,fr
+ text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo" fr="Bonjour"
+ text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen" fr="une scène · trois langues"
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour! La même scène parle votre langue."
+ say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich." fr="Seuls les mots changent."

GPT-6.2 Sol
- # One scene, three languages: build with --lang tr or --lang de.
- reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de
- text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo"
- text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen"
- say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache."
- say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich."
+ reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de,fr
+ # One scene, four languages: build with --lang tr, --lang de, or --lang fr.
+ text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo" fr="Bonjour"
+ text note 320,292 "one scene · four languages" size=14 fill=#8fa3bf tr="tek sahne · dört dil" de="eine Szene · vier Sprachen" fr="une scène · quatre langues"
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle votre langue."
+ say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich." fr="Seuls les mots changent."

Gemini 3.8 Flash
- reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de
- text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo"
- text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen"
- say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache."
- say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich."
+ reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de,fr
+ text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo" fr="Bonjour"
+ text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen" fr="une scène · trois langues"
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle votre langue."
+ say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich." fr="Seuls les mots changent."

Qwen 3.8 Flash
- reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de
- text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo"
- text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen"
- say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache."
- say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich."
+ reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de,fr
+ text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo" fr="Bonjour"
+ text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen" fr="une scène · trois langues"
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle votre langue."
+ say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich." fr="Seuls les mots changent."
```

</details>

### greeting-spin

> Make the globe's lines spin half as fast.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBI8H39-v2Zw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw8xgA-nhUbOAqKF1ULc5ysBBV8SlBs5E5gW2QpaTxGDzAcmyRjmGhmrTKgswsb6EiHPxDxdCigE1MZaOUsXebasgGLwW5SzvCq0voKd0bGRGUNrTUsIdxjOo7mYFwKMkyNxwDjfP-tfjJQvmTUOAb9AtpwIV-P3zPjv5JS9NQ7yfjgTUEzB63qtcs0i3kdozJAuW2WQXKO1PgEyB5T5GnZoNk2UhTg9GNeIdQExyOQ9hkaVKgGNMrlW_dzIcz6OqrKrDBJ_qgx-fv-ztOmidDHR17XKy3qgR9wCqWYcO_44fgNt7HgX9kJuDxNSBzRw2wZVNegSxqhS574EcS54QSA4TwEVoSxVtWXUK-lbEXxJnA9_QpEJ8MFsjJNTVxOqP5sS5ylf_AVqO0vTCb44kVoMxmuZsrhvsbeb8myYXxOrlcZRUL-V8RUxRvU9pAStbxmpPQi-oqmIC_jYIJC6OymkFtWWYO-7cLbIk9d1XMDbvXt-nNwROuN6c8YZ2HrXvTx0ex_4q9Iu4J1BQluenFIbTNVE0KPn0SxPhmyLIduNs3uIDcLOB01QNcqdY3xW1j0_HioFdHw6VMcfW4sBND4_mJcH8_vuD10AbRA-HZ9CxADHr05jcECmanjCfgE"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-before.jpg" width="200" alt="greeting-spin: before"></a><br>[`greeting.reel`](../evals/edit-bases/greeting.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- spin mer 0.5s..7.5s 720 origin=320,150
+ spin mer 0.5s..7.5s 360 origin=320,150

GPT-6.2 Sol
- spin mer 0.5s..7.5s 720 origin=320,150
+ spin mer 0.5s..7.5s 360 origin=320,150

Gemini 3.8 Flash
- spin mer 0.5s..7.5s 720 origin=320,150
+ spin mer 0.5s..7.5s 360 origin=320,150

Qwen 3.8 Flash
- spin mer 0.5s..7.5s 720 origin=320,150
+ spin mer 0.5s..7.5s 360 origin=320,150
```

</details>

### data-q5

> Add a fifth quarter, Q5, at 2.9k, growing in like the others.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=bVJBbtswELzrFQP7kgAKQVISrQTQqb0WhdF-gLZWlmDGtLmUZff1BeVUAYJeBHBmNDO72DW-22jB0Yf7G3Y2MA7BTzliT9gRR1xGGyIFuOHQR8Z4fnAnG4KNPuAwXIkf0Pi-oyDw9Mu-nx2htdGK5ywQOZhS3gojUTN2h2YtW6XUBmfPkUJjsizSLSIO0RGMzCuN1c_QUmCcKSwVnvjT-HkFHv5QoyUmStUaIyW6wblmTYbaroA97XsfGo42xGzf2xBxQS3zjURZy5su5WNgJXSuRJkrscm1KOHsjhw3W5Vvdb4t8m2Jq3UjcaOEPiZp-myOSXzMzjb2sCH4CasfalNBmQrfoI2EKqscRS2hVJ2jNBVe6xU4Bn-kZl3su-7VYhra2DcareW-Mbl5zHDyJ8qyzrb0sRXJQkhhOGuDnXB5sbeBIYWe4Zoz3ltHuLwopKcQSpSJF2phdBp0ZuovTAElDAuhhf7ClNBCzsy_f-ZKl5erQkpIbhtewBRRz3L1CRbQc64W1SeYjJOySMq9dz7MacXco2R8bGehrv_hZq_H5ss5oUyLyNjeIUXFywkdAk2gK4X7ckmxHxh3skGsZn3yxup3T-j8GGK_CFs_7hy18313Q-CYw0bEyePsh1Oc5Yi9H9me2mTW3R5m-354J1y9a6Qw2V8"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-before.jpg" width="200" alt="data-q5: before"></a><br>[`data-story.reel`](../evals/edit-bases/data-story.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bZPditswEIXv_RSH5GYL2kGSf-IUfNXelhLaF1DicWzijRKNnJ8-fbGyZMvSG4HmOzo6M5aX-O6ig0Qf7l-xdUGwD_6qEHvGliXiPLkQOWAc9n0UTKcHO7oQXPQB--HC8ihNb1sOhJdf7u00MloXHX3JAvOIqtC3vNKoBdt9s9StMWaFk5fIoamyLPItIg5xZFRalRaLn6HlIDhxeEZ4kQ_jLwvI8Icbq3HlOVpTaY1uGMdmyRW3XQ533PU-NBJdiNmudyHijFqrlUZR65st9KNhQ1YZKpShlbJUKEtrjG7LozQbozZWbXK1KdSmxMWNE0tjyB7mE_OyOsxn5mV9yE4u9nAh-CsWP8yqhKlKfIOtNExRKuS1hjG1QlGVWNcLSAz-wM0y33Xd2uE6tLFvLFonfVOp6tHP0R85yzrX8vuEtBBpqiRrg7vi_Opug0CTTeVaMtm5kXF-NZi3RIaKmZN5Ejs3nUj9ieQwVAmRJfuJFLCkE_l8poSlQohy0u8khT2_XgxMIoZW8izOl9fJyHwUc9iUyFL5UZyvrJPxP8oSeVLms3LnRx9SuDzFLgTvw3yiy39Y8np8qCKZFfPcMnF3aCrl-fr2ga_gC4f78xHGfhDc2QVaJP3sjcXvntH5KcT-KWz9tB25Tb9GNwSJCi4iXj1OfjjGJEfs_STu2M5m3e1htuuHN8bFj42mKvsL"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLitswFN37Kw7JZgY0F0l-xCl41W5LCe0PKPF1bOKJEl3l1a8vVoqnDN0IfF734RuYR1SFvueVRi3Y7pulbo0xK5y8RA5NlS3xzUUHiT48vmDrgmAf_E0h9owtS8T54kLkgHHY91FwOT25owvBRR-wH64sT-jyvuVAePnp3k8jo3XR0WuWRb5HxCGOjEqr0mLxI7QcBCcOc_yLfJheF5DhNzdW48ZT2abSGt0wjs2SK267HO64631oJLoQs13vQsQZtVYrjaLWd1vo5zCGrDJUKEMrZalQltYY3ZZHaTZGbaza5GpTqE2JqxsvLI0he5gc07M6TJ7pWR-yk4s9XAj-hsV3syphqhJfYSsNU5QKea1hTK1QVCXW9QISgz9ws8x3Xbd2uA1t7BuL1knfVKp6znP0R86yzrX8d0NaiDRVkrXB3XB-c_dBoMkmuJZMdm5knN8Mpk8iQ8XEk5kZOw2dmPoTk8NQJUSW7CemgCWdmM-eEpYKIcpnT2r2_HY1MIkxtJIZnIrXKch8gDls6shS-QFOJesU_I-yRJ6U-aTc-dGH1Fye2i4Ef5c5U9f_cCnr-aOKFFZMe8vEPaCplPn69oFv4CuHx3yEsR8ED3aBFkk_ZWPxq2d0_hJiPwtbf9mO3Kaz74YgUcFFxJvHyQ_HmOSIvb-IO7ZTWHd_hu364Z1x9WOjqcr-AA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVPLjtswELv7K4jksgtoB5L8iFPAp_ZaFEH7A0o8jo14o0SjvPr1hZXCWyx6ESCSQ3FG0hLfXHSQ6MPjC7YuCPbB3xRiz9iyRJwvLkQOGId9HwWX05M7uhBc9AH74cryhC7vWw6El5_u_TQyWhcdvWaBeURV6HteadSC7b5Z6tYYs8LJS-TQVFkW-R4RhzgyKq1Ki8WP0HIQnDjMEV7kw_h1ARl-c2M1bjxFayqt0Q3j2Cy54rbL4Y673odGogsx2_UuRJxRa7XSKGp9t4V-NmzIKkOFMrRSlgplaY3RbXmUZmPUxqpNrjaF2pS4uvHC0hiyh6liWlaHqWZa1ofs5GIPF4K_YfHdrEqYqsRX2ErDFKVCXmsYUysUVYl1vYDE4A_cLPNd160dbkMb-8aiddI3laqe_Rz9kbOscy3_nZAWIk2VZG1wN5zf3H0QaLIJriWTnRsZ5zeDaUtkqJh4MjNjp6YTU39ichiqhMiS_cQUsKQT87mmhKVCiPK5JoU9v10NTGIMrWQGp8PrZGQ-wBw2JbJUfoDTkXUy_kdZIk_KfFLu_OhDCpen2IXg7zBn6vofLnk9L6pIZsU0t0zcA5pKmV_fPvANfOXwmB9h7AfBg12gRdJP3lj86hmdv4TYz8LWX7Yjt-lrdEOQqOAi4s3j5IdjTHLE3l_EHdvJrLs_zXb98M64-rHRVGV_AA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVPLjtswELv7K4jksgtoB5L8iFPAp_ZaFEH7A0o8jo14o0SjvPr1hZXCWyx6ESCSQ3FG0hLfXHSQ6MPjC7YuCPbB3xRiz9iyRJwvLkQOGId9HwWX05M7uhBc9AH74cryhC7vWw6El5_u_TQyWhcdvWaBeURV6HteadSC7b5Z6tYYs8LJS-TQVFkW-R4RhzgyKq1Ki8WP0HIQnDjMEV7kw_h1ARl-c2M1bjxFayqt0Q3j2Cy54rbL4Y673odGogsx2_UuRJxRa7XSKGp9t4V-NmzIKkOFMrRSlgplaY3RbXmUZmPUxqpNrjaF2pS4uvHC0hiyh6liWlaHqWZa1ofs5GIPF4K_YfHdrEqYqsRX2ErDFKVCXmsYUysUVYl1vYDE4A_cLPNd160dbkMb-8aiddI3laqe_Rz9kbOscy3_nZAWIk2VZG1wN5zf3H0QaLIJriWTnRsZ5zeDaUtkqJh4MjNjp6YTU39ichiqhMiS_cQUsKQT87mmhKVCiPK5JoU9v10NTGIMrWQGp8PrZGQ-wBw2JbJUfoDTkXUy_kdZIk_KfFLu_OhDCpen2IXg7zBn6vofLnk9L6pIZsU0t0zcA5pKmV_fPvANfOXwmB9h7AfBg12gRdJP3lj86hmdv4TYz8LWX7Yjt-lrdEOQqOAi4s3j5IdjTHLE3l_EHdvJrLs_zXb98M64-rHRVGV_AA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +3 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ scale q-5 2.4s..3.0s 0..1
+ fade q-v5 3.2s..3.5s

GPT-6.2 Sol
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s

Gemini 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s

Qwen 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
```

</details>

### data-orange

> Highlight the fourth bar and its value in orange (#ff8a3d) instead of green.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=bVJBbtswELzrFQP7kgAKQVISrQTQqb0WhdF-gLZWlmDGtLmUZff1BeVUAYJeBHBmNDO72DW-22jB0Yf7G3Y2MA7BTzliT9gRR1xGGyIFuOHQR8Z4fnAnG4KNPuAwXIkf0Pi-oyDw9Mu-nx2htdGK5ywQOZhS3gojUTN2h2YtW6XUBmfPkUJjsizSLSIO0RGMzCuN1c_QUmCcKSwVnvjT-HkFHv5QoyUmStUaIyW6wblmTYbaroA97XsfGo42xGzf2xBxQS3zjURZy5su5WNgJXSuRJkrscm1KOHsjhw3W5Vvdb4t8m2Jq3UjcaOEPiZp-myOSXzMzjb2sCH4CasfalNBmQrfoI2EKqscRS2hVJ2jNBVe6xU4Bn-kZl3su-7VYhra2DcareW-Mbl5zHDyJ8qyzrb0sRXJQkhhOGuDnXB5sbeBIYWe4Zoz3ltHuLwopKcQSpSJF2phdBp0ZuovTAElDAuhhf7ClNBCzsy_f-ZKl5erQkpIbhtewBRRz3L1CRbQc64W1SeYjJOySMq9dz7MacXco2R8bGehrv_hZq_H5ss5oUyLyNjeIUXFywkdAk2gK4X7ckmxHxh3skGsZn3yxup3T-j8GGK_CFs_7hy18313Q-CYw0bEyePsh1Oc5Yi9H9me2mTW3R5m-354J1y9a6Qw2V8"><img src="https://muskec06.github.io/tinyreel/media/edits/data-orange-before.jpg" width="200" alt="data-orange: before"></a><br>[`data-story.reel`](../evals/edit-bases/data-story.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLBjpswFLzzFaPksisRyzbgsJU4tdeqitofcMIjoHjjxM-EpF9fmbSstOoFyTPDzLynt8Y3Gy04-vD4gr0NjGPwU47YE_bEEdfRhkgBbjj2kTFentzZhmCjDzgON-InNL7vKQi8_LTvF0dobbTiNQtEDqaU98JI1Iz9sVnLVim1xcVzpNCYLIt0j4hDdAQj80pj9SO0FBgXCkuFF_4wfl2Bh9_UaImJUrXGSIlucK5Zk6G2K2DPh96HhqMNMTv0NkRcUct8K1HW8q5L-RxYCZ0rUeZKbHMtSji7J8fNTuU7ne-KfFfiZt1I3CihT0maPttTEp-yi409bAh-wuq72lZQpsJXaCOhyipHUUsoVecoTYW3egWOwZ-oWReHrnuzmIY29o1Ga7lvTG6eM5z9mbKssy393YpkIaQwnLXBTrhu7H1gSKFnuOaMD9YRrhuF9BRCiTLxQi2MToPOTP2JKaCEYSG00J-YElrImfn3z1zpurkppITktuUFTBH1LFcfYAE952pRfYDJOCmLpDx458OcVsw9Ssa662pbtAt1-w83ez03X84JZVpExvYBKSpeTugYaALdKDyWS4r9wHiQDWI165M3Vr96QufHEPtF2Ppx76id77sbAsccNiJOHhc_nOMsR-z9yPbcJrPu_jQ79MM74eZdI4XJ_gA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-orange-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLRitswEHz3VwzJyx04QpJtxVfwU_taSmh_QInXsYkuSrRynPTri5zWB0dfBJqZndldNhA5mFLeCyNRM_bHZi1bpdQWF8-RQmOyNb7ZaMHRh8cX7G1gHIOfcsSesCeOuI42RApww7GPjPHy5M42BBt9wHG4ET-h8X1PQeDlp32_OEJroxWvWRbpHhGH6AhG5pXG6kdoKTAuFBb7F_4oel2Bh9_UaImJUmxjpEQ3ONesyVDbFbDnQ-9Dw9GGmB16GyKuqGW-lShredelfA6jhM6VKHMltrkWJZzdk-Nmp_KdzndFvitxs24kbpTQpyRNz_aUxKfsYmMPG4KfsPquthWUqfAV2kiosspR1BJK1TlKU-GtXoFj8Cdq1sWh694spqGNfaPRWu4bk5vnDGd_pizrbEt_tyJZCCkMZ22wE64bex8YUugZrjnjg3WE60YhfYVQoky8UAuj06AzU39iCihhWAgt9CemhBZyZv7VzC1dNzeFlJDctryAKaKe5eoDLKDnXC2qDzAZJ2WRlAfvfJjTirmPkrHuutoW7ULd_sPNXs_Nl3NCmRaRsX1AioqXEzoGmkA3Co_lkmI_MB5kg1jN-uSN1a-e0PkxxH4Rtn7cO2rn2-2GwDGHjYiTx8UP5zjLEXs_sj23yay7P80O_fBOuHnXSGGyPw"><img src="https://muskec06.github.io/tinyreel/media/edits/data-orange-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLBjpswFLzzFaPksisRyzbgsJU4tdeqitofcMIjoHjjxM-EpF9fmbSstOoFyTPDzLynt8Y3Gy04-vD4gr0NjGPwU47YE_bEEdfRhkgBbjj2kTFentzZhmCjDzgON-InNL7vKQi8_LTvF0dobbTiNQtEDqaU98JI1Iz9sVnLVim1xcVzpNCYLIt0j4hDdAQj80pj9SO0FBgXCkuFF_4wfl2Bh9_UaImJUrXGSIlucK5Zk6G2K2DPh96HhqMNMTv0NkRcUct8K1HW8q5L-RxYCZ0rUeZKbHMtSji7J8fNTuU7ne-KfFfiZt1I3CihT0maPttTEp-yi409bAh-wuq72lZQpsJXaCOhyipHUUsoVecoTYW3egWOwZ-oWReHrnuzmIY29o1Ga7lvTG6eM5z9mbKssy393YpkIaQwnLXBTrhu7H1gSKFnuOaMD9YRrhuF9BRCiTLxQi2MToPOTP2JKaCEYSG00J-YElrImfn3z1zpurkppITktuUFTBH1LFcfYAE952pRfYDJOCmLpDx458OcVsw9Ssa662pbtAt1-w83ez03X84JZVpExvYBKSpeTugYaALdKDyWS4r9wHiQDWI165M3Vr96QufHEPtF2Ppx76id77sbAsccNiJOHhc_nOMsR-z9yPbcJrPu_jQ79MM74eZdI4XJ_gA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-orange-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLBjpswFLzzFaPksisRyzbgsJU4tdeqitofcMIjoHjjxM-EpF9fmbSstOoFyTPDzLynt8Y3Gy04-vD4gr0NjGPwU47YE_bEEdfRhkgBbjj2kTFentzZhmCjDzgON-InNL7vKQi8_LTvF0dobbTiNQtEDqaU98JI1Iz9sVnLVim1xcVzpNCYLIt0j4hDdAQj80pj9SO0FBgXCkuFF_4wfl2Bh9_UaImJUrXGSIlucK5Zk6G2K2DPh96HhqMNMTv0NkRcUct8K1HW8q5L-RxYCZ0rUeZKbHMtSji7J8fNTuU7ne-KfFfiZt1I3CihT0maPttTEp-yi409bAh-wuq72lZQpsJXaCOhyipHUUsoVecoTYW3egWOwZ-oWReHrnuzmIY29o1Ga7lvTG6eM5z9mbKssy393YpkIaQwnLXBTrhu7H1gSKFnuOaMD9YRrhuF9BRCiTLxQi2MToPOTP2JKaCEYSG00J-YElrImfn3z1zpurkppITktuUFTBH1LFcfYAE952pRfYDJOCmLpDx458OcVsw9Ssa662pbtAt1-w83ez03X84JZVpExvYBKSpeTugYaALdKDyWS4r9wHiQDWI165M3Vr96QufHEPtF2Ppx76id77sbAsccNiJOHhc_nOMsR-z9yPbcJrPu_jQ79MM74eZdI4XJ_gA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-orange-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d

GPT-6.2 Sol
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d

Gemini 3.8 Flash
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d

Qwen 3.8 Flash
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d
```

</details>

### flow-latency

> The request now takes about 80 ms; update the label.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjBMqceixp176Ao4ZAgprU49J0j59ZZtkd6MeemQ039_M4D18N87SV9Dg8deKFCB4fcWZYPDuDTQso7MIwUEYEXod9EkTgrY9nLS5lDBZkBzmySKxwiPOoCS_14rDkeB07vYcq4NQsDgK6DvJZFEEvAcIU5gRasFLKWH3w-LDQQlo-6iItt8BTX-wExxuOJ3H0CnOYZjmudvjEXE4FB5NgFlbBMnLVkGj-L0SHHxXya2zkqKqdTEZZ7c4Fedl1ShYCX1WkBIoeHfBbn8UWg8DTLaLtBmmlwWEyKBM8T8oiyEFjCgzu7XPqEY8UebQCtSvWhPIDUXor_-wODS6PbyLmcmbGeE8uxs0MiPrR_raDEOrwS0dZ0J8lupPz_7nal-1NvyL1nIJUDUZqjalYegrpTKzuyRmoQSYEc1lo-WvtLepD2MnWJOPYj7NaWJCHWGnT24NEJf5RtshPHd6HHR9Gopi0D1up8SJMc4ayrV0EpyJVFRUkNHRdtxdqZeltBhKvUxlfwLOZOo6EnDGKkBN2MXrBgr6fEYfJ5dZU2x2JMYq1lLx5q6PWkuM1awlCK6rW17yTDNZt4aMTeupU6OkDyWZ5GXEVozxd1KZ3DfRV3Ddl3-zxsYmOVIbPieNC0haitWvuYre69vHjoefOH6VVFWcWUHDPUWD2-gcjXB1c8dZk-oprJknc0mfkQpoNQaJCtK_01Rh9w2CXoDQ9vTxjRm9W89jelPyj7E9MPne2S4xyOh89_Pzu0M39FSmBygBjEe0sC69DkhsV_wF"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-before.jpg" width="200" alt="flow-latency: before"></a><br>[`request-flow.reel`](../evals/edit-bases/request-flow.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsPc4Tvxln6Cho8_lqRAgSvrzgTDN69gYZldBYhOAgjQq-D7jQhaNtDp80lh8mC5DBPFollHnEGJfm9VBxqgu7cHjkWJ6FgcRTQt5LJLAt4DxCmMCOUgudSwuGHxYeDHND2myLa_gA0_cFWcLjhdB5DqziHYZrn9og14nDKPJoAs7YIkueNgkrxeyE4-LaQe2chRVHqbDLO7nEKzvOiUrAS-qQgJVDw7oLtsRZaDwNMtt1oE0wvCwiRQInif1AWQwy4oczs1j6hKvFEmVMjUL9qTSB3FKG__sPiUOnm9C5mJm9mhPPsblDJhCwf6UszDI0Gt7ScCfFZqu-e_c-nfdXa8S9ayyVAUSWo2pWGoS-USszuEpmFEmBGNJedlr_S3qY-jK1gVVqKuZvjxISq4aA7twaoObzRvgfPJ60HXXZDlg26x32TODHGWUWpFjeCMxGLijIyenO9PV2ulyW3GHK9THnfAWcydtUEnLECUBO223IDBX0-o98Gl1hjalYTYwVrKHtz10etIcZK1hAE15YNz3mimaxbQ8LG1yljo6QPJRnl5YYtGOPvpDK6rzZfwbVf_s26NVbRkdrxKek2_6ilWPmaK-u9vn3sePjZpq-iqtpmltFwj9HgNjpHI1zd3HJWxXoMa-bJXOLnRgW0GoNEGenfcapw-AZBL0Boe_p4Ykbv1vMYT0r6L_b7ktadHSKD3Jwffn4-O3RDT3m8PxFgPKKFdel1QGKH7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNkpwgEL77FF2zV0MhIqMHDnmCXPICiO1ojSuGxp1Jnj4FOLubSQ45WXT199c0esQFlOT3WnFoCfqLfuFYnYWCzVFAryWTRRHwHiDMYUGoBS-lhNO3FcHjjx0plIDrAMHFzwlo_oVacLjhfJmCVpzDOC-LfsEWcTwXHm2AxawIkpedgkbxeyU4eF3Jo7OSoqpNMVu3wja5FaHivKwaBTuhzwpSAgXvrqhfWmHMOMK86kibYWbbQIgMyhT_g1oxpIARZRe3DxnViHeUPXcCzbPWDPJAEfq3f1gcG9OdP8Ts7O2CcFncDRqZkfUjfW3HsTPgNs2ZEH9KDf17_2CC6Q39HezAP2lt1wBVk6HqUBrHoVIqM7trYhZKgJ3QXg9a_kx7m4cwacGavBRLv6SJCdXCyfRuD9ByeKVjD96vtB1N3Y9FMZoBj03ixBhnDeVa2gjORCoqKsia6DpeXWm2rVwxlGaby6EHzmTqagk4YxWgIdS9iZ6DuVzQx8Fl1pSatcRYxToqXt3bo9YRYzXrCILTdcdLnmnm1e0hY9Pt1KlR0qeSTPIyYivG-AepTO6b6Cs4_eXfrLGxSY7Ugc9J4_yTlmL1c65i8Ob2uePhJ05fJVUVZ1bQeE_R4DY5RxO8uUVz1qR6CmuX2V7TMVIB7dYiUUHmZ5oqnL5CMBsQrgOBeTxwCJN3-2WCMOHxLoJLh7zu7JQYZHR--j7hx26alW7oqQQT_xARYD3iCvs2mIDETsVv"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsPc4Tvxln6Cho8_lqRAgSvrzgTDN69gYZldBYhOAgjQq-D7jQhaNtDp80lh8mC5DBPFollHnEGJfm9VBxqgu7cHjkWJ6FgcRTQt5LJLAt4DxCmMCOUgudSwuGHxYeDHND2myLa_gA0_cFWcLjhdB5DqziHYZrn9og14nDKPJoAs7YIkueNgkrxeyE4-LaQe2chRVHqbDLO7nEKzvOiUrAS-qQgJVDw7oLtsRZaDwNMtt1oE0wvCwiRQInif1AWQwy4oczs1j6hKvFEmVMjUL9qTSB3FKG__sPiUOnm9C5mJm9mhPPsblDJhCwf6UszDI0Gt7ScCfFZqu-e_c-nfdXa8S9ayyVAUSWo2pWGoS-USszuEpmFEmBGNJedlr_S3qY-jK1gVVqKuZvjxISq4aA7twaoObzRvgfPJ60HXXZDlg26x32TODHGWUWpFjeCMxGLijIyenO9PV2ulyW3GHK9THnfAWcydtUEnLECUBO223IDBX0-o98Gl1hjalYTYwVrKHtz10etIcZK1hAE15YNz3mimaxbQ8LG1yljo6QPJRnl5YYtGOPvpDK6rzZfwbVf_s26NVbRkdrxKek2_6ilWPmaK-u9vn3sePjZpq-iqtpmltFwj9HgNjpHI1zd3HJWxXoMa-bJXOLnRgW0GoNEGenfcapw-AZBL0Boe_p4Ykbv1vMYT0r6L_b7ktadHSKD3Jwffn4-O3RDT3m8PxFgPKKFdel1QGKH7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsPc4Tvxln6Cho8_lqRAgSvrzgTDN69gYZldBYhOAgjQq-D7jQhaNtDp80lh8mC5DBPFollHnEGJfm9VBxqgu7cHjkWJ6FgcRTQt5LJLAt4DxCmMCOUgudSwuGHxYeDHND2myLa_gA0_cFWcLjhdB5DqziHYZrn9og14nDKPJoAs7YIkueNgkrxeyE4-LaQe2chRVHqbDLO7nEKzvOiUrAS-qQgJVDw7oLtsRZaDwNMtt1oE0wvCwiRQInif1AWQwy4oczs1j6hKvFEmVMjUL9qTSB3FKG__sPiUOnm9C5mJm9mhPPsblDJhCwf6UszDI0Gt7ScCfFZqu-e_c-nfdXa8S9ayyVAUSWo2pWGoS-USszuEpmFEmBGNJedlr_S3qY-jK1gVVqKuZvjxISq4aA7twaoObzRvgfPJ60HXXZDlg26x32TODHGWUWpFjeCMxGLijIyenO9PV2ulyW3GHK9THnfAWcydtUEnLECUBO223IDBX0-o98Gl1hjalYTYwVrKHtz10etIcZK1hAE15YNz3mimaxbQ8LG1yljo6QPJRnl5YYtGOPvpDK6rzZfwbVf_s26NVbRkdrxKek2_6ilWPmaK-u9vn3sePjZpq-iqtpmltFwj9HgNjpHI1zd3HJWxXoMa-bJXOLnRgW0GoNEGenfcapw-AZBL0Boe_p4Ykbv1vMYT0r6L_b7ktadHSKD3Jwffn4-O3RDT3m8PxFgPKKFdel1QGKH7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text lbl 320,268 "about 120 ms" size=14 fill=#8fa3bf
+ text lbl 320,268 "about 80 ms" size=14 fill=#8fa3bf

GPT-6.2 Sol
- # Icons: a request travels from a phone to the database and back, in 40 lines.
- text lbl 320,268 "about 120 ms" size=14 fill=#8fa3bf
+ text lbl 320,268 "about 80 ms" size=14 fill=#8fa3bf

Gemini 3.8 Flash
- text lbl 320,268 "about 120 ms" size=14 fill=#8fa3bf
+ text lbl 320,268 "about 80 ms" size=14 fill=#8fa3bf

Qwen 3.8 Flash
- text lbl 320,268 "about 120 ms" size=14 fill=#8fa3bf
+ text lbl 320,268 "about 80 ms" size=14 fill=#8fa3bf
```

</details>

### flow-voice

> Add a third voice line at the end: "All in under a tenth of a second."

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjBMqceixp176Ao4ZAgprU49J0j59ZZtkd6MeemQ039_M4D18N87SV9Dg8deKFCB4fcWZYPDuDTQso7MIwUEYEXod9EkTgrY9nLS5lDBZkBzmySKxwiPOoCS_14rDkeB07vYcq4NQsDgK6DvJZFEEvAcIU5gRasFLKWH3w-LDQQlo-6iItt8BTX-wExxuOJ3H0CnOYZjmudvjEXE4FB5NgFlbBMnLVkGj-L0SHHxXya2zkqKqdTEZZ7c4Fedl1ShYCX1WkBIoeHfBbn8UWg8DTLaLtBmmlwWEyKBM8T8oiyEFjCgzu7XPqEY8UebQCtSvWhPIDUXor_-wODS6PbyLmcmbGeE8uxs0MiPrR_raDEOrwS0dZ0J8lupPz_7nal-1NvyL1nIJUDUZqjalYegrpTKzuyRmoQSYEc1lo-WvtLepD2MnWJOPYj7NaWJCHWGnT24NEJf5RtshPHd6HHR9Gopi0D1up8SJMc4ayrV0EpyJVFRUkNHRdtxdqZeltBhKvUxlfwLOZOo6EnDGKkBN2MXrBgr6fEYfJ5dZU2x2JMYq1lLx5q6PWkuM1awlCK6rW17yTDNZt4aMTeupU6OkDyWZ5GXEVozxd1KZ3DfRV3Ddl3-zxsYmOVIbPieNC0haitWvuYre69vHjoefOH6VVFWcWUHDPUWD2-gcjXB1c8dZk-oprJknc0mfkQpoNQaJCtK_01Rh9w2CXoDQ9vTxjRm9W89jelPyj7E9MPne2S4xyOh89_Pzu0M39FSmBygBjEe0sC69DkhsV_wF"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-before.jpg" width="200" alt="flow-voice: before"></a><br>[`request-flow.reel`](../evals/edit-bases/request-flow.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTLrpswEN3zFaNkWWoZY5xQicVddtVNf8AxQ0DxtanHJGm_vrIh9xF10SXWnNfMMHv4bryjb6Ah4K8FKUIM-oqWYAj-FTTMo3cI0UMcEXod9UkTgnY9nLS5lDA5kBzs5JBYERAtKMnvteJwJDiduz3H6iAUzJ4ihk4yWRQR7xHiFC1CLXgpJex-OHw4KAFdnxTR9Tug6Q92gsMNp_MYO8U5DJO13R6PiMOhCGgiWO0QJC9bBY3i90pwCF0lt8pKiqrWxWS82-JUnJdVo2AhDKuClEAx-At2-6PQehhgcl2iXWF6nkGIFbRS_A_KYcwBE8pYv_QrqhFvKHNoBepnrQnkhiIM139YHBrdHt7FzBSMRThbf4NGrsj6kb42w9Bq8HPHmRCfpfrTW_3baJ-1NvyT1nyJUDUrVG1Kw9BXSq3M_pKZhRJgRjSXjZY_096mPo6dYM26FPZkc8eEOsJOn_wSIQ3zlbZFeJvpcdD1aSiKQfe4rRInxjhraH3LK8GZyI-KCjI62U6zK_U8lw5jqeep7E_AmcxVRwLOWAWoCbu03UBRn88YUudW1hybHYmxirVUvPrr460lxmrWEkTf1S0v-UozOb_EFZvHU-dCSR-eZJaXCVsxxt9JZXbfJF_Rd1__zZoKm-xIbfg1aRpA1lKsfs5V9EHfPlY8_KT2q6yqUs8KGu45GtxG72mEq7cdZ01-z2GNncwlfyYqoMUYJCpI_85dhd0LRD0Doevp440Zg1_OY74p64-xHZh139kuM8jkfPfz892hGwYq8wHKABMQHSxzryPSBvzCM_LF2nSeFtdjAA0RXRzBD6CB0HjXs13xFw"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −0 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNcpswEL7zFDvOsVQjhJDNgUOeoJe-gBCLYUwkohWx26fvSMJJ6ubQE8POfn-7Cx5xASX5rVYcTgT9uXviWB2FgtVRQN9JJosi4C1AmMOCUAteSgmHHxbB4-uGFEpAO0Bw8XEAmn9jJzhccT5PoVOcwzgvS_eEJ8TxWHg0ARZtESQvWwWN4rdKcPBdJffOSoqq1sVsnIV1chah4rysGgUboc8KUgIF7y7YPZ2E1uMIs-0ibYbpdQUhMihT_A_KYkgBI8osbhsyqhHvKHNsBepHrRnkjiL0b19YHBvdHj_EzOzNgnBe3BUamZH1PX1txrHV4NaOMyH-lhr69_5BB91r-jfYjn_QWi8BqiZD1a40jkOlVGZ2l8QslAAzobnstPyR9joPYeoEa_JRLP2SJibUCQ66d1uAuMwX2g_hfaenUdf9WBSjHnA_JU6McdZQrqWT4EykoqKCjI624-5Kva6lxVDqdS6HHjiTqetEwBmrADVh1-toOujzGX2cXGZNsdmJGKtYS8WLe7vXWmKsZi1BcF3d8pJnmtm6LWRsWk-dGiV9KskkLyO2Yox_kMrkvom-guu-f80aG5vkSO34nDQuIGkpVj_mKgavr5877n7i-FVSVXFmBY23FA2uk3M0wZtbOs6aVE9hzTKbS3qNVECbMUhUkP6VpgqHZwh6BUI7EOj7Fw5h8m47TxAm3D-M4NJLvnd2SAwyOj_8nPDjOLWlK3oqQcdfRAQYj2hhWwcdkHbgN56Qz8sCs4XNDuhBQ0AbJnAjaCA0zg7sUPwB"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTLrpswEN3zFaNkWWoZY5xQicVddtVNf8AxQ0DxtanHJGm_vrIh9xF10SXWnNfMMHv4bryjb6Ah4K8FKUIM-oqWYAj-FTTMo3cI0UMcEXod9UkTgnY9nLS5lDA5kBzs5JBYERAtKMnvteJwJDiduz3H6iAUzJ4ihk4yWRQR7xHiFC1CLXgpJex-OHw4KAFdnxTR9Tug6Q92gsMNp_MYO8U5DJO13R6PiMOhCGgiWO0QJC9bBY3i90pwCF0lt8pKiqrWxWS82-JUnJdVo2AhDKuClEAx-At2-6PQehhgcl2iXWF6nkGIFbRS_A_KYcwBE8pYv_QrqhFvKHNoBepnrQnkhiIM139YHBrdHt7FzBSMRThbf4NGrsj6kb42w9Bq8HPHmRCfpfrTW_3baJ-1NvyT1nyJUDUrVG1Kw9BXSq3M_pKZhRJgRjSXjZY_096mPo6dYM26FPZkc8eEOsJOn_wSIQ3zlbZFeJvpcdD1aSiKQfe4rRInxjhraH3LK8GZyI-KCjI62U6zK_U8lw5jqeep7E_AmcxVRwLOWAWoCbu03UBRn88YUudW1hybHYmxirVUvPrr460lxmrWEkTf1S0v-UozOb_EFZvHU-dCSR-eZJaXCVsxxt9JZXbfJF_Rd1__zZoKm-xIbfg1aRpA1lKsfs5V9EHfPlY8_KT2q6yqUs8KGu45GtxG72mEq7cdZ01-z2GNncwlfyYqoMUYJCpI_85dhd0LRD0Doevp440Zg1_OY74p64-xHZh139kuM8jkfPfz892hGwYq8wHKABMQHSxzryPSBvzCM_LF2nSeFtdjAA0RXRzBD6CB0HjXs13xFw"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −0 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTLrpswEN3zFaNkWWoZY5xQicVddtVNf8AxQ0DxtanHJGm_vrIh9xF10SXWnNfMMHv4bryjb6Ah4K8FKUIM-oqWYAj-FTTMo3cI0UMcEXod9UkTgnY9nLS5lDA5kBzs5JBYERAtKMnvteJwJDiduz3H6iAUzJ4ihk4yWRQR7xHiFC1CLXgpJex-OHw4KAFdnxTR9Tug6Q92gsMNp_MYO8U5DJO13R6PiMOhCGgiWO0QJC9bBY3i90pwCF0lt8pKiqrWxWS82-JUnJdVo2AhDKuClEAx-At2-6PQehhgcl2iXWF6nkGIFbRS_A_KYcwBE8pYv_QrqhFvKHNoBepnrQnkhiIM139YHBrdHt7FzBSMRThbf4NGrsj6kb42w9Bq8HPHmRCfpfrTW_3baJ-1NvyT1nyJUDUrVG1Kw9BXSq3M_pKZhRJgRjSXjZY_096mPo6dYM26FPZkc8eEOsJOn_wSIQ3zlbZFeJvpcdD1aSiKQfe4rRInxjhraH3LK8GZyI-KCjI62U6zK_U8lw5jqeep7E_AmcxVRwLOWAWoCbu03UBRn88YUudW1hybHYmxirVUvPrr460lxmrWEkTf1S0v-UozOb_EFZvHU-dCSR-eZJaXCVsxxt9JZXbfJF_Rd1__zZoKm-xIbfg1aRpA1lKsfs5V9EHfPlY8_KT2q6yqUs8KGu45GtxG72mEq7cdZ01-z2GNncwlfyYqoMUYJCpI_85dhd0LRD0Doevp440Zg1_OY74p64-xHZh139kuM8jkfPfz892hGwYq8wHKABMQHSxzryPSBvzCM_LF2nSeFtdjAA0RXRzBD6CB0HjXs13xFw"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −0 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
+ say +0.3s "All in under a tenth of a second."

GPT-6.2 Sol
- # Icons: a request travels from a phone to the database and back, in 40 lines.
+ say +0.3s "All in under a tenth of a second."

Gemini 3.8 Flash
+ say +0.3s "All in under a tenth of a second."

Qwen 3.8 Flash
+ say +0.3s "All in under a tenth of a second."
```

</details>

### ohm-slow

> Make the three electrons travel twice as slowly (their moves take twice as long).

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SkIcxhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-before.jpg" width="200" alt="ohm-slow: before"></a><br>[`ohms-law.reel`](../evals/edit-bases/ohms-law.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +3 −3 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- move  e1    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e2    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e3    3.6s..5.2s from=0,-60 to=0,40 ease=linear
+ move  e1    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e2    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e3    3.6s..6.8s from=0,-60 to=0,40 ease=linear

GPT-6.2 Sol
- move  e1    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e2    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e3    3.6s..5.2s from=0,-60 to=0,40 ease=linear
+ move  e1    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e2    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e3    3.6s..6.8s from=0,-60 to=0,40 ease=linear

Gemini 3.8 Flash
- move  e1    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e2    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e3    3.6s..5.2s from=0,-60 to=0,40 ease=linear
+ move  e1    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e2    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e3    3.6s..6.8s from=0,-60 to=0,40 ease=linear

Qwen 3.8 Flash
- move  e1    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e2    3.6s..5.2s from=0,0 to=60,0 ease=linear
- move  e3    3.6s..5.2s from=0,-60 to=0,40 ease=linear
+ move  e1    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e2    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e3    3.6s..6.8s from=0,-60 to=0,40 ease=linear
```

</details>

### ohm-no-r

> Remove the "R" label above the resistor.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SkIcxhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-before.jpg" width="200" alt="ohm-no-r: before"></a><br>[`ohms-law.reel`](../evals/edit-bases/ohms-law.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiDf4-bIaPS_kfoJGP7v-NAcMTp895uDJjAX6k3O0BPigXfAIFqOx5wJhIozWPZyMhtHL4FnmiAxUxS-l4jh6dPftDe-ElByr9YFcq1idZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTE4nfxx5RH_kIfljBMfttirItNzK7z9uxV88HMeDro_vexjDYwgkAHHkRdxU7cLqvm_G8blCApV4t6IEqtjj-KZiM3LejKwlT0Z-esfIr2lGn4EtcfLYIL9Di0_452_8tvNL_nZ-4_bLslEPhD2z3DPGmfJZ_E6wR5Gz0jMmmfR77R4npiJ8BffkvAT3XLDmZYN92ExucHXdLk02weWX6ug7UG6dS9Y8w_LbcPkKfrCPr5rUTHqMzj60vOAItlVxJe2pNfNC2l058n9wym9zbtXG4kX1krWejKddXb2d_Oixkpvt0PIofy-Q_1VQfrcg-ZKSVXnGquh4AlNu6m0-Kjrue23oFVx5cKYYE0l4p_vPWeb1E3h8lX9Ap0Mg94T15CfyDB_iJGcfrNv_eJZvhGgL8t8ner55w6TDdul6zH67dx-tCfqeMMyP80ADuqcNTo300lPsNV42dVjtmv0L"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +0 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva4znDOeeMZKXU4DU9VZxi79Bfdxe0LxmjWI3z0nacNNkFPpxWLdQi7TsIDMoOB-UxWnF0UN5JPRUYDtbKxcN5Yb2DN5i0ORbws8Rk7M1BC2ixjI5kmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMqotZZGbl4DFIrYGyYkVQqPiJU9iu3i6fWF9WdbK-6oMDyoYW5Y4hf7t5Ltuz592950owQWkqu9WiB0raFmXLkV-dW2XPW023QSzDbGwnlzFZtL0Z78B2tNi3KCk9sfqBxbS5NB8rHcJ82C7NR5cUl_HkYOm4ZL__Gcm_ZjhNO9HsX59hbNHGFsNS2xr5aw1GxSxkSUvIEij3tAhO-cZohqGdpnsGA-ryVUYF1EFj_4wRralorWE0Tf_TK-YelmlxROqI7VvkV-jwCT_-xz9bfUWfL32KnyybxCixBZ06QijhLguPDbb8UlI5QhhhbuNuGSQ8wGdwi9tjcAsTaR8LbAkhLML1-boUhwRXD9hRhEXl6gyGZQBVAkl7D7OX4eoJfGNun4g0hDlM1tx0tKDwpuPhlMLJTqtFCnuuYX9RU71cc8ljFS3qx1XrQTu5uWviOPYOq7TKjB0N9jcC-xOh-i0hzSXFrXaE1GENCUxhauLSeFiDG4SWT-DagRJOSJmM92L4lmVO3IGGv_L36IX30t5hPbhZOoL3Yb3KeWO3L47ksSCMBfm_s7x_O_tZ-PhidlAuvptvjfbiWmJUt2qUI_q7CCchsQwyaE2n6A6rWbOf"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiDf4-bIaPS_kfoJGP7v-NAcMTp895uDJjAX6k3O0BPigXfAIFqOx5wJhIozWPZyMhtHL4FnmiAxUxS-l4jh6dPftDe-ElByr9YFcq1idZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTE4nfxx5RH_kIfljBMfttirItNzK7z9uxV88HMeDro_vexjDYwgkAHHkRdxU7cLqvm_G8blCApV4t6IEqtjj-KZiM3LejKwlT0Z-esfIr2lGn4EtcfLYIL9Di0_452_8tvNL_nZ-4_bLslEPhD2z3DPGmfJZ_E6wR5Gz0jMmmfR77R4npiJ8BffkvAT3XLDmZYN92ExucHXdLk02weWX6ug7UG6dS9Y8w_LbcPkKfrCPr5rUTHqMzj60vOAItlVxJe2pNfNC2l058n9wym9zbtXG4kX1krWejKddXb2d_Oixkpvt0PIofy-Q_1VQfrcg-ZKSVXnGquh4AlNu6m0-Kjrue23oFVx5cKYYE0l4p_vPWeb1E3h8lX9Ap0Mg94T15CfyDB_iJGcfrNv_eJZvhGgL8t8ner55w6TDdul6zH67dx-tCfqeMMyP80ADuqcNTo300lPsNV42dVjtmv0L"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +0 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiDf4-bIaPS_kfoJGP7v-NAcMTp895uDJjAX6k3O0BPigXfAIFqOx5wJhIozWPZyMhtHL4FnmiAxUxS-l4jh6dPftDe-ElByr9YFcq1idZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTE4nfxx5RH_kIfljBMfttirItNzK7z9uxV88HMeDro_vexjDYwgkAHHkRdxU7cLqvm_G8blCApV4t6IEqtjj-KZiM3LejKwlT0Z-esfIr2lGn4EtcfLYIL9Di0_452_8tvNL_nZ-4_bLslEPhD2z3DPGmfJZ_E6wR5Gz0jMmmfR77R4npiJ8BffkvAT3XLDmZYN92ExucHXdLk02weWX6ug7UG6dS9Y8w_LbcPkKfrCPr5rUTHqMzj60vOAItlVxJe2pNfNC2l058n9wym9zbtXG4kX1krWejKddXb2d_Oixkpvt0PIofy-Q_1VQfrcg-ZKSVXnGquh4AlNu6m0-Kjrue23oFVx5cKYYE0l4p_vPWeb1E3h8lX9Ap0Mg94T15CfyDB_iJGcfrNv_eJZvhGgL8t8ner55w6TDdul6zH67dx-tCfqeMMyP80ADuqcNTo300lPsNV42dVjtmv0L"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +0 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59
- fade  rlab  2.6s..3s

GPT-6.2 Sol
- text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59
+ text rlab  320,84 "" size=22 weight=600 fill=#ff7a59

Gemini 3.8 Flash
- text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59
- fade  rlab  2.6s..3s

Qwen 3.8 Flash
- text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59
- fade  rlab  2.6s..3s
```

</details>

### tap-rename

> Rename the app to "Plant check" and the button to "Check now".

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXbARQgmdNiDxPsvoCmqLEwMimQdMbZV-0b9mULSpQnkx3sxCeZ6q6q7q4W7_DVu_6iI3pzdh-hENVcQcGP8zyZ9BSdCpHhfhr1E4K72B7K9rDKexVHZzFaPV1607PCGzOhlfxatxw7JgOOj92dMYMYWswuROM7yQjhcux65Z-KwhsdMZ-cNQA1vCIOkfI5h--IMIzT1N0JIRqh1-CgvTEW1OyrWkKQvNKO4Dshc_Cw_IporhFqngGgJl61hPJPY4PzoUQY_zKdqPFsxsdT7Hacv8Gkle8FQO2-2rUQXF5lC9_tNx4xyOGw8mihEg_t9tWhQfnFjZPx8M6dN66NoDm2ctdAWX1yvgtR-bhBHDcIIQglCSbxz9_374p9jXVTTqtyUfN3pNNNupAHlF8v5xmff102vchuW5T-Yu1oH_9PtTqY5i3Vx2gXqHZfUbOqrmWa7C5n0rHV22SP0U55srQTKP-4WOiT0U8bM23M7Y05O0OPXk8mO3xFaHe4mW1lgZs7zupmix5G-2g8JPGqTi2Vr2ewRFOzFrJsTCpEVuLAIQRdZfKz-MllSyFL8LTKEA3Kz9MEQQirVfHw-1aQeMPfWs0CgCBeCeIoBcPDbCziySTvb6nNf3vxowStZgLQJJQ9R0kMD9akL8GvA9QZgKhFWTP8ZkNUNkLZ8Gz8-zjFoHqD7VPAA2OctaE4u28_n-4DBu_OHa9qnrNyG1IGY2LLyiMTjAJjxOiWxxFd90FwXn1oaxgVTDdad4kvaKkda5YM-TTbZdXARQBnjBfh5J5v74jVoQhavZgrnSSUfQqnRcVrOGLNEnAIEAlPu8n52ybk7CYgu_LTXdrcXmSQbLQUVSfute5Xp_JWNcmX-tK00rsUsd8qzP265f0gKG95s7SyWQSta_xpW8oiqO9pAjKgvE97CPPN-O_ZxxhXT86TspGVRRiua3nQ6VpZ_9eMB4SL1iaEFa5OfSmzF6vl2lmcvXgKY4Cz-T5gZfEv"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-before.jpg" width="200" alt="tap-rename: before"></a><br>[`app-tap.reel`](../evals/edit-bases/app-tap.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1dQdHr3rLzqiN2f3BxSimiso-HGeJ5OeolMhMtxPo35GcBfbQ9keVnmv4ugsRqunS296VnhjJrSSX-uWY8dkwPGpuzNmEEOL2YVofCcZIVyOXa_8c1F4oyPmk7MGoIZXxCFSPufwHRGGcZq6OyFEI_QaHLQ3xoKafVVLCJJX2hF8J2QOHpZfEc01Qs0zANTEq5ZQPk7KRuiT0c8lwvjDdKLGixmfTrHbcf4Om1a-FwC1-2rXQnB5lS18t9-4xCCHw8qlhUpctNtXhwbln26cjId37rxxbQTNsZW7Bsrqk_NdiMrHDeK4QQhBKEkwiX_-vv9Q7Fusm3JalYuafyCdbtKFPKB8vJxnfPl92fQqu21R-ou1o336P9XqYJr3VB-jXaDafUXNqrqWabq7nEnHVm_TPUY75enSTqC8T4OFdS8bM23M7Y05u0OPXk8mu3xFaHe4GW5lgZs7zupmix5G-2Q8JPGqTi2Vb2ewRFOzFrJsTSpEVuLAIQRdZfK0-MVlSyFL8LTKEA3KL9MEQQjGBucDHv7aChLveFyrWQAQxCtBHKVgeJiNRTyZ5P8ttflvL36WoNVMAJqEsucoieHBmnQb_D5AnQGIWpQ1w1cbYlo4ZcOL8R_jFIPqDbbrgAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc7qEWVmE4bqWB50-Lev_mvGAcNHahLDC1akvZfZitXx6FmcvnsIY4Gz-JrCy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVBkpw4ELzzigzmihWqQtD0AUd4fXL4MP6CWi2miWEEIdGe9r5q37Av2xAIxmNP7OxyQ6rKzKrKAm_tgFrJW1lLHIQKOD20d9Z21NWYxjBb3yrBCNdTe9b-Mcu8NTOmy-gswJUsWIJivpTwLTO6fhjaOyKqyKzBwXhrHbhqilKBWN34wPAtqRTcLU8229sMPU0AULIsakb-bdBuhrlY85gj9H_alko82_7hMrcHKd9gM9qfCeC6KQ41SKqbquHbZuOiTnXHlcuQjlx8aIpjhfyPsR-shx_Hp41rI6hOtTpU0M5cRt-GWft5gzhtEESMnEko_P3X53fFvsbalfOqnEr5jnTepZM6Iv92fZrw6b_L5hfZdY3cX53r3cO_qdZHW72l-jS7BapuCq5W1aWK0z2kTD7VZpvuaXZDmi4fCPnnOFi48Xlj5o253pmTO0zvzWDh-2ka7IpQH7AbbmXBOLVSlNUW3fXuwXoolkUZW6pez2CJ5motZB51mGMhqqCjBBHfVPQ0_eKypZAleFhlUIX80zCAGMG6MPqA-69bQfSGx42eCACxLIglchK4n6zDfLHR_1tq9XsvfpZg9MQAqojSSOQscO8sZv0_AMoEwFwjLwW-uDDHhdMuPFv_Pk7W6bPF9jmQQQgp6pA9jd9_PW0COj8-tbIoZcpKbYgZQtCWlUZGgoMQLHjPk5jH9gNJWXyoS1gdbNu78Tq_oMV2rFkqpNNkl1WDpAAphMzCZXze71iUIQtGv5grnkSUJobzouI1HItqCTgGUMQz4zD6fRNSdhWQXPnxLm7umRJIMlqMKiP3WverU7VXzeqlvjiteBcjmq3C1K897ydBacurpZXVImhd44_bUmZB_4gTUGHbRfvd-h_Jx-hXT07xIyzyLHS3tTyYoTeP63spZEC4GmNDWOHK2Jc8ebGAdufV2Yun0AeMLv0TRJ79Aw"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +2 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1dQdHr3rLzqiN2f3BxSimiso-HGeJ5OeolMhMtxPo35GcBfbQ9keVnmv4ugsRqunS296VnhjJrSSX-uWY8dkwPGpuzNmEEOL2YVofCcZIVyOXa_8c1F4oyPmk7MGoIZXxCFSPufwHRGGcZq6OyFEI_QaHLQ3xoKafVVLCJJX2hF8J2QOHpZfEc01Qs0zANTEq5ZQPk7KRuiT0c8lwvjDdKLGixmfTrHbcf4Om1a-FwC1-2rXQnB5lS18t9-4xCCHw8qlhUpctNtXhwbln26cjId37rxxbQTNsZW7Bsrqk_NdiMrHDeK4QQhBKEkwiX_-vv9Q7Fusm3JalYuafyCdbtKFPKB8vJxnfPl92fQqu21R-ou1o336P9XqYJr3VB-jXaDafUXNqrqWabq7nEnHVm_TPUY75enSTqC8T4OFdS8bM23M7Y05u0OPXk8mu3xFaHe4GW5lgZs7zupmix5G-2Q8JPGqTi2Vb2ewRFOzFrJsTSpEVuLAIQRdZfK0-MVlSyFL8LTKEA3KL9MEQQjGBucDHv7aChLveFyrWQAQxCtBHKVgeJiNRTyZ5P8ttflvL36WoNVMAJqEsucoieHBmnQb_D5AnQGIWpQ1w1cbYlo4ZcOL8R_jFIPqDbbrgAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc7qEWVmE4bqWB50-Lev_mvGAcNHahLDC1akvZfZitXx6FmcvnsIY4Gz-JrCy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1dQdHr3rLzqiN2f3BxSimiso-HGeJ5OeolMhMtxPo35GcBfbQ9keVnmv4ugsRqunS296VnhjJrSSX-uWY8dkwPGpuzNmEEOL2YVofCcZIVyOXa_8c1F4oyPmk7MGoIZXxCFSPufwHRGGcZq6OyFEI_QaHLQ3xoKafVVLCJJX2hF8J2QOHpZfEc01Qs0zANTEq5ZQPk7KRuiT0c8lwvjDdKLGixmfTrHbcf4Om1a-FwC1-2rXQnB5lS18t9-4xCCHw8qlhUpctNtXhwbln26cjId37rxxbQTNsZW7Bsrqk_NdiMrHDeK4QQhBKEkwiX_-vv9Q7Fusm3JalYuafyCdbtKFPKB8vJxnfPl92fQqu21R-ou1o336P9XqYJr3VB-jXaDafUXNqrqWabq7nEnHVm_TPUY75enSTqC8T4OFdS8bM23M7Y05u0OPXk8mu3xFaHe4GW5lgZs7zupmix5G-2Q8JPGqTi2Vb2ewRFOzFrJsTSpEVuLAIQRdZfK0-MVlSyFL8LTKEA3KL9MEQQjGBucDHv7aChLveFyrWQAQxCtBHKVgeJiNRTyZ5P8ttflvL36WoNVMAJqEsucoieHBmnQb_D5AnQGIWpQ1w1cbYlo4ZcOL8R_jFIPqDbbrgAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc7qEWVmE4bqWB50-Lev_mvGAcNHahLDC1akvZfZitXx6FmcvnsIY4Gz-JrCy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text app    320,62 "Sensors" size=13 weight=700 fill=#11151c
- text btnl   320,271 "Run check" size=12 weight=600 fill=#ffffff
+ text app    320,62 "Plant check" size=13 weight=700 fill=#11151c
+ text btnl   320,271 "Check now" size=12 weight=600 fill=#ffffff

GPT-6.2 Sol
- # Product demo: a tap, a ripple, a toast. Click sound and narration included.
- text app    320,62 "Sensors" size=13 weight=700 fill=#11151c
- text btnl   320,271 "Run check" size=12 weight=600 fill=#ffffff
+ text app    320,62 "Plant check" size=13 weight=700 fill=#11151c
+ text btnl   320,271 "Check now" size=12 weight=600 fill=#ffffff

Gemini 3.8 Flash
- text app    320,62 "Sensors" size=13 weight=700 fill=#11151c
- text btnl   320,271 "Run check" size=12 weight=600 fill=#ffffff
+ text app    320,62 "Plant check" size=13 weight=700 fill=#11151c
+ text btnl   320,271 "Check now" size=12 weight=600 fill=#ffffff

Qwen 3.8 Flash
- text app    320,62 "Sensors" size=13 weight=700 fill=#11151c
- text btnl   320,271 "Run check" size=12 weight=600 fill=#ffffff
+ text app    320,62 "Plant check" size=13 weight=700 fill=#11151c
+ text btnl   320,271 "Check now" size=12 weight=600 fill=#ffffff
```

</details>

### tap-dark

> Make the page background dark (#0e1726) and keep the three captions readable on it.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXbARQgmdNiDxPsvoCmqLEwMimQdMbZV-0b9mULSpQnkx3sxCeZ6q6q7q4W7_DVu_6iI3pzdh-hENVcQcGP8zyZ9BSdCpHhfhr1E4K72B7K9rDKexVHZzFaPV1607PCGzOhlfxatxw7JgOOj92dMYMYWswuROM7yQjhcux65Z-KwhsdMZ-cNQA1vCIOkfI5h--IMIzT1N0JIRqh1-CgvTEW1OyrWkKQvNKO4Dshc_Cw_IporhFqngGgJl61hPJPY4PzoUQY_zKdqPFsxsdT7Hacv8Gkle8FQO2-2rUQXF5lC9_tNx4xyOGw8mihEg_t9tWhQfnFjZPx8M6dN66NoDm2ctdAWX1yvgtR-bhBHDcIIQglCSbxz9_374p9jXVTTqtyUfN3pNNNupAHlF8v5xmff102vchuW5T-Yu1oH_9PtTqY5i3Vx2gXqHZfUbOqrmWa7C5n0rHV22SP0U55srQTKP-4WOiT0U8bM23M7Y05O0OPXk8mO3xFaHe4mW1lgZs7zupmix5G-2g8JPGqTi2Vr2ewRFOzFrJsTCpEVuLAIQRdZfKz-MllSyFL8LTKEA3Kz9MEQQirVfHw-1aQeMPfWs0CgCBeCeIoBcPDbCziySTvb6nNf3vxowStZgLQJJQ9R0kMD9akL8GvA9QZgKhFWTP8ZkNUNkLZ8Gz8-zjFoHqD7VPAA2OctaE4u28_n-4DBu_OHa9qnrNyG1IGY2LLyiMTjAJjxOiWxxFd90FwXn1oaxgVTDdad4kvaKkda5YM-TTbZdXARQBnjBfh5J5v74jVoQhavZgrnSSUfQqnRcVrOGLNEnAIEAlPu8n52ybk7CYgu_LTXdrcXmSQbLQUVSfute5Xp_JWNcmX-tK00rsUsd8qzP265f0gKG95s7SyWQSta_xpW8oiqO9pAjKgvE97CPPN-O_ZxxhXT86TspGVRRiua3nQ6VpZ_9eMB4SL1iaEFa5OfSmzF6vl2lmcvXgKY4Cz-T5gZfEv"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-before.jpg" width="200" alt="tap-dark: before"></a><br>[`app-tap.reel`](../evals/edit-bases/app-tap.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjtw2ELzrFQXtVSbIFiXNBJABZ09BDmskL-BwqB3BWlIgOd5xXpU35GUBJUrrdRZZz0lDdVdVd1eLd_js3fmqI87myf0ChajmCgp-nOfJpKfoVIgM99OovyC4qz1D2TOs8l7F0VmMVk_XszmzwhszoZX8VrccHZMBp8f-jhvRUYvZhWh8LxkVhTc6Yr44awBqeEUcIqVxDt8TYRinqb8TQjRCr8FBe2MsqDlUtYQgeaOO4Hshc_Cw_IpobhFqngGgJl61hPJPY4PzoUQY_zK9qPFsxsdL7DvO32DSyp8FQO2h6loILm-yhe8PG48Y5HBcebRQiYe6Q3VsUP7qxsl4eOeeNq6NoDm1smugrL4434eofNwgThuEEISSBJP45-_7d8W-xtqV06pc1Pwd6bRLF_KI8vP1acann5dNL7LbFqW_Wjvax_9TrY6meUv1KdoFqj1U1Kyqa5km2-VMOrV6m-wp2ilPljqB8o-rhb4Y_WVjpo253ZmzM_To9WSysVeEtsNutpUFbu45q5stehjto_GQxKs6tVS-nsESTc1ayLIoqRBZiSOHEHSTyc_iB5cthSzB0ypDNCg_TRMEIaxWxcPvW0HiDX9rNQsAgngliKMUDA-zsYgXk7y_pTb_7YUxgxjaHYUANAnlwFESw4M16QPw8wB1BiBqUdYMv9kQlY1QNjwb_z5OMaizwfYp4IExztpQPLmvP54eAgbvnnpe1Txn5TakDMbElpVHJhgFxojRnscRXf9BcF59aGsYFUw_WneNL2ipHWuWDPk022XVwEUAZ4wX4eKe93fE6lAErV7MlU4SyiGF06LiNRyxZgk4BoiEp93k_L4JObsJyK78eJc29ywySDZaiqoT91r3q1O5V03ypb40rfQuRRy2CnO_9rzvBOUtb5ZWNougdY0_bktZBPUtTUAGlPdpD2G-Gv8t-xjj6sl5UjaysgjDbS0POt0m6_-a8YBw1dqEsMLVqS9l9mK13DaLsxdPYQxwNt8HrCz-BQ"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVBkqQ2ELzzigzmyipUhRDdBzZid08OH8Zhv4CmxTQxjCAk9U6vX-U3-GUOgWA8uxMeLzekqsysqixwxozQSt5KLVEL5XF6aO6koZo15skH4xolGP56as6te8wyZ7qA-TJZA3AlC5agmC8lXMOMfhjH5o6IKurWYN85Yyy4OhSlArG6cc1wDakU3C9PFswtoJ1nAChZFpqR_2Gsn5zP4Yc_TUMlns3wcAlNLeUbTF3rzgSwPhS1Bkl1UxquOWw81Kv-uPJ01EYerg_FsUL-eRpG4-Cm6Wnj2giqk1Z1hdZ2l8k1PrQubBCnDYKIkTMJhb__-vKu2NdYu3JelVMp35HOu3RSR-S_XZ9mfPr_svlFttbI3dXawT78l-r2aKq3VJ-CXaD0oeBqVV2qONk6ZfJJd9tkT8GOabJcE_LfrxbdxXSPGzNvzHpnTs7oBteNBm6Y59GsCLrGbraVBdPcSFFWW3Q_2AfjoFgWZWypej2DJZqrtZAwtT7EQlRBRwkivqnoZ_rOZUshS_C4yqAK-adxBDH8alXc_7oVRG_4u2tnAkAsC2KJnATuZ2MRLiZ6f0utfuyFMT31ekdhAFVEOUjkLHBvDUL7EwBlAmDWyEuBX6wPrQ1orX827n2crG_PBtunQHohpNA-e5q-fn968Ojd9NTIopQpK7UhZghBW1YaGQn2QrDgPU8iTM0HkrL4oEuY1ptmsNM1vKDFdqxZyqfTZJdVgyQPKYTM_GV63u9YlD7zXftirngSUQ4xnBcVr-FYVEvA0YMiXjeNk9s3IWVXHsmVH-_i5p4pgSSjxagycq91vzpVe9WsXuqL04p3MeKwVZj6tef9S1Da8mppZbUIWtf447aUmW-_xQkoj_xL3EOYr8Z9Sz7GsHpyHlsbRJ75_raWh24cusf1vRTSw1-7zni_wpWxL3nyYoHWnldnL57C4DHZ9D8QefYP"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −5 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXZCyhAdk6LPUyw-wKapsdCZFIg6Yyzr9o35GUBJUqTCSaZ-CRT3VXV3dXiHT56d7zqiKO5uD-gENVUQcEP0zSa9BSdCpHhfhz0JwR3tUcoe4RV3qs4OIvB6vF6NEdWeGNGtJLf6pajYzLg8NjfcSM6ajG5EI3vJaOi8EZHTGdnDUANr4hDpDTO4XsinIZx7O-EEI3QS3DQ3hgLanZVLSFI3qgj-F7IHHyaf0U0twg1TQBQE69aQvmvscH5UCIM_5le1Hgyw-M59h3nrzBp5Y8CoHZXdS0ElzfZwve7lUec5Gm_8GihEg91u2rfoPzTDaPx8M5dVq6VoDm0smugrD4734eofFwhDiuEEISSBJP4-v_9m2JfYm3KaVEuav6GdNqkC7lH-fF6mfDh92XTs-y2Remv1g728Veq1d40r6k-RDtDtbuKmkV1LdNku5xJh1avkz1EO-bJUidQ_nO10GejP63MtDK3G3N2hh68Hk029oLQdtjMtrDATT1ndbNGnwb7aDwk8apOLZUvZzBHU7MUMi9KKkRWYs8hBN1k8rP4wWVzIXPwuMgQDcoP4whBCItV8fD3WpB4xd9aTQKAIF4J4igFw8NkLOLZJO-vqc1Pe7GiEIAmoew4SmJ4sCZ9AH4foM4ARC3KmuEvG6KyEcqGJ-PfxilO6miwfgp4YIyzNhQX9_nH013AybtLz6ua56zchpTBmFiz8sgEo8AYMdryOKLr3wnOq3dtDaOC6QfrrvEZLbVjyZIhn2a7LBq4COCM8SKc3dP2jlgdiqDVs7nSSULZpXCaVbyEI9bMAfsAkfC0G53fNiFnNwHZle_v0uYeRQbJRktRdeJe6n5xKreqST7Xl6aV3qWI3Vph7teW952gvOXN3MpmFrSs8ft1KYugvqQJyIDyPu0hzGfjv2QfY1g8OY3KRlYW4XRbyoNOt8nyv2Y8IFy1NiEscHXqS5m9WM23zezs2VMYApzN9wEri28"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXZCyhAdk5BDhPsvoCm6LEwMimQdMbZV-0b9mULSpQnE8zuxCeZ6q6q7q4W7_DVu-GiIwZzdr9BIaq5goIf53ky6Sk6FSLD_TTqJwR3sQOUHWCV9yqOzmK0eroMZmCFN2ZCK_m1bjk6JgMOj_0dN6KjFrML0fheMkK4HPpB-aei8EZHzCdnDUANr4hDpHzO4XsiHMdp6u-EEI3Qa3DQ3hgLanZVLSFIXqkj-F7IHHxcfkU01wg1zwBQE69aQvmnscH5UCKMf5le1Hg24-Mp9h3nbzBp5QcBULuruhaCy6ts4fvdxiOO8rhfebRQiYe6XbVvUP7uxsl4eOfOG9dG0Bxa2TVQVp-c70NUPm4Qhw1CCEJJgkn88_f9u2JfY92U06pc1Pwd6XSTLuQe5dfLecanX5dNL7LbFqW_WDvax_9TrfameUv1IdoFqt1V1Kyqa5km2-VMOrR6m-wh2ilPljqB8o-LhT4Z_bQx08bc3pizM_To9WSyw1eEtsPNbCsL3NxzVjdb9HG0j8ZDEq_q1FL5egZLNDVrIcvGpEJkJfYcQtBVJj-Ln1y2FLIET6sM0aD8NE0QhLBaFQ9ftoLEG_7WahYABPFKEEcpGB5mYxFPJnl_S23-sxcbCgFoEsqOoySGB2vSl-DXAeoMQNSirBk-2xCVjVA2PBv_Pk5xVIPB9inggTHO2lCc3befT3cBR-_OPa9qnrNyG1IGY2LLyiMTjAJjxOiWxxFd_0FwXn1oaxgVTD9ad4kvaKkda5YM-TTbZdXARQBnjBfh5J5v74jVoQhavZgrnSSUXQqnRcVrOGLNErAPEAlPu8n52ybk7CYgu_LjXdrcQWSQbLQUVSfute5Xp_JWNcmX-tK00rsUsdsqzP265f0gKG95s7SyWQSta_xxW8oiqO9pAjKgvE97CPPN-O_ZxxhXT86TspGVRThe1_Kg07Wy_q8ZDwgXrU0IK1yd-lJmL1bLtbM4e_EUxgBn833AyuJf"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2
+ text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#eef1f6
+ text cap2   520,180 "2. One tap" size=15 weight=600 fill=#eef1f6
+ text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#eef1f6

GPT-6.2 Sol
- # Product demo: a tap, a ripple, a toast. Click sound and narration included.
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2 sub=dark
+ text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#eef1f6
+ text cap2   520,180 "2. One tap" size=15 weight=600 fill=#eef1f6
+ text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#eef1f6

Gemini 3.8 Flash
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2
+ text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#ffffff
+ text cap2   520,180 "2. One tap" size=15 weight=600 fill=#ffffff
+ text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#ffffff

Qwen 3.8 Flash
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2 sub=dark
+ text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#ffffff
+ text cap2   520,180 "2. One tap" size=15 weight=600 fill=#ffffff
+ text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#ffffff
```

</details>

### trend-q5

> Add a fifth quarter, Q5, at 2.9k, growing in like the others.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLjuIwELznK0pwmZGCZTuZwKyU295XaPcHDOmQaDwYuh0e-_UrmwGk0V4suapcVW57jp8uOkgMfP2BjWPBjsO5RBwIG5KI4-Q4EsOPuyEKpsON2ztmFwNjN55IbtD0uSFWePntPg-e0Lno1GvBRB5NrS9Vo7ESbHbtXHfGmCUOQSJx2xRFpEtEHKMnNLp8s5j94o5YcCB-VHiRp_HrDDL-pdZqnClVaxut0Y_et3NqqOsruP12CNxKdByL7eA44oiVLpca9UpfbK1vFzbKlkbVpVHL0qoa3m3IS7s25dqW66pc1zg5P5G0RtmPJE3L8iOJPxCZ9l07r7Z9_-6KoncdfV1Ei1JaNVJ07M44LtxlFGhlM7ySQrbOE44Lg7RVyqg68co8GJu6ZWb1jalgVCNKWWW_MTWs0pm5n8mVjouTQUpIbkt5gClileXmCVawOdeqtyeYjJOySspt8IFzWpV71IL7CO7U6T_c1yTyzFDnjDqNohB3hVZv8nj3HdMZdCK-Pp4_DqPgSo7VLOuTO2Z_BkIfJo7DQ9iFaeOpy5-yH1liCRcRzwGHMO5jliMOYRK375JZf7mZbYfxk3AKvtWqKf4B"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-before.jpg" width="200" alt="trend-q5: before"></a><br>[`data-story-trend.reel`](../evals/edit-bases/data-story-trend.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bZLNbtswEITveoqBfUkAeUFSsqwE0K33wmhfgLZWlhDGsrmUf_r0BelEKYJeCHC_2eFwsUv8sMFCwujvr9hZLzj48Zoj9IwdS8B5sj6whxsOfRBMpwc7Wu9tGD0Ow4XlUZred-wJT7_s-8kxWhssPWee2aEq1a2oFGrB7tAsVau13uA0SmDfVFkW-BYQhuAYlcrXBoufvmUvOLGfIzzJl_HzAjL84cYoXDlGayql0A3ONUuuuO0K2OO-H30jwfqQ7XvrA86oVb5RKGt1M6V6fFiTyTWVuaZNbqjMDb3A2R07abY635p8W-TbMt-ucbFuYmk0mbfYEY_NW-yJx8sbgudj2yyLfde92CzrbMsfn1JCpKiSrPX2ivPK3gaBIpPKtWSyt45xXmnEK5GmMnLSMzExZyL1N1JAUyVEhsw3UsKQSuR7zxqGSiEq5p4U9ry6aOhENG1kLsbH62Skv4oFTEpkaP1VjE_Wyfgf5RpFUhZRuR_d6FO4IsUuBZ8T-0SX_7CPwaURo0x2ZZxcJvYORWuZV-bg-Qq-sL_PmxP6QXBn62mR9NEdi989oxsnH_pZ2I7TznGb9rkbvIQcNiBcR5zG4RiSHKEfJ7HHNpp1t4fZvh_eGZfRNYqq7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQHkBUnJshJAt94Lo_0B2lpZQhjL5lJ-9OsL0olSBL0Q4Mzs7OxiPbNDVapbUSnUgt2hWapWa73BaZTAvqmyJX7YYCFh9PdX7KwXHPx4zRF6xo4l4DxZH9jDDYc-CKbTgzta720YPQ7DheUBTe879oSnX_b95BitDZaesyzwLSAMwTEqla8NFj99y15wYj_bP8lX0fMCMvzhxihcObZtKqXQDc41S6647QrY474ffSPB-pDte-sDzqhVvlEoa3UzpXoMo8nkmspc0yY3VOaGXuDsjp00W51vTb4t8m2Zb9e4WDexNJrMW6yIz-Yt1sTn5Q3B87FtlsW-615slnW25Y-hlBApqiRrvb3ivLK3QaDIJLiWTPbWMc4rjfgl0lRGnvTMmJgzMfU3poCmSogMmW9MCUMqMd9r1jBUClEx16Sw59VFQydG00ZmMDavk5H-AguYlMjQ-guMLetk_I9yjSIpi6jcj270KVyRYpeCz419Upf_cB-LSytGmezKuLlM7B2K1jKfzMHzFXxhf58vJ_SD4M7W0yLpozsWv3tGN04-9LOwHaed4zbdajd4CTlsQLiOOI3DMSQ5Qj9OYo9tNOtuD7N9P7wzLqNrFFXZXw"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bZLNbtswEITveoqBfUkAeUFSsqwE0K33wmhfgLZWlhDGsrmUf_r0BelEKYJeCHC_2eFwsUv8sMFCwujvr9hZLzj48Zoj9IwdS8B5sj6whxsOfRBMpwc7Wu9tGD0Ow4XlUZred-wJT7_s-8kxWhssPWee2aEq1a2oFGrB7tAsVau13uA0SmDfVFkW-BYQhuAYlcrXBoufvmUvOLGfIzzJl_HzAjL84cYoXDlGayql0A3ONUuuuO0K2OO-H30jwfqQ7XvrA86oVb5RKGt1M6V6fFiTyTWVuaZNbqjMDb3A2R07abY635p8W-TbMt-ucbFuYmk0mbfYEY_NW-yJx8sbgudj2yyLfde92CzrbMsfn1JCpKiSrPX2ivPK3gaBIpPKtWSyt45xXmnEK5GmMnLSMzExZyL1N1JAUyVEhsw3UsKQSuR7zxqGSiEq5p4U9ry6aOhENG1kLsbH62Skv4oFTEpkaP1VjE_Wyfgf5RpFUhZRuR_d6FO4IsUuBZ8T-0SX_7CPwaURo0x2ZZxcJvYORWuZV-bg-Qq-sL_PmxP6QXBn62mR9NEdi989oxsnH_pZ2I7TznGb9rkbvIQcNiBcR5zG4RiSHKEfJ7HHNpp1t4fZvh_eGZfRNYqq7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bZLNbtswEITveoqBfUkAeUFSsqwE0K33wmhfgLZWlhDGsrmUf_r0BelEKYJeCHC_2eFwsUv8sMFCwujvr9hZLzj48Zoj9IwdS8B5sj6whxsOfRBMpwc7Wu9tGD0Ow4XlUZred-wJT7_s-8kxWhssPWee2aEq1a2oFGrB7tAsVau13uA0SmDfVFkW-BYQhuAYlcrXBoufvmUvOLGfIzzJl_HzAjL84cYoXDlGayql0A3ONUuuuO0K2OO-H30jwfqQ7XvrA86oVb5RKGt1M6V6fFiTyTWVuaZNbqjMDb3A2R07abY635p8W-TbMt-ucbFuYmk0mbfYEY_NW-yJx8sbgudj2yyLfde92CzrbMsfn1JCpKiSrPX2ivPK3gaBIpPKtWSyt45xXmnEK5GmMnLSMzExZyL1N1JAUyVEhsw3UsKQSuR7zxqGSiEq5p4U9ry6aOhENG1kLsbH62Skv4oFTEpkaP1VjE_Wyfgf5RpFUhZRuR_d6FO4IsUuBZ8T-0SX_7CPwaURo0x2ZZxcJvYORWuZV-bg-Qq-sL_PmxP6QXBn62mR9NEdi989oxsnH_pZ2I7TznGb9rkbvIQcNiBcR5zG4RiSHKEfJ7HHNpp1t4fZvh_eGZfRNYqq7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +3 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s

GPT-6.2 Sol
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s

Gemini 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s

Qwen 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
```

</details>

### trend-orange

> Highlight the fourth bar and its value in orange (#ff8a3d) instead of green.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLjuIwELznK0pwmZGCZTuZwKyU295XaPcHDOmQaDwYuh0e-_UrmwGk0V4suapcVW57jp8uOkgMfP2BjWPBjsO5RBwIG5KI4-Q4EsOPuyEKpsON2ztmFwNjN55IbtD0uSFWePntPg-e0Lno1GvBRB5NrS9Vo7ESbHbtXHfGmCUOQSJx2xRFpEtEHKMnNLp8s5j94o5YcCB-VHiRp_HrDDL-pdZqnClVaxut0Y_et3NqqOsruP12CNxKdByL7eA44oiVLpca9UpfbK1vFzbKlkbVpVHL0qoa3m3IS7s25dqW66pc1zg5P5G0RtmPJE3L8iOJPxCZ9l07r7Z9_-6KoncdfV1Ei1JaNVJ07M44LtxlFGhlM7ySQrbOE44Lg7RVyqg68co8GJu6ZWb1jalgVCNKWWW_MTWs0pm5n8mVjouTQUpIbkt5gClileXmCVawOdeqtyeYjJOySspt8IFzWpV71IL7CO7U6T_c1yTyzFDnjDqNohB3hVZv8nj3HdMZdCK-Pp4_DqPgSo7VLOuTO2Z_BkIfJo7DQ9iFaeOpy5-yH1liCRcRzwGHMO5jliMOYRK375JZf7mZbYfxk3AKvtWqKf4B"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-orange-before.jpg" width="200" alt="trend-orange: before"></a><br>[`data-story-trend.reel`](../evals/edit-bases/data-story-trend.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQEUgqQUWS2gW--F0f4Aba0sIYxp71J-9OsL0qkCBL0Q4MxwZrjkGj9cdJAY-P4dO8eCA4driTgSdiQR59lxJIafDmMUzKcHd3TMLgbGYbqQPKD5fUes8PTLvZ88oXfRqeeCiTyaWt-qRqMV7A7dWvfGmA1OQSJx1xRFpFtEnKInNLp8tVj95J5YcCJeKjzJp_HzCjL9oc5qXClV6xqtMUzed2tqqB8quON-DNxJdByL_eg44oxWlxuNutU3W-vHhY2ypVF1adSmtKqGdzvy0m1NubXltiq3NS7OzySdUfYtSdOyeUviN0SmY9-tq_0wfHNFMbiePi6iRSmtGil6dlecX9xtEmhlM9xKIXvnCecXg7RVyqg68cosjE3dMtN-YSoY1YhSVtkvTA2rdGb-ncmVzi8Xg5SQ3DaygCmizXLzCVawOdeq108wGSdllZT74APntCr3qAXrYWhd1S_U5T_cxyTyzFDnjDqNohB3h1avsrz7gekKuhDfl-eP4yS4k2O1yvrkjtXvkTCEmeO4CPsw7zz1-VMOE0ss4SLiNeAUpmPMcsQxzOKOfTIbbg-z_Ti9Ey7Bd1o1xV8"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-orange-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQEUgqQUWS2gW--F0f4Aba0sIYxp71J-9OsL0qkCBL0Q4MxwZh9kIo-m1req0WgFu0O31r0xZoNTkEjcNcUaP1x0kBj4_h07x4IDh2uJOBJ2JBHn2XEkhp8OYxTMpwd3dMwuBsZhupA8oPl9R6zw9Mu9nzyhd9Gp56KIdIuIU_SERpevFquf3BMLTsSL_ZN8PnpeQaY_1FmNK6XYrtEaw-R9t6aG-qGCO-7HwJ1Ex7HYj44jzmh1udGoW32ztX40Y5QtjapLozalVTW825GXbmvKrS23VbmtcXF-JumMsm9Jmo7NWxK_ITId-25d7YfhmyuKwfX00YgWpbRqpOjZXXF-cbdJoJXNcCuF7J0nnF8M0lUpo-rEK7MwNtWWmfYLU8GoRpSyyn5halilM_PvTS7p_HIxSAnJbSMLmCLaLDefYAWbc616_QSTcVJWSbkPPnBOq3IdtWA9DK2r-oW6_If7mESeGeqcUadRFOLu0OpVlr0fmK6gC_F9WX8cJ8GdHKtV1id3rH6PhCHMHMdF2Id556nPH26YWGIJFxGvAacwHWOWI45hFnfsk9lwe5jtx-mdcAm-06op_gI"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-orange-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQEUgqQUWS2gW--F0f4Aba0sIYxp71J-9OsL0qkCBL0Q4MxwZrjkGj9cdJAY-P4dO8eCA4driTgSdiQR59lxJIafDmMUzKcHd3TMLgbGYbqQPKD5fUes8PTLvZ88oXfRqeeCiTyaWt-qRqMV7A7dWvfGmA1OQSJx1xRFpFtEnKInNLp8tVj95J5YcCJeKjzJp_HzCjL9oc5qXClV6xqtMUzed2tqqB8quON-DNxJdByL_eg44oxWlxuNutU3W-vHhY2ypVF1adSmtKqGdzvy0m1NubXltiq3NS7OzySdUfYtSdOyeUviN0SmY9-tq_0wfHNFMbiePi6iRSmtGil6dlecX9xtEmhlM9xKIXvnCecXg7RVyqg68cosjE3dMtN-YSoY1YhSVtkvTA2rdGb-ncmVzi8Xg5SQ3DaygCmizXLzCVawOdeq108wGSdllZT74APntCr3qAXrYWhd1S_U5T_cxyTyzFDnjDqNohB3h1avsrz7gekKuhDfl-eP4yS4k2O1yvrkjtXvkTCEmeO4CPsw7zz1-VMOE0ss4SLiNeAUpmPMcsQxzOKOfTIbbg-z_Ti9Ey7Bd1o1xV8"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-orange-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQEUgqQUWS2gW--F0f4Aba0sIYxp71J-9OsL0qkCBL0Q4MxwZrjkGj9cdJAY-P4dO8eCA4driTgSdiQR59lxJIafDmMUzKcHd3TMLgbGYbqQPKD5fUes8PTLvZ88oXfRqeeCiTyaWt-qRqMV7A7dWvfGmA1OQSJx1xRFpFtEnKInNLp8tVj95J5YcCJeKjzJp_HzCjL9oc5qXClV6xqtMUzed2tqqB8quON-DNxJdByL_eg44oxWlxuNutU3W-vHhY2ypVF1adSmtKqGdzvy0m1NubXltiq3NS7OzySdUfYtSdOyeUviN0SmY9-tq_0wfHNFMbiePi6iRSmtGil6dlecX9xtEmhlM9xKIXvnCecXg7RVyqg68cosjE3dMtN-YSoY1YhSVtkvTA2rdGb-ncmVzi8Xg5SQ3DaygCmizXLzCVawOdeq108wGSdllZT74APntCr3qAXrYWhd1S_U5T_cxyTyzFDnjDqNohB3h1avsrz7gekKuhDfl-eP4yS4k2O1yvrkjtXvkTCEmeO4CPsw7zz1-VMOE0ss4SLiNeAUpmPMcsQxzOKOfTIbbg-z_Ti9Ey7Bd1o1xV8"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-orange-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d

GPT-6.2 Sol
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d

Gemini 3.8 Flash
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d

Qwen 3.8 Flash
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
+ color q-4 3.6s..4s #ff8a3d
+ color q-v4 3.6s..4s #ff8a3d
```

</details>

### water-rain

> Make the rain fall in five waves instead of three, and keep the drops visible until the last wave lands.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jFbLk1D9iU3mKpRZHe72vhEbxxtnTb_iJ4cgb05H98V8m-lO7s__OEI51N2uDGEhSrxYNPRRQK_pnDzxnvej5tDjjZG76pwfdx3TvmOGV3Wm-2ylLziO8xfuVoqsV-qGZdKsrtCCvdF-uJ6MRHYwxZofq4PC9djCHSES1jK8P4D"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-before.jpg" width="200" alt="water-rain: before"></a><br>[`water-cycle.reel`](../evals/edit-bases/water-cycle.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVNb-M2EL3rVwycY7kEOfyQXEC99NJLL939A4xE2cIqosGh7aS_viApp_Emu8jFAKn35s08znge4NvRw9UlH2F4GRb_O6Sjh6_nFZZ5SgQXdwrnCFMMT-ULecfAwbCE8whTiE_Eyv11Xkd4jPN6IJgThIuP5f4pnNfk5pVBLL8O4py_xfNK8OiG77yJ3i9gtXhWVoDsCB4P_YPw0qGHU6DkYy8l0Pmxv4Y4UtMk_5wgzWnxoFAwpWH3QxU7oPlf3yPC1c-HY-pbIWCal6V_8J33U1tjUHKHGsMi7HyuNbo0h3Xjy_bGt6_8Dp2bpmaY47B4oPMKVrNWA9oNME2jtLaJfkjZLRAMjQDV4nN7iyG9ca5rTmF5qQbBThnBFArQrWDSCrCinHcbQyndqaEyaA1X2N2AWndM7rESOw16j_m8uy93S_cioRUMtQW9fd9Po_i_nAuCVL8EKJD7XwI0oPkQUAypfYNCMCk0SCme0ULspfow3UECKixQxDsEzGtfYr1CEdB2bN8Bdj9BLvPqYZSgpWDSCNDCMmkRKMXw3d_yhOs8pmOvYHCnPobzeiMiaC2YzIUpy6TpPktU9W0MgrZZUX-WqMGITXH_ScWTS8dtwnZ_a91lq-FPrQQgGtAoALXIDgBahK-qRcBOgzICMDfNTUB7p14FTDV0Dat_I7UZPy3hWpowK5n7Z2wmN_o6qazOmiDOBTfUlFHeBlBzJNZyQ0wKrolJ5Iru5pENYR39SvWQ_2tY-TsZwrL4oUxs1bpIdkF2UeyiQXIkziW3VefgYy-4ap7C5SNcTgJS6K1gX6QSbyngHfk-v4mL72UUt8S54nsCyfkdsYJrz2dAVjHU0OCW-2tLILjhXFapcE41zYrJ1nC-56YkKDvBRMXNa0YOYQmxQtkg2YCw5zJXLrgk2N7ij4fO7Vv3WFMaJRuRjYqNGqSoPmXr3yQvTU3hY2hXUvnSMSvuOBD9ybvUm1uCH-gpnrtAqmz4D45J04zRXbcOllhxHdUopdXKmXOpqZnCkm_urg1BnoF-2zI1G9U05F6yxVRXRd5vVxef6M1OW8dtg8SZPIG77T6-K-Tfij-7v-bDEc6nvOOGEBaqxINLRx8J5jWF23a853277cjBxTj7Klyf992ufMeMPutNbllKXvEd5p9cLZXYL3Udl0ryfoUU7oucy96LicAdtkDTc31auB5DoCNcwlLa9z8"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVW7cuQ2EMz5FVOr0DgUZvAgN6ATJ06c-PwDEAnuoo4itgDsQ_56FwiurLXkK4UAu6d7XkR0bgajxE0aAdgleD70T8KhJQenkLKLPSKk83N_DXFMTZPdLUP2eXYgSTCpYPfX0cHVZhdheB1mt4Pk_3Y9EVydPxxz3woBk5_n_sl1zk1tjZGyPdQYhmDnLvYUos0-LBsf2zvfvPE7snaamsHHYXaQzgsYxVoFZDbANI1oTBPdkCE5C4KRFiBburX3GOi0tV1zCvMrvITzkmEntWCSBKhWMDQCjFjPu40hperkUBlpCVfY3YFKdQz3VImdArWnct49prvZvSC0gpEyoLbv-2kU_6ZzIUD5U4AE3P8UoID0p4C1IMMcziOQEAyFAkRxIwOxR_mp3QGBJK1QogcE-KVfY71BCch0bN8Bdf-DnP3iYERQKBhqAUoYhoYg5Rh-uLtPuPoxH3sJgz31MZyXO5FAKcGwJCYNQ919lShrbzSBMkVRfZWoQItNcf9FxZPNR4j-4iLs_lCqK6WG35QUQKRBkQBSolQAyBB8ly0BdQqkFkBlaO4Cyln5JqBrQZewuHdSW-GnOVzXISxK-rGNzWRHVzeV1V0TiXPBdWrWVd4WUHFKrOU6MRRcJYbEZXrYRzaEZXRLqoerX0YWrS_X8-yGdWOr1gXZhdhFsosC5JQ4R26qzsHFXnDZvITLZ7hiAnLojWDfUIr3FHA2ub70xMaPMpKbxLnk-wTI-QOxguvMF0BR0alJg50fr00CwTXnWKXCOVebFVNKw_me69UgdoKJivNLQQ5hDrFC2YBsINhzLJkLjgm2Xvz61Nl9a5-rpRHZSGyUbFSAotaplP6dedTVwufQbrXyrWNGPHAgupOzudd3g5_oyRpEFr3_VAx1M0Z73SYYN1yXapR11NYz56hSM4W53Dxc6wRlB_oaYXMjmybZ11LiVJ-K7-cFrja-JMhHV_7SDOwybi9I9MklsAnK_J0j363kX9b67H73hyOcT-AzDCHMqRIPNh9dTOCXHMDWXjzy1gfKLyMMNkbvqnBtbyhOy3F9CqxfPjCjK3qTnefVV_yA-bNkm9bYr2uomsmzHX5ADo9J-vXdizmBPWyBplttLVyPIaQjXMK8ju8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +2 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVNb-M2EL3rVwycY7kEOfyQXEC99NJLL939A4xE2cIqosGh7aS_viApp_Emu8jFAKn35s08znge4NvRw9UlH2F4GRb_O6Sjh6_nFZZ5SgQXdwrnCFMMT-ULecfAwbCE8whTiE_Eyv11Xkd4jPN6IJgThIuP5f4pnNfk5pVBLL8O4py_xfNK8OiG77yJ3i9gtXhWVoDsCB4P_YPw0qGHU6DkYy8l0Pmxv4Y4UtMk_5wgzWnxoFAwpWH3QxU7oPlf3yPC1c-HY-pbIWCal6V_8J33U1tjUHKHGsMi7HyuNbo0h3Xjy_bGt6_8Dp2bpmaY47B4oPMKVrNWA9oNME2jtLaJfkjZLRAMjQDV4nN7iyG9ca5rTmF5qQbBThnBFArQrWDSCrCinHcbQyndqaEyaA1X2N2AWndM7rESOw16j_m8uy93S_cioRUMtQW9fd9Po_i_nAuCVL8EKJD7XwI0oPkQUAypfYNCMCk0SCme0ULspfow3UECKixQxDsEzGtfYr1CEdB2bN8Bdj9BLvPqYZSgpWDSCNDCMmkRKMXw3d_yhOs8pmOvYHCnPobzeiMiaC2YzIUpy6TpPktU9W0MgrZZUX-WqMGITXH_ScWTS8dtwnZ_a91lq-FPrQQgGtAoALXIDgBahK-qRcBOgzICMDfNTUB7p14FTDV0Dat_I7UZPy3hWpowK5n7Z2wmN_o6qazOmiDOBTfUlFHeBlBzJNZyQ0wKrolJ5Iru5pENYR39SvWQ_2tY-TsZwrL4oUxs1bpIdkF2UeyiQXIkziW3VefgYy-4ap7C5SNcTgJS6K1gX6QSbyngHfk-v4mL72UUt8S54nsCyfkdsYJrz2dAVjHU0OCW-2tLILjhXFapcE41zYrJ1nC-56YkKDvBRMXNa0YOYQmxQtkg2YCw5zJXLrgk2N7ij4fO7Vv3WFMaJRuRjYqNGqSoPmXr3yQvTU3hY2hXUvnSMSvuOBD9ybvUm1uCH-ipHEJlu3_wS5pmjO669a_EiuuoxiiNVs6cS03NFJZ8c3dtCPIE9NuOqbmopiH3kg2muijydru6-ERvNto6bvsjzuQJ3G3z8V0h_1bc2f01H45wPuUNN4SwUCUeXDr6SDCvKdx24z3v221DDi7G2Vfh-rjvNuU7ZvRZb3LLUvKK7zD_5GqpxH6py7hUkrcrpHBf5Fy2XkwE7rAFmp7rw8L1GAId4RKW0rz_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVNb-M2EL3rVzw4x3IJfksuoF566aWX7v4BRqJsYRXRIGk76a8vSMppvMkucjFA6r15M8MZvwd8OzpcbXIBw8uwuN-Rjg5fzyuWeUoRF3vy54Ap-KfyJTpLYDEs_jxi8uEpknJ_ndcRj2FeDxFzgr-4UO6f_HlNdl4JQvm1CHP-Fs5rxKMdvtMmOLfAKPYsDQPvIh4P_QNz3AqHk4_JhZ5zxPNjf_VhjE2T3HNCmtPiIAUjUmH3QxU7xPlf1wuBq5sPx9S3jGGal6V_cJ1zU1tjxGQPNYYR2Llca7Bp9uvG5-2Nb175nbB2mpphDsPiEM8rjCKtgjAbYJpGbkwT3JByt8CI0AyyFc_tLQZ32tquOfnlpTYIO6kZkYJBtYxww2BYOe82hpSqk0NlxNVfsbsBleoI34tK7BTUXuTz7r7cLd0LR8uIUAZq-76fRvZ_ORcBLn8JkOD7XwIUhP4QUBpS50YwRjhT4Jw9C4PQc_lhugOHkKJAhbhDYF77EusVKiBMR_YdRPcT5DKvDiOH4oxwzaCYIdwIxBT8d3fLE9d5TMdeYrCnPvjzeiMKKMUIz4VJQ7juPkuU9W20gDJZUX2WqKDZprj_pOLJpuO2Ybu_lepyq_GnkgxCaCjBIBTLHYAwAl9lKyA6BakZRB6am4ByVr4K6NrQ1a_ujdTW-Gnx1zKEWUnfP2Mz2dHVTSV111iklFEdm7LK2wIqKiJpqY6EM6oi4YLKeLePZPDr6NZYD_m_hpS_k8EvixvKxlatCycXQS6SXBQ4FZFSTk3VObjQMyqbJ3_5CJeTQPK9YeQLl-wtBc5G1-c3seG9jKQmUirpPoJTekes4DrzGZBVdGziYJf7axPBqKaUVyl_TjXNismtoXRPdUmQd4ywipvXjBz84kOFkoGTQWBPea6cUR6xvcUfD53dt_axpjRyMgoySjIqcFb7lFv_JnmuawofQ7uSypeOGHbHQXAnZ1Ovbwl-oCdrEJn1fugY180Y7HWbYL7hulijlFErZ0q5is3kl3xzd60j8g70m8vUbGTTRPuSWxyrVWR_u9rwFN942jpuDhLm6CLszfvorpB_K_3Z_TUfjjifsscN3i-xEg82HV2ImNfkb-54z_t288jBhjC7Klyf951XvmMGl_Umuywlr_AO80-uNpbYL9WOSyXZX5H8fZFz8b2QIuxhCzQ916fF9eh9POLilzK-_wE"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
+ move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 13.0s..13.2s 1..0 stagger=0.15

GPT-6.2 Sol
- # The water cycle: the Sun lifts vapour from the sea, a cloud forms, the wind brings it over the mountain, rain, a river runs back.
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
+ move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 13.2s..13.4s 1..0 stagger=0.15

Gemini 3.8 Flash
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
+ move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 13s..13.2s 1..0 stagger=0.15

Qwen 3.8 Flash
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
+ move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 13.2s..13.4s 1..0 stagger=0.15
```

</details>

### water-river

> Make the white drop run down the river six times instead of three.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jFbLk1D9iU3mKpRZHe72vhEbxxtnTb_iJ4cgb05H98V8m-lO7s__OEI51N2uDGEhSrxYNPRRQK_pnDzxnvej5tDjjZG76pwfdx3TvmOGV3Wm-2ylLziO8xfuVoqsV-qGZdKsrtCCvdF-uJ6MRHYwxZofq4PC9djCHSES1jK8P4D"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-before.jpg" width="200" alt="water-river: before"></a><br>[`water-cycle.reel`](../evals/edit-bases/water-cycle.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jE1F9M0ZF9yg6kaRXa3q41P9MbR1mnzj-jJEdib8_FdIf9WurP7wx-OcD5lhxtDWKgSDzYdXSTwawo3b7zn_bg55Ghj9K4K18d955TvmNFlvdkuS8krvsP8laulEvulmnGpJLsrpHBfpC-uFxOBPWyB5uf6sHA9hkBHuISlDO8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLkuQmELzrKyp6jmYJqkBIfdBefPHFF69_gJFQN7Ea0QH0Y_z1DkA9no4Zb8wRlFmZ9RLB2gW0EjepBWAf4fkwPAmLhiycfEw2DIgQz8_D1YcpNk2ytwTJpcWCJMGkgt3fRwtXk2yA8XVc7A6i-8cORHC17nBMQycEzG5ZhifbWzt3NUZM5lBjaIKdvZiTDyY5v2587O58_cbvyZh5bkYXxsVCPK-gFesUkN4A8zyh1k2wY4JoDQhGrQDZ0a27x0DbGtM3J7-8wos_rwl2shVMkgDVCYZagBblvNsYUqpejpURV3-F3R2oVM9wT5XYK1B7yufdY7qb3QtCJxgpDWr7vp8n8V86FwKUvwRIwP0vAQqo_RRQCjIu_jwBCcFQKEAUN9IQBpSf2h0RSFKBEj0gwK1DifUGJSDds30P1P8PcnGrhQlBoWDYClBCM9QEMQX_0959wtVN6ThIGM1pCP683okESgmGOTGpGbb9V4my9qYlUDorqq8SFbRiU9x_UfFk0hGCu9gAuz-V6nOp4XclBRC1oEgAKZErAKQJfsiOgHoFshVAeWjuAsoa-SbQ1oKufrXvpLbCz4u_liHMSu1jG5vZTLZuKqu7JiLngrexKau8LaDiFFnH28hQcBUZEpfxYR_Z6NfJrrEerm6dWDAuXy-LHcvGVq0Lsguxi2QXBcgpco5cV52DDYPgsnnxl89w2QQkP2jBvqEU7ylgTbRD7okJH2Uk15FzyfcRkPMHYgXXmc-ArNLGJo5mebzWEQRvOccq5c-p2qyYXBrO97wtBrEXTFScWzNy9IsPFcpGZCPBnmPOXHCMsPXi-1Nv9p15rpYmZBOxSbJJAYpap1z6d-axrRY-h_bFyreeafHAgWBP1qRB3g1-ooe8z0HoQ72wbaZgrtv8YpGSvI81Rhm0cuYcVWxmv-Sbh-s2Qt6AoUbYvOimieY1FzjWh-LHeYWrCS8R0tHmfzQDs07b-xFctBFMhDx958B3hfxbqc7uD3c4wvkELsHo_RIr8WDS0YYIbk0eTO3EI688T26dYDQhOFuFa3N9dpqP5SEwbv3ADDbrzWZZiq_wAfNXzjaW2K8lVM3k2Yw_IfnHJF159UKKYA5boPlWGwvXo_fxCBe_lOH9Fw"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jE1F9M0ZF9yg6kaRXa3q41P9MbR1mnzj-jJEdib8_FdIf9WurP7wx-OcD5lhxtDWKgSDzYdXSTwawo3b7zn_bg55Ghj9K4K18d955TvmNFlvdkuS8krvsP8laulEvulmnGpJLsrpHBfpC-uFxOBPWyB5uf6sHA9hkBHuISlDO8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jE1F9M0ZF9yg6kaRXa3q41P9MbR1mnzj-jJEdib8_FdIf9WurP7wx-OcD5lhxtDWKgSDzYdXSTwawo3b7zn_bg55Ghj9K4K18d955TvmNFlvdkuS8krvsP8laulEvulmnGpJLsrpHBfpC-uFxOBPWyB5uf6sHA9hkBHuISlDO8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- follow flow 13.8s..15s path=river repeat=3
+ follow flow 13.8s..15s path=river repeat=6

GPT-6.2 Sol
- # The water cycle: the Sun lifts vapour from the sea, a cloud forms, the wind brings it over the mountain, rain, a river runs back.
- follow flow 13.8s..15s path=river repeat=3
+ follow flow 13.8s..15s path=river repeat=6

Gemini 3.8 Flash
- follow flow 13.8s..15s path=river repeat=3
+ follow flow 13.8s..15s path=river repeat=6

Qwen 3.8 Flash
- follow flow 13.8s..15s path=river repeat=3
+ follow flow 13.8s..15s path=river repeat=6
```

</details>

### pendulum-wide

> Make the pendulum swing a wider arc: 30 degrees to each side instead of 18, keeping its timing.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbBkqQ2DL3zFSrmGIeybGObVHHIIZUPSH7ADe6GahoINjs7-foUlrt7Z3ZrtnJSt9B7TxJC9gv8PXhY_dzv036Dblq662_gnp7wOs6XAOMM_p_dTRDHmw8MvOsGegaTjwHi4MGHzq0eXgfvJ4j7NsMye4jLEgd4HeMADuLYXRlcvNsCrC4EGCMsM8QlEQxu7kNVbAdeK_5Vag4CA5wu7Qv36ISHdQnRby3KSkPYT-3rsvUB3N6PS3vbw9gVRfRfI8QxTh6k4EwqKL-vsYQw_utbIeDVj5chtoZzOI_T1L546_3ZEE2I7kI0WkB5p8hgNHewfoCtcO58Lrpx6yYPZ9d5QMOZ4DU0dY5BLaR0EOK2XH37Yl1j3Alexz4OrSqmcfZwQ5FwiJasFJ_HSxC1STJCyWQ_DdeUVUMqwtjPwxuwRNqYn3IPy749aha8Zmj5A0C9zQADnVvbbdnnPuuM8x6fDaPC6x-D64_g4DtCCk5I8WzZ-axP-p6n-AaZ39Ownx6qOr8lwhTrMr0dkw2l0pIZCUrXxzAok41JTquY0aAayQyHmnNmDKhGMXs4DWsk1Nyypk4GeZ28yCkIUSUMCpkoUPLEiEIlARQm6aG0SZ6sJH-tKU4ZwqnMo3TiVUqSjhSkK8WRxuFuKOpIUVHCyhzpH5RGl48-9Kg19eEioJTWMkQD0jYMuQXZ1Nnq5FccGWID6ij0SABFGmPFj0JqULyhRNEylJityf4cpyThak48tSJe1ZBOjaSrOeWRrCW_lRRndMJJQzzSEK_MjZRaJ12ymP05TtSEQ0s8qIgXm3tbaPRp9LalB3WMHOfJCv0cvc722PvHJ5IH7rScKNIIQPuu0zDO7bb0tH_Smq31MZkcSoQAjrbufQXddwrJFMXZ9Z6WH6PdxUNV8aoOBW3KvNAqE5itMDAUVRMY6vDcbiy4m097nqV1nbY1o28zlKSwLT07auCVTPw2FGEd59SJ419VYSUD_IoWlm28jHN77493wbfLHp_xmDjEES81VddiQ4HjvOzxAwVlkDqjQlWpSoViGO8uG_Lz0MGRh61kzi15klZzaKkaNr96F1sUz6z6bb-FHCaO6qAcqhJO663VHL4sU8urmhQuAlL3qgplJbLI4ZQJjSp14CljPtSeFlaOlZWqA2gI0a_hiPzit7cWw730vJwIeF-T-pGj5D9o1zsMbeVvEJ8AiuDe4JgZKH__cGzC1fs1pOG4H-nphVVlAv1CHfvjyD7fDqK7eroePMcK3MWNM7i5p18f0P_vasESz9uyw-Ddlu8Y7xn_fN43PKUW_frdveMd5K_xa3y7X35u7urB5b6T3gMGlwXSWVKVxX8"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-before.jpg" width="200" alt="pendulum-wide: before"></a><br>[`pendulum-clock.reel`](../evals/edit-bases/pendulum-clock.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=pVbNjuM2DL77KQjPsaqgP0tyAR96KPoA7QsothILcezUkndm-vSFRTnZnV1MUfTEhOH3fSTN0HyBP0cPdz8P27TdoJ-W_voLuKcnvob5EiHM4P_a3AQp3Hwk4F0_4m8w-RQhjR587N3dw-vo_QRpW2dYZg9pWdIIryGN4CCF_krg4t0a4e5ihJBgmSEtmWB08xBpte54rdib1AwEj3C6dC_Mcyc83JeY_NpxSTXE7dS9LusQwW1DWLrbFkNfVcm_JUghTR6kYEQqqL-vsYYY_vadEPDqw2VMnWEMzmGauhdvvT8bpInJXZBGC6gPigLm5gDrB9gK587nqg9rP3k4u94DN4wI1kDblBiuhZQOYlqXq-9erGuNO8FrGNLYqWoKs4cbFxnHuUUrxefxEkRjsoxQMttPwzVm1aKKMPbz8BYskrbmX7nHZVsfNQvWEG7ZA4C9LQADvbt367LNQ9EJ85aeDcPCmx-Dm4_g6HtECoZI8WzZ-axP-shTfIUsz2ncTg9VXZ4SYqr7Mr3vkw210pIYCUo3-zAoU4zJTquI0aBaSQyDhjFiDKhWEbs7DWklNMyStsmGsyZ7OcMgzlXGcCEzBZcsM3KhsgAXJutxabM8Won-RmOcMohThUfpzKuURB0pUFeKPY3d3WLUnqLChJXZ098pja4ffRi41tiHi4BaWks4NyBtSzizINumWJ39inHCeQtqL3RPgIs8xorthTSgWIuJcku45MWa4i9xSiKuYcjTKORVLeo0HHU1wzyytei3EuOMzjhpkEca5JWlkVLrrIuWF3-JEw3iuEUerpCXt0dbcPRx9NZlALWPHGPZCv0cvd4OfPCPv0gZuNNywkgjgNtvOg1h7tZlwP2T12yj98lkUHOI4HDrHivo2CkoU1VnN3hcfgR3F4uUMtrECjdlWWjURGIpj4QL2kbCdXxuNxLdzec9T_K6ztua4H8z1qiwLgPZa2BUZn4bq3gPc-7E_o1STmWEnyWDZQ2XMHdHf7yLvlu29IznmUPs8ZphdR1vMTDMy5Y-UGAGuTMqUqqoitUYDpeN5ffYw56HpbLklj1Zq921VAOrv3uXOi6eWQ3rdoslTOzVQT3SGk73W6cZfFmmjtEGFS4Ccvco5ZKKIrI7ZUZzlTvwlDEfas8Lq8RKqpoIGmLy97hHfvHre8fjUXpZTgg81qR-5CjZD9r1vzG4yb9CfAKoonuHfc6g_vXDqxau3t9jHqjjDMgPmdYZ9BN2-be94nJRJHf1eFI8RxHcxYUZ3Dzgpw_o_3aOkMzzvmwwereWu-Rbxt-fN4rH1JK_f3erfAP5I7yl9-NgurmrB1f6jnoPGFwWyO8fWlf_AA"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVbBjus2DLz7KwjvsaohSrIkH3zooegHtD-g2EpsJLEDS37Z7dcXEpXk7eJhe2LCcGbIMcNk8_4CWvF3qTkIDHA49W_coxMebmuIfutRNhrCfujv6zYGcPs4r_11D_NQVdG_R4hzvHiQgjOpoP5n8nDzy7hf9isMl3U41xDmf30vBNz9fJpibziH43y59G_een80RBOiOxGNFlA_KAoYzQOsn2ArnDseq2HehouHoxs8oOFM8Ba6ttSgFlI6CHFbz75_s64z7gD3eYxTr6rLvHi4osg4REtRiu_rJYjWZBmhZI7flmvqqiMVYez35R1YIu3M_3JP6749Zxa8ZWj5E0DeFoCBwd36bd2XsejMyx5fhtHg7a_B7Vdw8AMhBSekeFl2POqDfvQpfkKW5zTth6eqLk-JMNVtvXyADwPUSktmJCjdpmVQpgSTk1Yxo0F1khkOLefMGFCdYjYlDesktNyyrs0BeZuzyKkIUWUMCpkpUPLMiEJlARQm66G0WZ6ipHyrqU4ZwqnCo3TmVUqSjhSkK0VqI6U7qkotKmpYmdR-ojS6fvowotbkw0lALa1liAak7RhyC7JrS9Q5rzgyxA5UGjQ1gCKvseJpkBYU76hRtAwllmhKvtQpSbiWE0-riFd1pNMi6WpOfeRoKW8l1RmdcdIQjzTEK4uRUuusSxFLvtSJlnBoiQcV8WL3sIVWn1ZvW0dQaeU4z1Ho1-oNdsTRP78iZeEO64EqjQC0n5yGeem3daT7490wQavTZnKoEQI4CPd5OT1O0OOmkExVHd3o6fgxul08NA1v2lDRpSwHrTGB2QYDQ9F0gaEOr-vGgrsmjqtncR7O7OTdFhh9N0NNCts6sjQDb2Tmt6EKt3nJTqR3TYONDPC75LBu82le-oc_3gXfr3t81WPmEKlec5qux44K52Xd4xcK6iA7o0LTqEaFapofKRvK52GA1IdtZOktZ7JWl7RUC5u_eRd7FK-uxm2_hlIm0nRQT00Nh9u11xx-rJeeNy0pnARk95oGZSOKSErKjEaVHXjJmC-z54NVamWj2gAaQvS3kCp_-O2jx_AYvRwnAj7OpH72KPkv7PqEoav8E-IbQBXcB6SdgfqPLz-bcPb-FvJywH2O02MdmzqDfiPH_kzd0wcQ3dkHiJOH11qBO7l5AbeM9OoLOj1GAl98JKwPg7t5uE_pr0HctwXWxUNc1zixzPOx7jB5t4GDtLSfGf9KGww3FwIZm22GdYG4ZvbJLWP4DPl7fo9lhABXd_bgiu-k94TBaYX8W9LU1X8"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +2 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbNjuM2DL77KQjPsaqgP0tyAR96KPoA7QsothILcWzXknd2-vSFRSXZmV3MoicmNL_vI2ma0gv8PXpY_Tzs036Dflr662_gnp74GuZLhDCD_2d3E6Rw85GAd_2Iz2DyKUIaPfjYu9XD6-j9BGnfZlhmD2lZ0givIY3gIIX-SuDi3RZhdTFCSLDMkJZMMLp5iLTaDrxW7KvUDASPcLp0L8xzJzysS0x-67ikGuJ-6l6XbYjg9iEs3W2Poa-q5L8mSCFNHqRgRCqov6-xhhj-9Z0Q8OrDZUydYQzOYZq6F2-9PxukicldkEYLqO8UBczNHawfYCucO5-rPmz95OHseg_cMCJYA21TYrgWUjqIaVuuvnuxrjXuBK9hSGOnqinMHm5cZBznFq0Un8dLEI3JMkLJbD8N15hViyrC2M_DW7BI2pqfco_Lvj1qFqwh3LIHAHtbAAZ6t3bbss9D0Qnznp4Nw8KbH4Obj-Doe0QKhkjxbNn5rE_6nqf4Blne07ifHqq6vCXEVOsyvR2TDbXSkhgJSjfHMChTjMlOq4jRoFpJDIOGMWIMqFYRezgNaSU0zJK2yYazJns5wyDOVcZwITMFlywzcqGyABcm63Fpszxaif5GY5wyiFOFR-nMq5REHSlQV4ojjcPdYtSRosKElTnSPyiNrh99GLjW2IeLgFpaSzg3IG1LOLMg26ZYnf2KccJ5C-oo9EiAizzGih2FNKBYi4lyS7jkxZriL3FKIq5hyNMo5FUt6jQcdTXDPLK16LcS44zOOGmQRxrklaWRUuusi5YXf4kTDeK4RR6ukJe397bg6OPobcsA6hg5xrIV-jl6vR344B-fSBm403LCSCOA23edhjB32zLg_slrttHHZDKoOURwuHXvK-i-U1Cmqs5u8Lj8CO4uFilltIkVbsqy0KiJxFIeCRe0jYTr-NxuJLqbz3ue5HWdtzXBbzPWqLAtAzlqYFRmfhuruIY5d-L4RymnMsKvksGyhUuYu3t_vIu-W_b0jOeZQxzxmmF1HW8xMMzLnj5QYAa5MypSqqiK1RjuLhvL89jDkYelsuSWPVmrPbRUA5tfvUsdF8-shm2_xRImjuqgHmkNp_XWaQZflqljtEGFi4DcPUq5pKKIHE6Z0VzlDjxlzIfa88IqsZKqJoKGmPwaj8gvfnvreLyXXpYTAu9rUj9ylOwH7XqHwa38DeITQBXdGxwzA_XvH45NuHq_xjwc9yM9vzBaZ9Av2LE_juzL7SC5q8frwXOswF1cmMHNA_76gP5_VwuSed6WHUbvtnLHeM_45_O-4TG15Nfv7h3vIH-Fr-ntfvm5uasHV_qOeg8YXBbIZwmtq_8A"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbNjuM2DL77KQjPsaqgP0tyAR96KPoA7QsothILcWzXknd2-vSFRSXZmV3MoicmNL_vI2ma0gv8PXpY_Tzs036Dflr662_gnp74GuZLhDCD_2d3E6Rw85GAd_2Iz2DyKUIaPfjYu9XD6-j9BGnfZlhmD2lZ0givIY3gIIX-SuDi3RZhdTFCSLDMkJZMMLp5iLTaDrxW7KvUDASPcLp0L8xzJzysS0x-67ikGuJ-6l6XbYjg9iEs3W2Poa-q5L8mSCFNHqRgRCqov6-xhhj-9Z0Q8OrDZUydYQzOYZq6F2-9PxukicldkEYLqO8UBczNHawfYCucO5-rPmz95OHseg_cMCJYA21TYrgWUjqIaVuuvnuxrjXuBK9hSGOnqinMHm5cZBznFq0Un8dLEI3JMkLJbD8N15hViyrC2M_DW7BI2pqfco_Lvj1qFqwh3LIHAHtbAAZ6t3bbss9D0Qnznp4Nw8KbH4Obj-Doe0QKhkjxbNn5rE_6nqf4Blne07ifHqq6vCXEVOsyvR2TDbXSkhgJSjfHMChTjMlOq4jRoFpJDIOGMWIMqFYRezgNaSU0zJK2yYazJns5wyDOVcZwITMFlywzcqGyABcm63Fpszxaif5GY5wyiFOFR-nMq5REHSlQV4ojjcPdYtSRosKElTnSPyiNrh99GLjW2IeLgFpaSzg3IG1LOLMg26ZYnf2KccJ5C-oo9EiAizzGih2FNKBYi4lyS7jkxZriL3FKIq5hyNMo5FUt6jQcdTXDPLK16LcS44zOOGmQRxrklaWRUuusi5YXf4kTDeK4RR6ukJe397bg6OPobcsA6hg5xrIV-jl6vR344B-fSBm403LCSCOA23edhjB32zLg_slrttHHZDKoOURwuHXvK-i-U1Cmqs5u8Lj8CO4uFilltIkVbsqy0KiJxFIeCRe0jYTr-NxuJLqbz3ue5HWdtzXBbzPWqLAtAzlqYFRmfhuruIY5d-L4RymnMsKvksGyhUuYu3t_vIu-W_b0jOeZQxzxmmF1HW8xMMzLnj5QYAa5MypSqqiK1RjuLhvL89jDkYelsuSWPVmrPbRUA5tfvUsdF8-shm2_xRImjuqgHmkNp_XWaQZflqljtEGFi4DcPUq5pKKIHE6Z0VzlDjxlzIfa88IqsZKqJoKGmPwaj8gvfnvreLyXXpYTAu9rUj9ylOwH7XqHwa38DeITQBXdGxwzA_XvH45NuHq_xjwc9yM9vzBaZ9Av2LE_juzL7SC5q8frwXOswF1cmMHNA_76gP5_VwuSed6WHUbvtnLHeM_45_O-4TG15Nfv7h3vIH-Fr-ntfvm5uasHV_qOeg8YXBbIZwmtq_8A"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- spin rod 0.8s..1.3s -18 origin=470,100 ease=out
- spin rod 1.3s..2.3s 36 swing=19 ease=inout origin=470,100
+ spin rod 0.8s..1.3s -30 origin=470,100 ease=out
+ spin rod 1.3s..2.3s 60 swing=19 ease=inout origin=470,100
+ spin minute 16s..20.3s 30 ease=inout origin=170,205

GPT-6.2 Sol
- # The pendulum clock: a pendulum swings in equal times, each swing lets the escape wheel turn one tooth with a tick, gears pass it on to the hands.
- spin rod 0.8s..1.3s -18 origin=470,100 ease=out
- spin rod 1.3s..2.3s 36 swing=19 ease=inout origin=470,100
+ spin rod 0.8s..1.3s -30 origin=470,100 ease=out
+ spin rod 1.3s..2.3s 60 swing=19 ease=inout origin=470,100

Gemini 3.8 Flash
- spin rod 0.8s..1.3s -18 origin=470,100 ease=out
- spin rod 1.3s..2.3s 36 swing=19 ease=inout origin=470,100
+ spin rod 0.8s..1.3s -30 origin=470,100 ease=out
+ spin rod 1.3s..2.3s 60 swing=19 ease=inout origin=470,100

Qwen 3.8 Flash
- spin rod 0.8s..1.3s -18 origin=470,100 ease=out
- spin rod 1.3s..2.3s 36 swing=19 ease=inout origin=470,100
+ spin rod 0.8s..1.3s -30 origin=470,100 ease=out
+ spin rod 1.3s..2.3s 60 swing=19 ease=inout origin=470,100
```

</details>

### van-wait

> Make the van wait one second longer at the school; everything after that happens one second later.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FtSARUoghTuorsge0qiLNWKeEHy2tf9-kKkbBjXiZONKHLOmRnOg3ODL7PFaNflwfoneHeO9ncYPJgNqzUPNiAmwMlFgsmtq3vMR96ZccdvI5YYMDi_WR9gthEhulNAdBi9O8HgZPxgV5gIa4YZszsHWxXe2hVa0ovQFKytVEB_191Qywy3OLkQre8YRzj33aPzYyiKaC8RcYmrheCUCInyrfslwvKf7TjHo13u5tjVlGJa1rW7sY21U53VhGjushrNUaYLHkxWPzP1C7PhxkxT4e0Qcc_AG0qYpGCKXjSF7_SBY5IzYQ4cTzjOFFhNL80PcQItJUxQMEEv-_oGdzJxzhEv_9EUvKW45ZTiE5d5xxUFr49VUnxlapcqCsazhDEKQfN6KyXFJ3mcyiZZzqum-MrFLm0ouKZQNPOVyOutammJEL27t90N74VRCo_LGOeOHV5vbrP41y1bl-oj3zJFGFwTrjWEvMgGvpPHNWWvTC1yYsYVUhCu9FVW-HMqTFubvlgGt8GAM032SMzum81AwV-8O6BJrVkzljcoe3Nv_dN7inuImpKG_1xvv0JSRRqNMgyzc-v31cJsw-x8F6LxMdsYoJgkrFU_NzKsCcu5QLkuvTc_9D7BN6hGEdZQlPTACfm2HaZpZFoflDVxOJUoc7-GawtDM7LRFie3PqX3ofzINPnYotk_-6_Yvy3247Y8SKLpx6kpismMNrcuyZ1HQ1XRSoUi9fbRjrKqA6n3D2OVCoTJigXCdFWHoxpI6nGSM0hyxMkREjK6zZZFfqWSi7LSoarqSgfsLdSlFoquE-ID4tlvsCbYbtncOb6mtVUTqoqxSl7xVP0uj_Fkj13T6vZ9mqr4TtNXfl4xBrc6D4O6agKOfP9xJBEn705dLp0D2CPF8BeQA1Kc30XmLG3J-OvkoKSEEU5EWYTpkn07uVPaZPsvuwR_2aWchvMw2BCKIpgn7NWA8nN6yb85vy3bHUmj5nvDCI9LnBFnb-0xX0JVJjW_0UoElH_HN-OKpJAu210aRclOHlsHs05l9tfiQ0wzLFvPpXZA8pX2qbMlYS7AZ2EOyJ_bmGRHVT4LcxF_ee3x8-SyI3o7OW-xnrdhrsrifw"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-before.jpg" width="200" alt="van-wait: before"></a><br>[`delivery-route.reel`](../evals/edit-bases/delivery-route.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FOPAipQBCncRXdB9pREXalWRIHk9b3u1xciZcO4TpxsRJFzzsxwHpw7fJkMBrPMj8Y9wdlzML9D41GvWIx-NB4hAjYbCEa7LPaSjpzVw45fB8zBo7duNc5DrwN8sJtHsBic3aCxadebBTrA6H7CZM_eFJkzZkEp6VWUFKwplEd3au-oYZobbNYH41rG4c9de7Fu8FkWzDUgzGExEJwSIZG_dT-Hn_8zLee4mPk0hbaiFOO8LO2dqY0Zq6TGB31KakqOPF7wYLLqmVm-MGuu9ThmzvQBDwy8poRJCqbotaRwbXngmORM6APHI44zBVbRa_1DnEBDCRMUTNDrvr7BbTpMKeL5PyUFbyjuOaX4xGXacUXBq2OVFF-Z2qWKgvEkYYxC0LTeS0nxSR6nso6W01pSfOVil9YUvKRQNPGVSOu9amgOH5x9MO0d74RWCpd5CFPLDq9Xuxr8a-e1jfWRbhkjDF4SXpYQ8ipruFYe15Sd0pVIiRkWSEG4Km-ywp9ToZtKd9nc2xUanJVkj8Rkv5kEFPzFuwMa1eolYXmNvNMPxj29p7iDqCip-c_1dgskVaQukft-snb5vlrotZ-sa33QLiQbPRSThDXq50b6JWI5F8iXuXP6h95H-ApVK8JqipweOCHftsM4DqwsD8oSOZxK5Klf_a2Fvh7YYLLNLk_xfcg_spJ8bFDvn_1X7N8G-3GTHyRRd8NYZ9moB5Nal6TOo74oaKF8Fnv7aEdZVJ5U-4exQnnCVME8YfvJUQ0k9jhJGSQp4uQICRnsavIsvVLRRVmUviiqovTYW6iNLRRsK8QHhLNbYbQ37bzac3hNa4raFwVjhbzhqepdHhPRHlM3tKp5n1YWfKfd-nnD6O1iHTSqovY48v3HkURszm5tKp0D2CHG8BeQPWKc30WmLK3R-OvkIKeEEU5Envnxmnzb7BY3yf7LLsJfdjGn_tz3xvss8_oJezUg_xxf8m_WrfN6InHUfG8Y4TKHCWFyxhzzxRd5VPMbLYRH_nd4M65IDOm8nuIoinbS2DqYqcz-mp0PcYYl66nUDki60j511ihMBfgsTAH5cx2i7KjKZ2HS_uW1x8-TywzozGidwXJe-6nIs_8B"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>not landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FOPAipQBCncRXdB9pREXalWRIHk9b3u1xciZcO4TpxsRJFzzsxwHhxnzIJS0qsoKVhTKI_u1N5RwzQ32KwPxrWMw5-79mLd4LM7fJkMBrPMj8Y9wdlzML9D41GvWIx-NB4hAjYbCEa7LPaSjpzVw45fB8zBo7duNc5DrwN8sJtHsBic3aCxadebBTrA6H7CZM_eFFkWzDUgzGExEJwSIZG_dSaHn_8zLee4mPk0hbaiFOO8LO2dqY0Zq6TGB31KakqOPLp7MFn1zCxfmDXXehwzZ_qABwZeU8IkBVP0WlK4tjxwTHIm9IHjEceZAqvotf4hTqChhAkKJuh1X9_gNh2mFL_8n5KCNxT3nFJ84jLtuKLg1bFKiq9M7VJFwXiSMEYhaFrvpaT4JI9TWUfLaS0pvnKxS2sKXlIomvhKpPVeNTSHD84-mPaOd0Irhcs8hKllh9erXQ3-tfPaxmynW8YIg5eElyWEvMoarpXHNWWndCVSYoYFUhCuypus8OdU6KbSXTb3doUGZyXZIzHZbyYBBX_x7oBGtXpJWF4j7_SDcU_vKe4gKkpq_nO93QJJFalL5L6frF2-rxZ67SfrWh-0C8lGD8UkYY36uZF-iVjOBfJl7pz-ofcRvkLVirCaIqcHTsi37TCOAyvLg7JEDqcSeeo-f2uhrwc2mGyzy1Ps9vwjK8nHBvX-2X_F_m2wHzf5QRJ1N4x1lo16MKl1Seo86ouCFspn8Vk52lEWlSfV_mGsUJ4wVTBP2H5yVAOJPU5SBkmKODlCQga7mjxLb050URalL4qqKD32FmpjCwXbCvEB4exWGO1NO6_2HF7TmqL2RcFYIW94qnqXx0S0x9QNrWrep5UF32m3ft4wertYB42qqD2OfP9xJBGbs1ubSucAdogx_AVkjxjnd5EpS2s0_jo5yClhhBORZ368Jt82u8VNsv-yi_CXXcypP_e98T7LvH7CXg3IP8eX_Jt167yeSBwc3xstuMxhQpicMce08EUe1fxGC-GR_x3eDB8SQzqvpzhYop00hA5mKrO_ZudDnEjJeiq1A5KutE-dNQpTAT4LU0D-XIcoO6ryWZi0f3nt8fPkMgM6M1pnsJzXfiry7H8"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FOPAipQBCncRXdB9pREXalWRIHk9b3u1xciZcO4TpxsRJFzzsxwHpw7fJkMBrPMj8Y9wdlzML9D41GvWIx-NB4hAjYbCEa7LPaSjpzVw45fB8zBo7duNc5DrwN8sJtHsBic3aCxadebBTrA6H7CZM_eFJkzZkEp6VWUFKwplEd3au-oYZobbNYH41rG4c9de7Fu8FkWzDUgzGExEJwSIZG_dT-Hn_8zLee4mPk0hbaiFOO8LO2dqY0Zq6TGB31KakqOPF7wYLLqmVm-MGuu9ThmzvQBDwy8poRJCqbotaRwbXngmORM6APHI44zBVbRa_1DnEBDCRMUTNDrvr7BbTpMKeL5PyUFbyjuOaX4xGXacUXBq2OVFF-Z2qWKgvEkYYxC0LTeS0nxSR6nso6W01pSfOVil9YUvKRQNPGVSOu9amgOH5x9MO0d74RWCpd5CFPLDq9Xuxr8a-e1jfWRbhkjDF4SXpYQ8ipruFYe15Sd0pVIiRkWSEG4Km-ywp9ToZtKd9nc2xUanJVkj8Rkv5kEFPzFuwMa1eolYXmNvNMPxj29p7iDqCip-c_1dgskVaQukft-snb5vlrotZ-sa33QLiQbPRSThDXq50b6JWI5F8iXuXP6h95H-ApVK8JqipweOCHftsM4DqwsD8oSOZxK5Klf_a2Fvh7YYLLNLk_xfcg_spJ8bFDvn_1X7N8G-3GTHyRRd8NYZ9moB5Nal6TOo74oaKF8Fnv7aEdZVJ5U-4exQnnCVME8YfvJUQ0k9jhJGSQp4uQICRnsavIsvVLRRVmUviiqovTYW6iNLRRsK8QHhLNbYbQ37bzac3hNa4raFwVjhbzhqepdHhPRHlM3tKp5n1YWfKfd-nnD6O1iHTSqovY48v3HkURszm5tKp0D2CHG8BeQPWKc30WmLK3R-OvkIKeEEU5Envnxmnzb7BY3yf7LLsJfdjGn_tz3xvss8_oJezUg_xxf8m_WrfN6InHUfG8Y4TKHCWFyxhzzxRd5VPMbLYRH_nd4M65IDOm8nuIoinbS2DqYqcz-mp0PcYYl66nUDki60j511ihMBfgsTAH5cx2i7KjKZ2HS_uW1x8-TywzozGidwXJe-6nIs_8B"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>not landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FOPAipQBCncRXdB9pREXalWRIHk9b3u1xciZcO4TpxsRJFzzsxwHpw7fJkMBrPMj8Y9wdlzML9D41GvWIx-NB4hAjYbCEa7LPaSjpzVw45fB8zBo7duNc5DrwN8sJtHsBic3aCxadebBTrA6H7CZM_eFJkzZkEp6VWUFKwplEd3au-oYZobbNYH41rG4c9de7Fu8FkWzDUgzGExEJwSIZG_dT-Hn_8zLee4mPk0hbaiFOO8LO2dqY0Zq6TGB31KakqOPF7wYLLqmVm-MGuu9ThmzvQBDwy8poRJCqbotaRwbXngmORM6APHI44zBVbRa_1DnEBDCRMUTNDrvr7BbTpMKeL5PyUFbyjuOaX4xGXacUXBq2OVFF-Z2qWKgvEkYYxC0LTeS0nxSR6nso6W01pSfOVil9YUvKRQNPGVSOu9amgOH5x9MO0d74RWCpd5CFPLDq9Xuxr8a-e1jfWRbhkjDF4SXpYQ8ipruFYe15Sd0pVIiRkWSEG4Km-ywp9ToZtKd9nc2xUanJVkj8Rkv5kEFPzFuwMa1eolYXmNvNMPxj29p7iDqCip-c_1dgskVaQukft-snb5vlrotZ-sa33QLiQbPRSThDXq50b6JWI5F8iXuXP6h95H-ApVK8JqipweOCHftsM4DqwsD8oSOZxK5Klf_a2Fvh7YYLLNLk_xfcg_spJ8bFDvn_1X7N8G-3GTHyRRd8NYZ9moB5Nal6TOo74oaKF8Fnv7aEdZVJ5U-4exQnnCVME8YfvJUQ0k9jhJGSQp4uQICRnsavIsvVLRRVmUviiqovTYW6iNLRRsK8QHhLNbYbQ37bzac3hNa4raFwVjhbzhqepdHhPRHlM3tKp5n1YWfKfd-nnD6O1iHTSqovY48v3HkURszm5tKp0D2CHG8BeQPWKc30WmLK3R-OvkIKeEEU5Envnxmnzb7BY3yf7LLsJfdjGn_tz3xvss8_oJezUg_xxf8m_WrfN6InHUfG8Y4TKHCWFyxhzzxRd5VPMbLYRH_nd4M65IDOm8nuIoinbS2DqYqcz-mp0PcYYl66nUDki60j511ihMBfgsTAH5cx2i7KjKZ2HS_uW1x8-TywzozGidwXJe-6nIs_8B"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>not landed · +9 −9 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ words stage 4.7s,7.7s,11.5s,15.1s,17.7s "depot,route,bakery,school,library,done"
+ follow van 13.6s..15s path=road to=79% turn ease=inout
+ follow van 16.2s..17.6s path=road turn ease=inout
+ color c 15.1s #8a97ab>#ffd166 prop=stroke
+ words n 7.8s,11.5s,15.1s "0,1,2,3"
+ sfx 15.1s pop
+ sfx 17.7s success
+ say 15.1s "And the library."
+ say 17.7s "Three parcels delivered before lunch."

GPT-6.2 Sol
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ words stage 4.7s,7.7s,11.5s,15.1s,17.7s "depot,route,bakery,school,library,done"
+ follow van 13.6s..15s path=road to=79% turn ease=inout
+ follow van 16.2s..17.6s path=road turn ease=inout
+ color c 15.1s #8a97ab>#ffd166 prop=stroke
+ words n 7.8s,11.5s,15.1s "0,1,2,3"
+ sfx 15.1s pop
+ sfx 17.7s success
+ say 15.1s "And the library."
+ say 17.7s "Three parcels delivered before lunch."

Gemini 3.8 Flash
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ words stage 4.7s,7.7s,11.5s,15.1s,17.7s "depot,route,bakery,school,library,done"
+ follow van 13.6s..15s path=road to=79% turn ease=inout
+ follow van 16.2s..17.6s path=road turn ease=inout
+ color c 15.1s #8a97ab>#ffd166 prop=stroke
+ words n 7.8s,11.5s,15.1s "0,1,2,3"
+ sfx 15.1s pop
+ sfx 17.7s success
+ say 15.1s "And the library."
+ say 17.7s "Three parcels delivered before lunch."

Qwen 3.8 Flash
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ words stage 4.7s,7.7s,11.5s,15.1s,17.7s "depot,route,bakery,school,library,done"
+ follow van 13.6s..15s path=road to=79% turn ease=inout
+ follow van 16.2s..17.6s path=road turn ease=inout
+ color c 15.1s #8a97ab>#ffd166 prop=stroke
+ words n 7.8s,11.5s,15.1s "0,1,2,3"
+ sfx 15.1s pop
+ sfx 17.7s success
+ say 15.1s "And the library."
+ say 17.7s "Three parcels delivered before lunch."
```

</details>

### throw-no60

> Remove the 60° throw: its arc, the ball's flight on it, and every mention of sixty in the labels and narration.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVLjuM2EN3rFAX1MhyCP8nSBFpkk6yyCDAXoKXSB2GLBkm32jlVn2FOFpCU3bbTi6xos-q9evWh6gV-zM5uoNcBeh36-TuEGcHrV4SQLQEkI1Cz5KMqGHByiP5XcKgNnLTTR2u0J-AtyOxVMzDxDHbCMKO7QieLHsazCzP6QAuHaKBW7F3WDHhLKw_HqXthyLVAOFkf0HW8oTX487HbrBt8UQR8DxCWYBCkYEQqKJ9SKMEv_2AnBGy4THPoDozBuBjTvWCDOB4yhw96yhy1gPKaxw7mhyu4voEbofU4Fg77AJOz53UARkTbpBTU7iSlamRfLL1dcwHRQc2IqGs4e3SZvRLgg7N_Y_fSNwMfsDjpMIOWDMo_WwaiZfCXaBitgDcM1IHHq_IGUqjlOMK2DGHuRI682hVh0H7uKlLvfPV_-b6pL_iOqun_D5-q7vgkZ3BgUEn2SDaOA6_rnUx-RWaWFeGVRx1ENCqdktVPNbnKyd0yHFStiOQHKCX7-bHP2c-Pa8P2SFewXvvZug7XYQ8notIULp734R4EX8MJqCpBRMOgVNXPj--3sX2Ot6P3eD5oF3L3p1gWwlsG2jm7fRvstmasUrfY7TiwcSz6xfUG4aiNgTYOFYPmxt_o6licrLlkIig5i4kcgHN1dwrgQiVo-t82-ykh-beyfGCEZe1ivKIY9YD5RZH8JpinlNHKF-nJ7Q9F0caTA1WecEZbT3hFa__5bsjk9NsSLiQ2h8TGkFi3shic3tJkc1p5SiWVvhitMXbL6X5eQxyyLrqGs1sLP74nI2yztX6GN2s6RlWWOyU9lFZU-GJe0s0h_k7WV04Mh0PyaOJtTsRw4JIKnyeIPI7RLjR-iWJ-lHJJ-ZPUO8Mutr4XG83PajOrqiDVi1J-oPUT651hZ1XVHWuq81c1eBXECEi4BG99BiQif-579L4ovL5AbObtM5mikpT4EmA0C3pYVtDQn90bQq-NwQH07ctOy8TxC4stKv_IbYbT2RgfCdJYx52xzdYgbPryCPhx3SJhXly4XNfHTUBcFB5mdPiI-y2AX94_AZ9i52Wa0RE4nq_oJSt4Q3fJq8ufbHik-93G4OPyhjfCh20EdgRtDC2LfwE"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-before.jpg" width="200" alt="throw-no60: before"></a><br>[`projectile.reel`](../evals/edit-bases/projectile.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVRLjts4EN3rFAX1MgzBn34ZaJusshggF6CloiQMWzRIutWeU-UMOVlASnbsRlaUq-p9WCzXC_yYvdtAryMMOg7zF4gzQtCvCHHPRJAs51UFI04eMfwDHrWFs_b65KwOBIJL6clhAHPxccYQaeERLdSKvcuaAe9oFeA09S8MuRYIZxci-p63tIZwOfWb82MoiojvEeISLYIUjEgF5QeLJYTlf-yFgA2XaY59wxiYxdr-BVtE0-wcIepp56gFlDevB5g3N3B9B7dCa2MKj0OEybvLOgIjomvzFdRRJKVq5VAsg1v3BqGHmhFR13AJ6Hf2SkCI3v2H_cvQjnzE4qzjDFoyKL93DETH4F_RMloBbxmohqdQeQcp1NIY2JYxzr3YlVe3Iow6zH1F6oNPVQ98kjNoGFSSPZMZM_K6Psjk38jssiK88uSDiFblU7L6wx1udvbuWg6qVkTyBkrJfv289fUQuGH0OszO97iOh4pIBrNKOh9VnnzeVARUlSCiZVCq6tfPL_fp-qh3oA-9ELWP-yNNqRuEdwy09277PLpt3bFK3bU7MzJjimHxg0U4aWuhS2_PoL3zt7o6FWdnrzsRlJylizTAuXo4BXChMjT_7trjlJDrO1k-McKy9kmvKIwecR98so8uC5QyWoUi_zOOeVa0DaShKhDOaBf-DDaZvH5b4pWk1yCpWWUxer3lqeO0CpRKKkNhnLVu2-_4JwxpoPpUGi9-LYJ5z0nYZufCDG_O9oyq3eOUTVBaURGKecmRJn3n7CsnlkOTK9oU3U2oCnhF60Apb2j9wcZD4jCiqgcjKf1XJ6-CWAEZl-Fd2AGZKFyGAUMoiqCvkPp4XyRZleSFskQwdsEAywoahot_Qxi0tTiCvu83WmaOTyw1qvy29xnOF2tDIsgTlbbmNjuLsOnrM-DHbY_GefHxeluidwNWr2OAGT0-4766VG2WN7xBnhcsOAPaWloWvwE"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVRLjts4EN3rFAX1MgzBn34ZaJusshggF6CloiQMWzRIutWeU-UMOVlASnbsRlaUWfU-VSyXR7RQK_Yuawa8o1WA09S_MORaIJxdiOh73tIawuXUb86PoXiBH7N3G-h1hEHHYf4CcUYI-hUh7pEIkuW4qmDEySOGf8CjtnDWXp-c1YFAcCk8OQxgLj7OGCItiojvEeISLYIUjEgF5Qe5EsLyP_ZCwIbLNMe-YQzMYm3_gi2iaXaOEPW0c9QCypvuAebNDVzfwa3Q2pjC4xBh8u6yjsCI6NrcH3UkSalaORTL4Na9WPRQMyLqGi4B_c5eCQjRu_-wfxnakY9YnHWcQUsG5feOgegY_CtaRivgLQPV8HRV3kEKtTQGtmWMcy925dWtCKMOc1-R-uBT1QOf5AwaBpVkz2TGjLyuDzL5NzK7rAivPPkgolX5lKz-UMPNzt5dy0HVikjeQCnZr5-3vh4CN4xeh9n5HtfxUBHJYFZJ56PKk8-bioCqEkS0DEpV_fr55T4pH_UO9KEXovZxf6QpdYPwjoH23m2fR7etO1apu3ZnRmZMMSx-sAgnbS106e0ZtHf-Vlen4uzsdSeCkrNUSAOcq4dTABcqQ_Pvrj1OCTm_k-UTIyxrn_SKwugR98En--iyQCmjVSjy3-6YZ0XbQBqqAuEVrcOfwSaT129LvJL0GiQ1qyxGr7c8dZxWgVJJZSiMs9Zte41_riENVJ9S48WvRTDvOQjb7FyY4c3ZnlG1e5yyCUorKkIxL_mmSd85-sqJ5dDkjDbd7iZUBdkwpbyh9QcbD4HDiKoejORC_-bkVRArIOMyvAs7IBOFyzBgCEUR9BVSH--LJKuSvFCWCMYuGGBZQcNw8W8Ig7YWR9D3XUXLzPGJpUaV3_Y-w_libUgEeaLSBtxmZxE2fX0G_LjtxDgvPl5vC_FuwOp1DDCjx2fcV5eyzfKGN8jzsgRnQFtLy-I3"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVRLjts4EN3rFAX1MgzBn34ZaJusshggF6CloiQMWzRIutWeU-UMOVlASnbsRlaUWfU-VSzXC_yYvdtAryMMOg7zF4gzQtCvCHGPRJAsx1UFI04eMfwDHrWFs_b65KwOJMUmhwHMxccZQ6SFR7RQK_Yuawa8o1WA09S_MORaIJxdiOh73tIawuXUb86PoSgivkeIS7QIUjAiFZQf_JUQlv-xFwI2XKY59g1jYBZr-xdsEU2zc4Sop52jFlDejB5g3tzA9R3cCq2NKTwOESbvLusIjIiuzSWoI0lK1cqhWAa37t1BDzUjoq7hEtDv7JWAEL37D_uXoR35iMVZxxm0ZFB-7xiIjsG_omW0At4yUA1PV-UdpFBLY2Bbxjj3Ylde3Yow6jD3FakPPlU98EnOoGFQSfZMZszI6_ogk38js8uK8MqTDyJalU_J6g813Ozs3bUcVK2I5A2Ukv36eevrIXDD6HWYne9xHQ8VkQxmlXQ-qjz5vKkIqCpBRMugVNWvn1_u0_VR70AfeiFqH_dHmlI3CO8YaO_d9nl027pjlbprd2ZkxhTD4geLcNLWQpfenkF75291dSrOzl53Iig5S4U0wLl6OAVwoTI0_-7a45SQ8ztZPjHCsvZJryiMHnEffLKPLguUMlqFIv8zjnlWtA2koSoQXtE6_BlsMnn9tsQrSa9BUrPKYvR6y1PHaRUolVSGwjhr3bbX-Oca0kD1KTVe_FoE856DsM3OhRnenO0ZVbvHKZugtKIiFPOSb5r0naOvnFgOTc5o0-1uQlWQDVPKG1p_sPEQOIyo6sFILvRvTl4FsQIyLsO7sAMyUbgMA4ZQFEFfIfXxvkiyKskLZYlg7IIBlhU0DBf_hjBoa3EEfV9utMwcn1hqVPlt7zOcL9aGRJAnKq3MbXYWYdPXZ8CP2xKN8-Lj9bZB7wasXscAM3p8xn11Kdssb3iDPC9YcAa0tbQsfgM"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −9 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Throw and catch: the same throw at 30, 60 and 45 degrees; real parabolas, so 30 and 60 land together and 45 goes furthest.
- path a60 "M90 290 Q280.5 -40 471 290" stroke=#b48cff width=2 fill=none dash=5,6
- text l1 464,317 "30° and 60°" size=13 fill=#c8d1de anchor=end
- words stage 4.8s,7.4s,10.9s,15.6s "parabola,gravity,30°,60°,45°"
- words l1 13.2s "30°,30° and 60°"
- draw a60 10.9s..13.1s
- follow ball 10.9s..13.1s path=a60 turn
- sfx 10.9s whoosh vol=0.4
- say +0.3s "At sixty degrees it flies higher, but lands in the very same spot."
+ # Throw and catch: the same throw at 30 and 45 degrees; real parabolas, so 45 goes furthest.
+ text l1 464,317 "30°" size=13 fill=#c8d1de anchor=end
+ words stage 4.8s,7.4s,10.9s "parabola,gravity,30°,45°"

GPT-6.2 Sol
- # Throw and catch: the same throw at 30, 60 and 45 degrees; real parabolas, so 30 and 60 land together and 45 goes furthest.
- path a60 "M90 290 Q280.5 -40 471 290" stroke=#b48cff width=2 fill=none dash=5,6
- text l1 464,317 "30° and 60°" size=13 fill=#c8d1de anchor=end
- words stage 4.8s,7.4s,10.9s,15.6s "parabola,gravity,30°,60°,45°"
- words l1 13.2s "30°,30° and 60°"
- draw a60 10.9s..13.1s
- follow ball 10.9s..13.1s path=a60 turn
- sfx 10.9s whoosh vol=0.4
- say +0.3s "At sixty degrees it flies higher, but lands in the very same spot."
+ # Throw and catch: the same throw at 30 and 45 degrees; real parabolas, so 45 goes furthest.
+ text l1 464,317 "30°" size=13 fill=#c8d1de anchor=end
+ words stage 4.8s,7.4s,15.6s "parabola,gravity,30°,45°"

Gemini 3.8 Flash
- # Throw and catch: the same throw at 30, 60 and 45 degrees; real parabolas, so 30 and 60 land together and 45 goes furthest.
- path a60 "M90 290 Q280.5 -40 471 290" stroke=#b48cff width=2 fill=none dash=5,6
- text l1 464,317 "30° and 60°" size=13 fill=#c8d1de anchor=end
- words stage 4.8s,7.4s,10.9s,15.6s "parabola,gravity,30°,60°,45°"
- words l1 13.2s "30°,30° and 60°"
- draw a60 10.9s..13.1s
- follow ball 10.9s..13.1s path=a60 turn
- sfx 10.9s whoosh vol=0.4
- say +0.3s "At sixty degrees it flies higher, but lands in the very same spot."
+ # Throw and catch: the same throw at 30 and 45 degrees; real parabolas, 45 goes furthest.
+ text l1 464,317 "30°" size=13 fill=#c8d1de anchor=end
+ words stage 4.8s,7.4s,15.6s "parabola,gravity,30°,45°"
```

</details>

### heart-100

> Make the heart beat faster, 100 beats a minute: the squeeze, the drum and the counter should all match.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9k-M2DO31KzDaMjwOSX3RN6PiZidFiuvSJB0lQRazsqiI1Hp9vz7DD3nPe7NdGsuk8B4eAAF4gj8nhAnV5jpU7isoWPfLCm5SDuy_O-IPtKCWATac1RtaAt1szACb2ZcB3IQw78s5mvhTZ4YbAQUXs2hnNnCb6pGAJ7f-Wi-7Q5ptiDPUJXsragZC0MpCd26fGHIlEFZjHW6tYGD3rr2abbCg9kGb9rJb3WeZwzcHTrsZoRCMFCXkD3HkYPUPbIWAK-rz5NqGMRj1PLdPKBHHJjJYp86RoRaQ-8ATkDcHsL4DpVBqHLNVuSk6gvy7YAxExeCZCwb-4J-8YMDrCriQ8MxlDVw08WWZjKoKnu8XvIwGRUIIGSn8M_AnH3_nRwRVKcshRtCtF29A-IlBzo6w5a9hj-MYEStuASG4gPwoyBG2uFsPp-GU9Xrr56PCZcOI11XKaLSYBcG6zbxg-1SiKsYRrnpwU1vAoOzUlqQ-GPxXEQhE-QlBDOpXgqB5nqGqvfcS8iDm0FslvadxYOMIaukns7XWqc2l_ESkKEvIvYiPwHHsiq54BCbNigfFUkCdjGOQ9_cipqSRnxh0kYCf3hlS6Q6DyCCk_GgQPrLQOpB_9x1yqmEqGMw1fKn9bw2ThLmCL0Xpj5UIBy5hEv-rVX4vUIXIpLoX6L2C_xi9tHEc9GqN_7JsVAPGDiWxy5illNHKZrGdU-vRkyXSEs5pbQkvKbeEN34ahG4kvpdJqDgJgyVNFbIph3lmezWnpgdGi-DgZIFRygGVxbZT_QuYTZ_10qYueQB595SWtLDAPVhKsFe9nNuyjgR6Mbv7yDBs-8UmrBAenL_Q3Ldi21TwauaW0TomIEqfZ6I4UQKkpVTS0mZ21QukOyospZxRYcEPww1XVK5tooBZL6i2Q0FqwcgdEtLNpOOkExAySCkXifx-633ygsoH9uozdlH6-NQ1fXyhIpTy2pfkJ0hSsF6IHyehYpTyhkqb9WZf4lziTZR08mBGaVNlmVU3YKG-f5l9S2XQNq0dAqrzCfeLxPcpmBFu3m7U1tE8oH9jIeN_vK8n4u2X9wWlzspndxniv0fc76qfwjYCi8tg0zZz02b28_TTPnMGVt2_wL6CebudcSEPNGndLeDlqvdleJ1MGnePbr-lUI-16HNsAV9xu0U1yufArvoFPwAdbGgdiRvZZypkyOIrLu4Go37Fj8s1z_4D"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-before.jpg" width="200" alt="heart-100: before"></a><br>[`heartbeat.reel`](../evals/edit-bases/heartbeat.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9k-M2DO31KzDaMjwOSX2YzoyKzE6KFNelSTpKgixmZVEhqfPu_foMP-Q97812aSyTwnt4AATgCf6cEWZU1veo_K-gYNuvG_hZeXD_7ojf0YFaR7C4qFd0BPrFmBGs2dcR_Iyw7OslmYRTb8Y3AgquZtXeWPBWDUggkLtwrdfdIy0s4gJtzV6rloEQtHHQX7onhlwJhM04j7YTDNzedzdjRwdqH7XprrvTQ1F4fPXgtV8QKsFIVUP5EEcJTn_HTgi4ob7MvjsxBpNelu4JJeJ0SgzOq0tiaAWUIfAM5KcD2N6BUig1TcWm_JwcQflVMAaiYfDMBYNwCE9eMeBtA1xIeOayBS5O6WWdjZoGnu8XvE4GVUYImSjCM_JnH3-XRwRNLesxRdBv12BA-JlByY6w5c9hT9OUEBvaiBBcQHkU5Ahb3K3H83guBm2H5ahwfWIk6KplMlrNiuC8NS_YPdWoqmmCmx793FUwKjd3NWkPhvBVRAJRf0KQgvqZIGpeFmja4L2GMoo59DZZ73ka2TSBWofZ2M55ZX3OT0KKuoYyiPgInKa-6qtHYNaseFQsBbTZOAV5fy9SSk7yE4M-EfDzO0Mu3WGQGISUHw3iRxZbB8qvoUPOLcwVg6WFL234bWGWsDTwparDsRHxwCXM4n-1Ku8FahCZVPcCvVfwH6PXLo2DQW3pX1FMasTUoSR1GXOUMtq4IrVzbj16dkQ6wjltHeE15Y7wU5gGsRtJ6GUSK07iYMlThVjlsSzcoJbc9MBoFR2cHTBKOaBy2PVqeAFj9UWvXe6SB1BwT6kQtHLAA1pKcDe9Xro2M-jV7P4jxWj3q3sAly-0DL3Yccbgm1k6RtuUgiR-WYjiRAmQjlJJa1e4Ta-Q76hwlHJGhYMwDi1uqHx3SgoWvaKyh4TchIk7pqRfSM9JLyDmkFIuMvn9NvjkFZUP7M1n7KIOAapb_vxiTSjlbSjKD5CsYLuSMFBizSjlJypdMZh9TZOJn5KkcwCHsjBWFE69AYsl_svsNldCu7x5CKg-pDzsktCqYCZ4C3aTdp6WEf0Lizn_431DkWC_vu8odVEhveuY_j3iflfDHBcSOFxHlxean63ZL_MPK80b2PTwAvsG5vXtgit5oMkbb4UgV73vw9ts8sR7dPtbDvXYjCHJDvAb2rekRoUcuE2_4AegB4vOk7SUQ6ZihkLvzfs6Whw_rtey-A8"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>not landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9j-Q2DO39KwhvGZ0gyR-jCeAiOARIiuvSJJ1s02NlPZIjyTe79-sDWfLszR62u2Y8kvkeH0mTfIK_ZoQZlQs9qvArKFi36wphVgH8fxviN_SgzAgOF_WCnkC_WDuCs5sZIcwIy2YuySSeeju-ElBwtUYH6yA4NSCBSO7jtTZbQFo4xAXamr1ULQMhaOOhv3RPDLkSCKv1AV0nGPit727WjR7UNmrbXTevh6II-BIg6LAgVIKRqobyIY4SvP6GnRBwQ32ZQ3diDCa9LN0TSsTplBh8UJfE0AooY-AZyE8HsL0DpVBqmopVhTk5gvKLYAxEw-AzFwziIT55xYC3DXAh4TOXLXBxSi_rbNQ08Pl-wetkUGWEkIkiPnf-7OOf8oigqWU9pgj69RoNCD8zKNkRtvwx7GmaEmJFtyMEF1AeBTnCFnfr8Tyei0G7YTkqXJ8YibpqmYyMNQg-OPuM3VONqpomuOkxzF0Fo_JzV5P2YIhfxU4g6g8IUlA_EuyalwWaNnqvodzFHHqbrPc8jWyaQJlhtq7zQbmQ85OQoq6hjCLeA6epr_rqEZg1K74rlgLabJyCvL8XKSUn-YFBnwj4-Y0hl-4wSAxCyvcG-0e2tw6UX2KHnFuYKwZLC5_a-NvCLGFp4FNVx2Mj9gOXMIufalXeC9QgMqnuBXqr4L9Wmy6Ng0Gt6V9RTGrE1KEkdRnzlDLa-CK1c249evZEesI5bT3hNeWe8FOcBns3ktjLZK842QdLnirEqYBl4Qe15KYHRqvdwdkDo5QDKo9dr4ZnsE5ftOlylzyAontKayo88AiWEvxNm0vXikSgjd3Ce4bRbVefsULQykP5TMvYih1nDL7apWO0TRlI2peFKE6UAOkplbT2hV-1gXxHhaeUs6giTkOHK6rQnZKCRRtU7pCQezBx7xnpF9Jz0gvYU0gpF5n8fht98orKB_bmI3ZRxwDVLX99e0ko5W2syXeQrGC9kjhP9pJRyk9U-mKwm0mDiZ-SpHMEx6owVhRevQLbK_y33VwuhPZ58RBQfUx5XCWxU8FO8BrtJu0DLXf0L2zP-Z9vC4pEe_O2otRFxfSaMf17xP2uhnnfR-DRjD7vszA7u13m7zZasLDq4Rm2FezL6wUNeaDJC89AlKve1uFttnngPbr9LYd6LMaYZA_4Fd1rUqNiDvyqn_ER-Ac6JGkhaw-x4-bNjA7H90u1LP4H"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9k-M2DO31KzDaMjwOSX2YzoyKzE6KFNelSTpKgixmZVEhqfPu_foMP-Q97812aSyTwnt4AATgCf6cEWZU1veo_K-gYNuvG_hZeXD_7ojf0YFaR7C4qFd0BPrFmBGs2dcR_Iyw7OslmYRTb8Y3AgquZtXeWPBWDUggkLtwrdfdIy0s4gJtzV6rloEQtHHQX7onhlwJhM04j7YTDNzedzdjRwdqH7XprrvTQ1F4fPXgtV8QKsFIVUP5EEcJTn_HTgi4ob7MvjsxBpNelu4JJeJ0SgzOq0tiaAWUIfAM5KcD2N6BUig1TcWm_JwcQflVMAaiYfDMBYNwCE9eMeBtA1xIeOayBS5O6WWdjZoGnu8XvE4GVUYImSjCM_JnH3-XRwRNLesxRdBv12BA-JlByY6w5c9hT9OUEBvaiBBcQHkU5Ahb3K3H83guBm2H5ahwfWIk6KplMlrNiuC8NS_YPdWoqmmCmx793FUwKjd3NWkPhvBVRAJRf0KQgvqZIGpeFmja4L2GMoo59DZZ73ka2TSBWofZ2M55ZX3OT0KKuoYyiPgInKa-6qtHYNaseFQsBbTZOAV5fy9SSk7yE4M-EfDzO0Mu3WGQGISUHw3iRxZbB8qvoUPOLcwVg6WFL234bWGWsDTwparDsRHxwCXM4n-1Ku8FahCZVPcCvVfwH6PXLo2DQW3pX1FMasTUoSR1GXOUMtq4IrVzbj16dkQ6wjltHeE15Y7wU5gGsRtJ6GUSK07iYMlThVjlsSzcoJbc9MBoFR2cHTBKOaBy2PVqeAFj9UWvXe6SB1BwT2lNhQMewFKCu-n10rUiEejV7P4jw2j3q8tYIWjloHyhZWjFjjMG38zSMdqmDCTty0IUJ0qAdJRKWrvCbXqFfEeFo5SzoCJMQ4sbKt-dkoJFr6jsISH3YOKOGekX0nPSC4gppJSLTH6_DT55ReUDe_MZu6hDgOqWv75YEkp5G2ryAyQr2K4kzJNYMkr5iUpXDGZf02DipyTpHMChKowVhVNvwGKF_zK7zYXQLi8eAqoPKQ-rJHQqmAnegt2knadlRP_CYs7_eF9QJNiv7ytKXVRI7zqmf4-439Uwx30EDtfR5X3mZ2v2y_zDRvMGNj28wL6BeX274EoeaPLCWyHIVe_r8DabPPAe3f6WQz0WY0iyA_yG9i2pUSEHbtMv-AHowaLzJO3kkKmYodB6876OFseP27Us_gM"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- count bpm 17.6s..19.5s 0..75
- say +0.3s "At rest, that is about seventy five beats a minute."
+ scale heart 3.9s..22.3s 1..0.88 swing=61 ease=inout origin=200,190
+ drums 3.9s..22.3s "k." bpm=100 vol=0.6
+ count bpm 17.6s..19.5s 0..100
+ say +0.3s "At rest, that is about one hundred beats a minute."

GPT-6.2 Sol
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- count bpm 17.6s..19.5s 0..75
- say +0.3s "At rest, that is about seventy five beats a minute."
+ scale heart 3.9s..4.2s 1..0.88 swing=62 ease=inout origin=200,190
+ drums 3.9s..22.3s "k." bpm=100 vol=0.6
+ count bpm 17.6s..19.5s 0..100
+ say +0.3s "Here, that is one hundred beats a minute."

Gemini 3.8 Flash
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- count bpm 17.6s..19.5s 0..75
- say +0.3s "At rest, that is about seventy five beats a minute."
+ scale heart 3.9s..4.2s 1..0.88 swing=62 ease=inout origin=200,190
+ drums 3.9s..22.3s "k." bpm=100 vol=0.6
+ count bpm 17.6s..19.5s 0..100
+ say +0.3s "At rest, that is about one hundred beats a minute."
```

</details>

### orbits-10s

> Make one Earth year 10 seconds instead of 8, keeping every planet's period in proportion.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lZbLbus2EIb3foqBsmlRgSApU5JTaNFFl0EXLbqnpVHERiINkrKP-_QFL1KSkxQ4WRg2qE_zm_9cyAf4w56Vd4_gJ4TRrBaU1mjhMkuN3oE1qx7iwz9XDdKHn8qCRTnDBa0yA1jplXHwU9uWwLkooaoFSD1A3TYwyLv7FYxG-F1aP8EdpQXloAX3cxnjPhmj38hEjBws4gz1kX6ragpcEOHg_Nw90DPjnMPFOI-2Yxzceu5uxg7ucPD4zYNXfkaoOC2rIxRpcwU49S92nMMN1fPku4ZSGNU8dw_YIo7N4SL9BGaB4olXFFjD4beKQkWBAguf5pPFTBbgvDUv2D3wcyWFgJsa_NQxIpKENhpz_GuIL3gKJTgIvsU_th8XM_mF-BjiN3UK1dTQ1Ft8fvy4mMkvxJdQPFUsW8HCD7aZcfp0NcM_JNEr288IbtXAKS1DNFbnLI1jz47DhjzP5rYz_PiOAXPpKOFiYxe0_WrvIVkR3-jz6cxlu1FX1KsLhkem3muj543cGIzly5s6Mk1mjiircdzqh4cEtDmXjAPbc1kfP1lM5P-58-oNKN1F-X1XoWV42yYHNhsfhhHrkX6kpXUhFZEWu12NFKcNeVkQjoyWrdiB7FBsKh0ec1GeKBRPydFHaNvY3Lm52PZe3w5sQJC6n4ztnJfW7yrXpMLYq0w2OclckwzjFIq_Q04ew0D5sgzKJHN8lcl5SjLheZARFIo4bh7jyPqqzJJlGvG9q9m0LNMG16R1j_tA_BGVGONuowSvOBSU0DczdI_RfhxqabPvwx1GOWCejtQRQolwh9HMoZe2JmGOEE5OlYNQz51ZwOIFpe9YtaGpUwIo3oDXDRQbl7olcKcNwg3ag8UyDgwj9a7JN-zIdi4UcORqQndSbiA_9GbV0ay4A-GAEkpIRWja9cuCZSjhcIoQUru8esVSX7F8QVmGkmDBFpZ8SW_JMuSQ1UlZuMNlnd0-f7JUOgTjMFuU7iipDgcn7xACQfHX56eqnGfIZZSP1hLOqweU_RQOWeUdmJuGi-yRFDHeL5RUbm-_EvrZOHQelC7h2eB2UisN_6zOQ6yJe_qKNfc-TOwu8PIFHTi8oobFaD-5MpdYmDqhzEq4TSr_y3hQp3_tMuYnZT2iBq8W_E4ilHwJ42r9hBbM6kvQiEPY_GKcB38zb-v5_cvBt7hDCzK7BsqlC8Mk7YB2v5Nc1nl2ZbxwxDuMDFcDUB4m6cAbWMw1ePgf"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-before.jpg" width="200" alt="orbits-10s: before"></a><br>[`orbits.reel`](../evals/edit-bases/orbits.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZbLbus2EIb3foqBvGlRQSCpq1No0UWXQRctuqelUcRaIg2Sso_79AVvSnKSAicLwwb1eX7xnwt5hD_0WVjzBHZGmNSmQUiJGq4Ll2gNaLXJ0T_8c5PArfspNGjkC1xRCzWC5lYoAz91XQ6M1TmUTQ1cjtB0LYz8YX4FJRF-59rO8ECuQRigBMzPuQ_8rJR8o-O54qARF2gq8q1sCJS0OBk4v_RHcqaMMbgqY1H3lIHZzv1d6dEcDha_WbDCLgglI3lZQRZ2l4ER_2LPGNxRvMy2bwmBSSxLf8QOcWoPV25nUCtkz6wkQFsGv5UESgIEqPu0nyxGMgNjtbpgf2Tnktc13MVo554WdZCQSmKMf3PxaxZC1QxqluJX3cfFSH4hPrr4bRNCtQ20TYrPqo-LkfxCfA7Zc0mjFdT9oMmM06erEf4hiUHoYUEwmwRGSO6i0SZmaZoGWo0JeVnUfWdY9Y4Bde1JwerErqiHTT9csjye6PPpzHiXqBvKzTjDPdPstTGwlicGff2ytvFMG5kKeTlNqX6YS0AXc0kZ0D2XTfXJYiD_z51Xb0DI3svvu3Itw7ouOJBsPI4TNhP5SHNtXCo8Xe92tbw-JeSyIlSU5F29A9Eh31TSPWZ1fiKQPQdHn6DrfHfH5qLpf0M30hGBy2FWujeWa7ur3IIKpa8y0eQgcwsylBHI_nY5eXIT5csyyINM9SoT8xRk3HMnUxPI_Lh58jPrqzJrlGnr712NpkWZzrnGtXnaJ-KPqPgYD-0lWMkgIwV5M0T3GN3HoRY2-z7cYeIjxulITFGQojaHSS2ul1KT0ILVpijKomkMuJLu1Qoar8htT8tEh2aJbFtUNLG3xNYJDT0TUeq_I4uJ3cP6mo4o2-VZ4iq6g66cE0gK0iWYJ5YdBrVJ717aUtAmBXHbI8GMy4q5q-ym6Dq_FeeIf3DDXN4wvyDPXbFQVvgNlAUtE7Ly3CWYkfAWTWkO120xaTq9EQ3HpJ92q5A9KcrDwfAHuAxA9tfn5y5fFoh1Fg_fHM6bBeTD7I5hYQ2ou4QrH7DIfLxfSFGavT9zGBZl0FgQMocXheksFxL-2YwFXzSP8OWL8n0Y335g-QUNGLyhhFVJO5s81qAbS64Oc7jPIr6lP8nDW5uI2VloiyjBihW_k3A9kcO0aTujBrXZHCTi6Da_KmPB3tXbgn__Z-eb36EGHl0DYcKNYuZ6RL3fWq7bspjcX0n8LYe7uwMICzM3YBWs6uY8_A8"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +12 −12 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZbLbus2EIb3foqBvWlRgSCpa1Jo0UWXQRctuqelUcRGIg2Sso_79AVvSnKSAicLwwb1aX7znwt5gj_MWTr7CG5GmPRmQCqFBi6LUOgsGL2pMTz8c1MgnP8pDRgUC1zQSD2CEU5qCz91XQGc1wWUTQ1CjdB0LYzibn8FrRB-F8bNcEdhQFpgFOzPRQj8pLV6oxM4cjCICzQV_VY2FHhNagvn5_5Ez4xzDhdtHZqecbDbub9pM9rDweE3B066BaHktCgrOMbdHcHKf7HnHG4on2fXt5TCJJelP2GHOLWHi3Az6BWOT7ykwFoOv5UUSgoUmP-0nywm8gjWGf2C_YmfS1HXcJOjm3tG6iihtMIU_-rj1zyGqjnUPMevuo-LifxCfPTx2yaGahtomxyfVx8XE_mF-AKOTyVLVjD_g2UzHj5dTfAPSQzSDAuC3RRwSgsfjTUpS9M0sGrMyPOibzvDq3cM6EtPCa8zu6IZNnP3yQp4ps8PZy66TF1RbdYbHphmr42BtyIzGOqXt01g2sRUKMppyvXDfQK6lEvGge25bKpPFiP5f-68egNS9UF-35VvGd510YFs42mcsJnoR1oY61MR6Hq3qxX1Q0ZeVoSK0aKrdyA5FJpK-ce8Lh4oHJ-io4_QdaG7U3Ox_N7QjWxEEGqYtemtE8btKteowtirTDI5ylyjDOMUjn_7nDz6ifJlGRRRpnqVSXmKMv65l6kpHMO4eQwz66sya5Jp6-9dTaYlmc67Jox93Cfij6iEGHcTJHjJ4UgJfTNE9xjdx6EWN_s-3GESI6bpSC0hlNT2MOnF91JuEmYJKUnFLPh67vUKBi8oXM_KjMZO8WBLWJPBawbrzMVu8Rzbw2Gm9mihjgNE2npX5Zmr2A76Eg7gA-l4JkUG-WHQmwp2eYjXFiihhHBSxX2_rFj4IvbnCCGNTatXLNQVixcUhS8K5o1h0Zn4lih8Flnj1xu_ftkWu0-gJBXPwTDOVql6SsrDwYo7-EBw_Ovzg1UsC6RCSqdrAefNAYph9uesdBb0TcFFDEiOId4vlJR2b8AChkVbtA6kKuBZYz6spYJ_NusgVMU9foWqex8m9Bc48YIWLF5RwaqVm22RiszPHV9oBdxmmf5lOKrjv7YJc7M0DlGBkyt-J-GLvoBpM25GA3pzBSjE0W9-1daBu-m3Ff3-Ze9b2KEBkVwDaeOVYRZmRLNfSy7bstgi3DnCNUb4ywFIB7Ow4DSs-uo9_A8"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +7 −7 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZbLbus2EIb3foqBvWlRgSCpa1Jo0UWXQRctuqelUcRGIg2Sso_79AVvSnKSAicLwwb1aX7znwt5gj_MWTr7CG5GmPRmQCqFBi6LUOgsGL2pMTz8c1MgnP8pDRgUC1zQSD2CEU5qCz91XQGc1wWUTQ1CjdB0LYzibn8FrRB-F8bNcEdhQFpgFOzPRQj8pLV6oxM4cjCICzQV_VY2FHhNagvn5_5Ez4xzDhdtHZqecbDbub9pM9rDweE3B066BaHktCgrOMbdHcHKf7HnHG4on2fXt5TCJJelP2GHOLWHi3Az6BWOT7ykwFoOv5UUSgoUmP-0nywm8gjWGf2C_YmfS1HXcJOjm3tG6iihtMIU_-rj1zyGqjnUPMevuo-LifxCfPTx2yaGahtomxyfVx8XE_mF-AKOTyVLVjD_g2UzHj5dTfAPSQzSDAuC3RRwSgsfjTUpS9M0sGrMyPOibzvDq3cM6EtPCa8zu6IZNnP3yQp4ps8PZy66TF1RbdYbHphmr42BtyIzGOqXt01g2sRUKMppyvXDfQK6lEvGge25bKpPFiP5f-68egNS9UF-35VvGd510YFs42mcsJnoR1oY61MR6Hq3qxX1Q0ZeVoSK0aKrdyA5FJpK-ce8Lh4oHJ-io4_QdaG7U3Ox_N7QjWxEEGqYtemtE8btKteowtirTDI5ylyjDOMUjn_7nDz6ifJlGRRRpnqVSXmKMv65l6kpHMO4eQwz66sya5Jp6-9dTaYlmc67Jox93Cfij6iEGHcTJHjJ4UgJfTNE9xjdx6EWN_s-3GESI6bpSC0hlNT2MOnF91JuEmYJKUnFLPh67vUKBi8oXM_KjMZO8WBLWJPBawbrzMVu8Rzbw2Gm9mihjgNE2npX5Zmr2A76Eg7gA-l4JkUG-WHQmwp2eYjXFiihhHBSxX2_rFj4IvbnCCGNTatXLNQVixcUhS8K5o1h0Zn4lih8Flnj1xu_ftkWu0-gJBXPwTDOVql6SsrDwYo7-EBw_Ovzg1UsC6RCSqdrAefNAYph9uesdBb0TcFFDEiOId4vlJR2b8AChkVbtA6kKuBZYz6spYJ_NusgVMU9foWqex8m9Bc48YIWLF5RwaqVm22RiszPHV9oBdxmmf5lOKrjv7YJc7M0DlGBkyt-J-GLvoBpM25GA3pzBSjE0W9-1daBu-m3Ff3-Ze9b2KEBkVwDaeOVYRZmRLNfSy7bstgi3DnCNUb4ywFIB7Ow4DSs-uo9_A8"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +7 −7 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 8 s), the Moon round the Earth.
- reel 640x360 25.5s bg=#0b1222 poster=12 sub=words
- follow mercury 1s..2.93s path=om repeat=13
- follow venus 1s..5.93s path=ov repeat=5
- follow earth 1s..9s path=oe repeat=3
- follow moon 1s..1.6s path=om2 repeat=41
- follow mars 1s..16.06s path=oa repeat=2
- count yr 1s..25s 0.0..3.0
- fade kme,nme 5.5s..6s
- fade kve,nve,kea,nea 10s..10.5s
- fade kma,nma 16s..16.5s
- pulse glow 20s..25s period=1.5 min=0.3
+ # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 10 s), the Moon round the Earth.
+ reel 640x360 31.9s bg=#0b1222 poster=12 sub=words
+ follow mercury 1.25s..3.66s path=om repeat=13
+ follow venus 1.25s..7.41s path=ov repeat=5
+ follow earth 1.25s..11.25s path=oe repeat=3
+ follow moon 1.25s..2s path=om2 repeat=41
+ follow mars 1.25s..20.08s path=oa repeat=2
+ count yr 1.25s..31.25s 0.0..3.0
+ fade kme,nme 6.88s..7.5s
+ fade kve,nve,kea,nea 12.5s..13.13s
+ fade kma,nma 20s..20.63s
+ pulse glow 25s..31.25s period=1.5 min=0.3

GPT-6.2 Sol
- # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 8 s), the Moon round the Earth.
- follow mercury 1s..2.93s path=om repeat=13
- follow venus 1s..5.93s path=ov repeat=5
- follow earth 1s..9s path=oe repeat=3
- follow moon 1s..1.6s path=om2 repeat=41
- follow mars 1s..16.06s path=oa repeat=2
- count yr 1s..25s 0.0..3.0
+ # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 10 s), the Moon round the Earth.
+ follow mercury 1s..3.41s path=om repeat=13
+ follow venus 1s..7.16s path=ov repeat=5
+ follow earth 1s..11s path=oe repeat=3
+ follow moon 1s..1.75s path=om2 repeat=41
+ follow mars 1s..19.82s path=oa repeat=2
+ count yr 1s..25s 0.0..2.4

Gemini 3.8 Flash
- # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 8 s), the Moon round the Earth.
- follow mercury 1s..2.93s path=om repeat=13
- follow venus 1s..5.93s path=ov repeat=5
- follow earth 1s..9s path=oe repeat=3
- follow moon 1s..1.6s path=om2 repeat=41
- follow mars 1s..16.06s path=oa repeat=2
- count yr 1s..25s 0.0..3.0
+ # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 10 s), the Moon round the Earth.
+ follow mercury 1s..3.41s path=om repeat=13
+ follow venus 1s..7.16s path=ov repeat=5
+ follow earth 1s..11s path=oe repeat=3
+ follow moon 1s..1.75s path=om2 repeat=41
+ follow mars 1s..19.82s path=oa repeat=2
+ count yr 1s..25s 0.0..2.4
```

</details>

### seasons-march

> Add a stop at March: the Earth pauses a quarter of the way round, with a label March there.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLruQ0EN3nK0q5QiyILNtxutODIoQEC5CGDSPN2p1Ubsy47cblpm_4Kr6BL0N2HsO9lxlAWURyzjlVrsfJA7ybEAg1eUdvIE4I3-sQpy8J9JMhsKgd5WPSF4S7nkFbCzPq8DUYBz_eHObPzoc4bXB_12HIxz_fXJVw32GPlzMG0Hc9sxw0xwFD0FtPSDHLaXfTYa6APAyGonY9JojzMcuFnCgrAqKFg-JP9YGDPBKcH7sHfhZSSrh6ihg6cQS6nbu7DwMVRcSnCNFEi1BLXtUKyvfTDHS7XDCkCHcdLiWQ-R07KeGO5nGK3ZFzGI213QO2iOOxuOo4gQ9nE6F8q5oGRMvhW9E2cJDA89P-0-EKLYFi8B-we5DnWjcN3M0Qp06wZgnjvEMYNE2dqg5Fb0JvER6tv4M88SrJ1ltC49gLNYC_dpzJZsPSze1Q-Ry6lGDAPiVTyUML5daU9d5izeKhbwcx4EL45eagXfGp2Z_DOtQhq58UlGtX3wDqYOetsxtd7bkN4nAorHEIQc8C5HHJXvBTfm8FW4BrweRSpKZqdqaEWixMVYv_xFxLhnkMU9a5aFtiCnU9jot83gSl6kryFtThWIlG7vLLZOzyxnVZcWHir6DqphJHAeqYIpx2nhjU2OrXvKWSoI6iEqqG8qetZJ-cyhfcaGwEdZKVFBxKWf_5x6ZQr7TTeK77Ns_OR24x6gHXFeHEGGcNLWe5rQ1riLEDFZPZjgSn4nqztBZIcKaIMSGZIrhiMH7oBFyM6zirN3UbdxxnJypGb9N4L00QIgcRDasJ0qp1y6pF3zX8i0UiD4lYYc2azjI54oWcFMSYrFnzd7FdRUL-xJhUVBSkZ0g3XmzB0OYMyRa-gbfazXBFf7XJ7Iz78NEodwMLEP1meazMgl_xdJHyBwej7mMFJr6wu2erkX0yCVzMMFgEPy6misHB3biI4bnsu90Pk2oipvL-Pw9_lWha8epfDZ08mEhg0zjCqK0loIh4tTNoN8CgZwIdEKx3j69CbK7zOkz6N1RZYU92CaFDML8hgY6ggax2kZXFXw"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-before.jpg" width="200" alt="seasons-march: before"></a><br>[`seasons.reel`](../evals/edit-bases/seasons.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVNj-Q0EL3nV5QyQhyILNtxutOLIoQEB5CGCyvt2Z1UJmbdduNy09P8Kn4DvwzZ-didnoVdNIfWVN57VXZVPT_A2wmBUJN39AbihPCjDnH6mkA_GwKL2lEOkz4hXPUNtLVwQx2-BePg54vD_Nn5EKcV7q86DDn868VVCfcD9ng6YgB91TeWk-Y8YAh66wkpZjntLjrcKiAPg6GoXY8J4nzMciEXyoqAaGGn-HO94yD3BMen7oEfhZQSzp4ihk7sgS7H7urDQEUR8TlCNNEi1JJXtYLy3XQDupxOGFKGqw6nEsj8iZ2UcEXzNMVuzzmMxtruAVvEcV-cdZzAh6OJUD6qpgHRcvhetA3sJPD8134quEBLoBj8e-we5LHWTQNXM8SpE6yZ0zjvEAZNU6eqXdGb0FuEJ-uvIA-8SrL1WtA49kIN4M8dZ7JZsXRxG1S-hM5XMGCfiqnkroVybcpybrFU8dC3gxhwJvx2cdAu-NTs_8I61CGrHxSUS1ffAOpgb2tnV7raahvEbjvqSYd-GnwEueeVEC3cwXKWDMqIQwvlY_rv06qgXT_50J3MMFgsrHEIQd_ErN5yEPyQf9emLLS5KXJuRFM1G1NCLWamqsUXMZdzYR71dDO5MWuZCnU9jrN83jal6kryFtRuX4lGbvLz9G3yxnVZcWbi76DqphJ7AWqfMhw2nhjU2OrXvLlboPaiEqqG8pf1Av918u-40dgI6iArKTiUsv77r1WhXmiH8Vj3bZ7PD9xi1AMua8iJMc4ammN5dBrWEGM7KiazhgSn4nyxtFyQ4EwRY0IyRXDGYPzQCTgZ13FWr-o2bjjODlSM3qYVmpsgRE4iatYQpHXu5nWOvpPNV7PEPGErUtJH0TScH394Ia3meMPqe-mGL9J5_sQCa5aTzkMp7uSkIMbkXZ2bioT8iTGpqChI3yBd5uxqhlZjS672HTxqd4Mz-rNNXm3c-w8-v_lvgOhXx2ZlFvyGp4OUPzkYdR8rMPHOrV9sdrb5JDCvG_hxfhMwOLgaFzG8lH272XlSTcTUuf_3BL0qNDlU9dn3iDyYSGDTpMOorSWgiHi2N9BugEHfCHRAsN49vUqxmubrNOlpq7LCVuycQodg_kACHUEDWe0iK4t_AA"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +6 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVRLruQ0FJ1nFVd5QgyILNuxK6mWIoQEA1p6TGiJsaty82LaZRe2i-qwKtbAypDtJP0-TQtlkMg5n_u1RzRwEPRTe6DAuwCnp-GBnhjnHK4uRPQD6yDcTsPd-TFUVcRPEaKOBqHltGkF1L_NC4Tb5YIedIC78pcagv4LB87hjvppjkNHKUzamOEBe8Spq64qzuD8SUeoH4WUwHoKP7BewoEDzU__pcMVWkOI3n3E4YGfWiUl3PUY54ERWWysswijCvMgmkMxuyh_nj-49zeLUD_yjgJj_Rct62caq036rs7anw3Ck3F34EfapOjaLa9pOjMxgrsOlHC5YcPN7lD-EloqOeI55dTwQw_1j3jGywn9Wj62JvNw7kc2YiH8frPQr_iUy9ewF-WBd7TpJNSPKf2vgS0qn0M5CqjPxgUM8R2g8maB98relF82utgTGdnhUBltEbxaWDZLqTJ6zO-tSQW4NomXxshG7kwOLStM0bL_xVzri8rHOUedK7wFJlC101Tk1ScdQIi24bQHcegaJvkuX6Zxl9d2yIqFiX-AaGXDOgaiSw7HncdGMfXqLa9UEkTHGiZaqH_ZSvafm_CKG7WJII684YxCzdt__t4U2pV2nE7tuc-D9plbTWrEdS1pIIQSGcpZbqskMhByCNWstyNGQ3W9mbAWiFEiAiGMExHgil67cWBw0XagpN3UTdxxlBxDNTmTdqE0gbFswlrCAqSNG8p6Rzdw-U2RSAOZARknXiu05Jj-SNKuCs92tgjkKWOyoOSaTxk99kqNJxfeEvk8ml2FQ_5FCBehqoJaIJWs3GU6bNdZusu-h0dlF7iiuxqEOGv7EeKM8FN20QHyrniILh__erOkzoLf0ZRH_bOFSZ1jAzru6BBB25e71aSTJHDR42gQ3ATW-Tijt3DXNqJ_KfthRvCogrNJNRFTf959Du3bUDprUNkCCOqCcFcLKGNgQeXfBJoK3WRs9t647q78uGXXQHCgYwCT5hkmZUyAEBGvZgFlRxjVEkB5BOPs0xuL7Y57a6Puammywh5ssVDe6z8xgIqgIBhlI6mrfwE"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +5 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXNjuQ0EL7nKUoZrTgQWbbj9M-iCCHBAaThwkp7dieViVm33bjc9ISn4hl4MmTnZ5kedhfUh5ac76dcLn9-gHcjAqEm7-gtxBHhBx3i-BWBfjYEFrWjvEz6jHDTE2hrYUIdvgHj4Kerw_zZ-RDHFe5vOvR5-ZerqxLue-zwfMIA-qYnlk2zDxiCznpCillOu6sOUwXkoTcUteswQZyPWS7kQlkREC3sFH-udxzknuD01D7wk5BSwsVTxNCKPdD11N586KkoIj5HiCZahFryqlZQvh8noOv5jCE53HQ4l0DmD2ylhBuapzG2e85hMNa2D3hAHPbFRccRfDiZCOWjahoQBw7fiUMDOwk8_w7_trhAS6AY_AdsH-Sp1k0DN9PHsRWsmW2cdwi9prFV1a7oTOgswpP1N5BHXiXZei1oGDqhevCXljPZrFi6ug0qX0LnFvTYpWIquTtAuR7Ksm-xVPHQHXrR40z49ergsODTYX8Oe9YB5J5XOw7low7d-DmwQx1yKUcF5TICbwF1sNM6BitdbRvpxW5XWOMQgp5ENktbFfyY_9fuzsClu3LuaFM1G1NCLWamqsV_Yi79xTyzqerc4bUwhboehlk-Xxul6kryA6jdvhKN3OTnMdrkjWuz4szE30DVTSX2AtQ-ORw3nujVcNCveXMnQe1FJVQN5c9ryz45wnfcaGwEdZSVFBxKWf_156pQL7TjcKq7Qx60j9xi0D0u94kTY5w1NK_lY21YQ4ztqBjNuiQ4FZerpaVBgjNFjAnJFMEFg_F9K-BsXMtZvarbuOE4O1IxeJvuwnwIQmQTIdmRIN3Ldr6X0beyeXOHrdkxYRtW32Mb_ma2ywMlmhnWLKXPUyburKUgxmTNmn-KbSoS8ifGpKKiID1B6s6cN4bWyEl58y08ajfBBf3FphQ17sPHBN6SMUD0a5ayMgt-zdNGyh8dDLqLFZh4l6MvrlEO4CRwNn1vEfwwpzUGBzfjIoaXsu-2oE2qiZiO4v89Dq8KTdlRffGlIA8mEtg0ujBoawkoIl7sBNr10OuJQAcE693TK4s1zl7bpEenygpbsbOFDsH8jgQ6ggay2kVWFn8D"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLjuQ0FN3nK67SGrEgsvxKVWpQhJBgAdKwYaRZu5KbjhmXXdguqsNX8Q18GbKdZOju4aVaROWcx_V95QHezwgBVXA2vIU4I3ynfJy_CKCedACDyoZ8HNQF4a4WUMbAgsp_BdrCDzeL-bV1Ps4b3N2VH_PxTzfbJNy3OODljB7UXS0km2Yf0AEG4wKGmOWUvSm_NBAcjDpEZQdMEOtilvM5UFJ5RAMHSZ_EgQI_Bjg_9g_0zDjncHUhou_ZEcLt3N-dH0NVRXyKEHU0CILTRkioP8wLhNvlgj453JW_1BD0b9hzDnfUj3Psj5TCpI3pH7BDnI7VVcUZnD_rCPU72bbAOgrfsK6FAweaf93nDldoDSF69xH7B34Wqm3hrsc494y0xcY6izCqMPeyOVSD9oNBeDTuDvxEmyQrtoCmaWByBHftKeHthg03u0P5c2hJwYhDCqbhhw7qrSjrvdkaxcPQjWzEQvj5ZqFb8anY_4S1qHxWP0mo16q-BVTeLFtlN7rcYxvZ4VDoF-WHGfiRNoxSqN-lv5-3A2WH2fn-osfRYE5CZbRF8GphRaGjwOgpP7ecF68157zkuW3anclBsMKUgv0n5pp1zJ2cLp7zvt1NohLTVOTzMEkpGk47kIdjw1q-y5fm2uW17bNiYeIvIEXbsCMDeUwOp53HRjl16jWvFAPkkTVMCqh_3LL4t439ghu1iSBPvOGMQs3FH79vCmKlnaazGLqc-U_calIjrlNGAyGUtKGc5c5oSRsIOYRq1tsRo6G63kxYE8QokYEQxokMcEWv3dgzuGjbUyI2dRN3HCWn1aD0DuOkS-eCiFBNzqTJKcVhLJszQWiANMV9meLoet6-eYEVRaUl4iW2pW-KX2401hZYu16pdB97Yc1ZIIQL0v5VbFfhkF8RwmWoqqAWSFkr20mHbUGl7fQ1vFN2gSu6q0k7V9uPn_b1vkc9RLdtXlJnwS9pukj9vYVJDbEBHV9s3WcTmtd1EtiGayq7Hb2Fu7YR_XPZ9_taTqqJmEr0_z4lrwJNm6b51-9KcKBjAJNaGiZlTIAQEa9mAWVHGNUSQHkE4-zjK4tt-b22SZ-oJivswRYL5b3-FQOoCAqCUTaSuvoT"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- follow earth 11.5s..15.3s path=orbit to=50%
+ circle marchdot 270,118 4 fill=#ffd166
+ text march 270,98 "March" size=14 fill=#ffd166 anchor=middle
+ follow earth 11.5s..13.5s path=orbit to=25%
+ fade march 11.5s..12s
+ fade marchdot 11.5s..12s
+ follow earth 14.5s..15.3s path=orbit to=50%

GPT-6.2 Sol
- # The seasons: the Earth's axis leans the same way all year; in June the north leans toward the Sun, in December away. The Earth is closest in January, so distance is not the reason.
- follow earth 11.5s..15.3s path=orbit to=50%
+ path marchToJune "M270 118 A185 62 0 0 0 85 180" fill=none stroke=none
+ text mar 270,75 "March" size=15 fill=#c8d1de
+ follow earth 11.5s..13.1s path=orbit to=25%
+ fade mar 13.1s..13.4s
+ follow earth 13.9s..15.3s path=marchToJune

Gemini 3.8 Flash
- follow earth 11.5s..15.3s path=orbit to=50%
+ text mar 270,60 "March" size=15 fill=#c8d1de
+ follow earth 11.5s..12.9s path=orbit to=25%
+ follow earth 13.9s..15.3s path=orbit to=50%

Qwen 3.8 Flash
- follow earth 11.5s..15.3s path=orbit to=50%
+ text march 270,100 "March" size=15 fill=#c8d1de anchor=middle op=0
+ fade march 12.8s..13.3s
+ follow earth 11.5s..13.0s path=orbit to=25%
+ follow earth 13.8s..15.3s path=orbit to=50%
```

</details>

### tides-three-days

> Show three days instead of two.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=vVXLjus2DN37K4hk0UU1giW_kim8uIsuurhFgc4PMDYdC-NYhqhM7vTrC8l2Xne6LQwvJJGH5OFrC2-mJX4FJhqhc_YEeLAfBL4n-NM638NfdiARz9-tHYG9I9_0xPHKNoQjmNFb8BcLh_NwJP4tPv2OQduf3RhEnT0fezhY3wN9kPuEFj8FsAWEHt3Bnh30yBGkN8cecGzjYbAX8MFFmTiiAco8_ZGVKeg9w-FYb9OD0lrDZNmTq9Ue-HyoL9a1nCSefnjwxg8EmU5FlsPm7WJnOMDgwQbY_EO11nAhc-x9XaUpdGYY6i3tiLoqmdD3YN3BeNh8z_aZVKB1KXfwTVUVhD-NX1YUsoSqlHoTKLLvVG_1IcOigItpfV8rWczIox0JWuS-zkU54zt79hTxK1D79Cfsai8VKKVlfgWPKFe8hIbBTLzmQ-tUBJwqF4Ve4lFd0eEuaYxrBgKKyVnl8nwR0l3VFrgKNThdRZR-4AXsVKdyB2asI9SqsuZSl3lUW2Ledl2ryvLKzJK1GzPPOKdQatm-mm1nC0qza1VLiWnsCKggU1qoPAV0zl5eXEjgnM88vVqaDS8qeg7nKxVdfq2Sgcr_Q0Xlzyqx4KbzMMx20h1s1r75hePDa1QZjzASOgEXwnfo0G2uiPd0XUl9h7zQQuflE59rhbcEeVkKXSjYLBl4ndsovK3g5WMGcWx662r26HySdNjS0ispS5nKguc7VAK1wEzEuHJZspSFVJz05qdXlXIynYdrHapUapZSaakZJnLGtrWCkxnrVJYJT2ZcClEVsmAptZIFw0vob0cToa_17ET_LmKUqoj2VRkciF0-R68qmZYs1E6WioVOpapYaCUrzUJnUu9Y6Fzucha6lNmev6JJXK_WmSP-X6FN0tkhHGLxr5RUgZIwJeo4JWbWFnrvRV50CdaZoxnrpWeThPETQiZh89YTMCE4w2H2jS10OAxh3pqG5lko5pm7znkzD3hHyHaUm4j1ayozhs0fc5Fz6PaW2IMdoyyHVNjufvr36KHDhhiMnw0MhDeNDl3UesT_297tltu-edoyAsII9PaC7s7tYCLc4wU_531m_CP6N35eT-JuCU3ITI8L6_W2lZbV8bybbivt0dTb6tXJfhCHoBEG431YqGyBsOlvuNDYUwAfTpY94Ah98GdATy7wOBPW4iccqLMuUPYv"><img src="https://muskec06.github.io/tinyreel/media/edits/tides-three-days-before.jpg" width="200" alt="tides-three-days: before"></a><br>[`tides.reel`](../evals/edit-bases/tides.reel) | does not compile | <a href="https://muskec06.github.io/tinyreel/playground/#z=1VXLjus2DN37Kwhn0UU1giXbsjOFF3fRRRe3KND5AcWmY2EcyxCVyZ1-fSHZzutOP6AIsrBEHpKHFI9DHEEV2Y9cZSD3BIdjs8sOQkoJsyWPrhF7oPOhuVjXUbKDN9MhvQIhTtA7ewJ9sB8IfkD40zo_wF92RBa_v1s7AXmHvh2Q4pFtUU9gJm_BXywczuMR6bd49bsO3v7spmDq7Pk4wMH6AfAD3Sd0-pMBWdAwaHewZweDpggymOMAeurix2gv4EOKPEk8_vDgjR8RcpmxvID07WKXa9ABMQUy_2AjJVzQHAffVFkGvRnHZoc1Yl8ls_YDWHcwHtLv-T7nAqRUvIZvoqog_LP4y8uSK6gUl2ko2b5js5OHXJclXEznh0bwckGe7ITQaRqagqkF39mzx4hfgdhnP2NXAbvm6oodQa5wCY6jmWmjV8qMBZiqYKVcyxF92es6aY1rRwSMXG92RbEayb7qSr0ZtXq-mgj5QAvYucl4DWZqItTmsrVGqiK6rSXv-r4TSl2JWQfsRswzzilMTr6vltj5itLWnegwMa2dQAvIhWSiyEA7Zy8vLvRvaWeRXSMtgVcXuZTzlYtUX7vkIIr_cBHFs0uct_k8jkucrIZ0ewa_ULx4jS7TESbUjsEF9Tv02qVXxHu6rqS-Q1FKJgv1xOc24B1CoRSTpYB07cDr8irC3QauHjuop3awriGvnU-SXne4PpWMOM94ScuZFkxLpnMW6yq4Is5LLigZzE-3IqNkPo_XORQZl8S5kFwSzOiM7RoBJzM1GVcJzWZaB1GUvAyGe14SvIRV5HBG7Zt8SWJ4Z7FKUcb4QoUE4kJaqheKlwUxUfGyIiZqrgQxseeqJCYzrvbEpOCVJCYlrxQxmfM6IyYLXhfEZMnriphUfC_oKwrZ9WhbL-z_apQmvR3DR3xiK_GyCsSHVdTEVbT0Zm3ivclLvgfrzNFMzboZkoT0J4R5gfRtQCDU4AyFBTt10OtxDEvatLgsXLYs6k0czKIKDjXZiacR69eM5wTpH8tTorBTOiQPdoq2FBpu-3vJGLSHXrdIYPwSYER98-i1i16P-H_bO0G6idSTNDEIi9bbi3Z3aYcQ4Vxf9OcigsY_on-jZ01jd8o1ayJ8VLnXm5St-vQsaDcdfAz1tmV1sh9IoWgNo_E-qDBZQN0ON1xo7SmAjydLHvQEQ8hn1B5d4HEhrNOfcMDeukDZvw"><img src="https://muskec06.github.io/tinyreel/media/edits/tides-three-days-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=1VXLjus2DN37K4hk0UU1giVbcjKFF3fRRRe3KND5AcWmY2EcyxCVyZ1-fSHZzutOP6AYZABL5CF5KPJs4c22SK9AiCN03p3AHNwHQugR_nQ-9PCXG5Cl7-_OjUDBY2h6pHTkGjQj2DE4CBcHh_NwRPotXf1uonc4-zGaenc-9nBwoQf8QP8JrflkQA4M9MYf3NlDbyiB9PbYgxnb9DG4C4SYIs884gC6zH8UOge5Jzgc621-EFJKmBwF9LXYA50P9cX5lrIs4I8AwYYBoZA5K0rYvF3cDAcmZrABsv9gLSVc0B77UFd5Dp0dhnqLO8SuyiYTenD-YANsvhf7gguQUvMdfBNVBfGXp79CKa6h0lxuIkXuHeutPBRGKbjYNvS14GpGHt2I0Brq65LpGd-7c8CEX4HY5z9hV3suQAjJyyt4QrniZTgMdqK1H1LmLOJUJVNyqUd0qjO7rLG-GRAwNWe1K8vFSHZVq8xq1JjpaiLkAy_gpjrnO7BjnaBWl7WXUpfJbal523Wt0PrKzNK1GzPPOKf41Ip9NccuFpRm14oWM9u4EYyAQkgmyhyM9-7y4mMD536W-TXSHHhxkXM5X7lI_bVLAaL8DxdRPrukBzedh2GOk-9gs87NL5QuXpPLeIQRjWdwQfMOnfGbK-I9XVdS36FUkslSP_G5vvAWodSaSSVgs3TgdR6jeLeC68cOmrHpna8pGB-yrDMtLrOSE-c5VzSfGcGMZKZgqa6Sa-JccUFZb3-6FTll03m4vkORc0mcC8klwYTeurYWcLJjnXOd0WTH5SEKxVU03HNF8BLn2-OEJtTFnET_zlKVQqX4QscE0pTP1QvNlSQmKq4UMbHjqiIm9lwTkznXkpgUXCtiUnJdEZMFj_9LXsUrxat4pXlV0VcEsuvRuo3Y_9Vok3VuiB9pwBbaZRVpj5uoTpto7szSwnuTF6nBeXu0Y73shSwj8wnxtcDmrUcgNOAtxf06ttCZYYg73TY471s27_VVS-wsIh4NuZFvEtavOS8INn_Mg0Rxo7RIAdyYbCm223X3CtObAJ1pkMCGOcCA5ubRGZ-8HvH_dnf6ddO0JyVjENdscBfj79KOIeK5uZjPWTNteET_Rs8SyO6EbjJE-CiKrzflW-TpWf9usvkY6m3N6uQ-kGLRBgYbQhRtcoCm6W-40LhTBB9OjgKYEfqYz2AC-sjjTFhrPuGAnfORsn8B"><img src="https://muskec06.github.io/tinyreel/media/edits/tides-three-days-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- spin earth 15.5s..21.5s -360 repeat=2
- words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
+ spin earth 15.5s..21.5s -360 repeat=3
+ words tide 17.06s,17.96s,18.86s,19.76s,20.66s,21.56s,22.46s,23.36s,24.26s,25.16s,26.06s,26.96s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"

GPT-6.2 Sol
- path route "M397 190 A177 177 0 0 0 379.1 112.4" stroke=none fill=none
- spin earth 15.5s..21.5s -360 repeat=2
- words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
- spin ocean 15.5s..27.5s -26 origin=220,190
+ path route "M397 190 A177 177 0 0 0 357.6 78.6" stroke=none fill=none
+ spin earth 15.5s..19.5s -360 repeat=3
+ words tide 16.54s,17.57s,18.61s,19.65s,20.69s,21.72s,22.76s,23.80s,24.84s,25.87s,26.91s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
+ spin ocean 15.5s..27.5s -39 origin=220,190

Gemini 3.8 Flash
- spin earth 15.5s..21.5s -360 repeat=2
- words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
+ spin earth 15.5s..19.5s -360 repeat=3
+ words tide 16.52s,17.55s,18.57s,19.6s,20.62s,21.65s,22.67s,23.7s,24.72s,25.75s,26.77s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
```

</details>

### eclipse-longer

> Make totality last two seconds longer.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZQEgu51cPBhHeGDT-MfUEPR4FUjQiW2p_31DvGamd7ZOQFSUpVkZYon-FbbfmT6Cq13VwgdAfcNifnub-cGGA0zMZwp3IiGef15GsAMzXz_zfjQzU99YODONO4GwU11RwxuIOCrsRZGE-ru962JCcvCmza1-0Get_LLBn-_w8URQ2P8971j7bwbDHDnbpwePJGFIseXrEAwU3BwvlRPeJZKKRgdB_KVPKYaeDpXN-cbPhxG4wNIyfOnQj9UrWnoEOglQOiDJcgUiiyH5A9gZ40HWkRKgPv_qFIKbtRfulCViND21lZPdCRqy0Pd-9oS8DRAiUIeEbRaEW1by7zZEDTLposFlG1lcjJZ226gaxQmL1GcCjitiPrYyI2s5dhFFQqS52lY2Un9EZLmXiorIJkn9in4OjctC0jiaD6GRtkiv8Po7H2be5KXJyHLDObrsQSdSSGParmWx2QtgRpLbMCNFe6SjS6scIT8A9zV_VgVkanmNNUMwVUojjmQYar6wU3hECe5shFLyQhNCz6Mk-W1TcFpKpFhJN-7ppJw7YcK0-zA5g4YKz9OHjozjjQw3Lo1A2-zQS-mDvb-eUbSZC7_G6YZQ_LXa1haY22MymNawLWvb4u5mBvsPa55gmbJxR3C5AcIDoboyDTZ3F0yXLybYi5Xf3uqwxwpFLgnZrWdOWFz2kaxBiyGQBYIRbE7uD0Svp_aNKgdqHEHNtmr1ePMFMiYhxxByxUkjVKZ3gtJOKEoEV7j0r7vpEArFAWCSvWvMNnq8k_K5CBzFEp_AtGQZyhyjEZ7xMwidn2cGIoMFyF3HbGRRqpXq6rZTWlazF6VGoXCxa3Rq7Wzzs8TyTfU6vjFxuscdHqMm3EbU61Xi0vBSnAmOBesZ0cXac7AwVwu5CtM39GQMlpe_0SjH96wWEA5w-aHNyzEQ8MFqxhwDU3OkPz5y9Odbd8Qg6m94_2Qf5-Ifx4PfBE_xjPU7krgpiD2PD1PwxeGi3W3frhsMsWAGs-PMYOewRtPX3cyXzjS6-JG6G2gRgA7uDoOcHVD6Bj6sCX734kDmHMU0nk4k40_t539_w"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-before.jpg" width="200" alt="eclipse-longer: before"></a><br>[`eclipse.reel`](../evals/edit-bases/eclipse.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncXTFcvJtiLld_e2rCHCkUuCdmtZ0-YXvaRrEGLIZAlghluTu4OxK-n9pk1Q4scAe22avV48wUyJiHHKGQK0hqpbJiLyThhKJCeI1L976TgkKhKBFUWvwKk60u_6RMDjJHoYpPIAXkGYoco9EeMbOI_RAnhiLDRchdR2yllurVqmp2U5qWs1dlgULh4tbo1cYZ5-eJ5Btqdfxi43UORXqMm3Eb06JYLS4FK8GZ4FxwMTu6THMGDvpyIV9j-o6GzKLlq59oDPYNiwUUWax-eMNCPDRcsDkDrqHJGZI_f3m6sxlaYtCNd7wf8u8T8c_jgS_ix3iGxl0J3BTEnqfnyX5huBh3G-xlkykGVHt-jBkMDF57-rqT-cKRXh83wmACtQLYwdVxgKuzoWcYwpbsfycOoM9RSOfhTCb-3Hb2_wM"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncXTFcvJtiLld_e2rCHCkUuCdmtZ0-YXvaRrEGLIZAlghluTu4OxK-n9pk1Q4scAe22avV48wUyJiHHKGQK0hqpbJiLyThhKJCeI1L976TgkKhKBFUWvwKk60u_6RMDjJHoYpPIAXkGYoco9EeMbOI_RAnhiLDRchdR2yllurVqmp2U5qWs1dlgULh4tbo1cYZ5-eJ5Btqdfxi43UORXqMm3Eb06JYLS4FK8GZ4FxwMTu6THMGDvpyIV9j-o6GzKLlq59oDPYNiwUUWax-eMNCPDRcsDkDrqHJGZI_f3m6sxlaYtCNd7wf8u8T8c_jgS_ix3iGxl0J3BTEnqfnyX5huBh3G-xlkykGVHt-jBkMDF57-rqT-cKRXh83wmACtQLYwdVxgKuzoWcYwpbsfycOoM9RSOfhTCb-3Hb2_wM"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncXTFcvJtiLld_e2rCHCkUuCdmtZ0-YXvaRrEGLIZAlghluTu4OxK-n9pk1Q4scAe22avV48wUyJiHHKGQK0hqpbJiLyThhKJCeI1L976TgkKhKBFUWvwKk60u_6RMDjJHoYpPIAXkGYoco9EeMbOI_RAnhiLDRchdR2yllurVqmp2U5qWs1dlgULh4tbo1cYZ5-eJ5Btqdfxi43UORXqMm3Eb06JYLS4FK8GZ4FxwMTu6THMGDvpyIV9j-o6GzKLlq59oDPYNiwUUWax-eMNCPDRcsDkDrqHJGZI_f3m6sxlaYtCNd7wf8u8T8c_jgS_ix3iGxl0J3BTEnqfnyX5huBh3G-xlkykGVHt-jBkMDF57-rqT-cKRXh83wmACtQLYwdVxgKuzoWcYwpbsfycOoM9RSOfhTCb-3Hb2_wM"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncXTFcvJtiLld_e2rCHCkUuCdmtZ0-YXvaRrEGLIZAlghluTu4OxK-n9pk1Q4scAe22avV48wUyJiHHKGQK0hqpbJiLyThhKJCeI1L976TgkKhKBFUWvwKk60u_6RMDjJHoYpPIAXkGYoco9EeMbOI_RAnhiLDRchdR2yllurVqmp2U5qWs1dlgULh4tbo1cYZ5-eJ5Btqdfxi43UORXqMm3Eb06JYLS4FK8GZ4FxwMTu6THMGDvpyIV9j-o6GzKLlq59oDPYNiwUUWax-eMNCPDRcsDkDrqHJGZI_f3m6sxlaYtCNd7wf8u8T8c_jgS_ix3iGxl0J3BTEnqfnyX5huBh3G-xlkykGVHt-jBkMDF57-rqT-cKRXh83wmACtQLYwdVxgKuzoWcYwpbsfycOoM9RSOfhTCb-3Hb2_wM"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +3 −3 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0

GPT-6.2 Sol
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0

Gemini 3.8 Flash
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0

Qwen 3.8 Flash
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0
```

</details>

### refraction-glass

> Change the water to glass (n = 1.5).

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLjuM2ELz7KwoaBEgQgSApUZIT6BDkOnsJAuRMSZRFjEwaJL2y81X5hnxZQEq2Z7y7wOZku13V1S92v-APNTrZB23NL5j1YQpQJiinzQGLDMpBBpQCgzo4pTwOVnlYE62ys-eAguNHgxaMFMVPkGaAn-3iMdjF_IowKXh5VOiUGXCUb8pDwgcnF8zWvqFz9k0ZsnNKzahKeikqCl4S4dEd2hfaMc45TtYH5VrO4M9du1g3-N0uqEtA0GFWKDjNixLZX9N1SyLq-Qxe_61azrGoaG1rSjHqeW5fVKPUWO-c6sOWZ0lz1lDwPb2wO4xVJa263ayNgj-7UfbqBiyK9dOHmEL7Uo9doSoseghTy9foZqkdBM9Z1SCT2m0BsXJzvx-7om8gTT9Z1_ogXdiIa0yC55xSZOnX95BToMa6o5zBGpHXNH3wprzHudHWOBkRGKSf2jIXsKeWbqkGJ1MZIzlVpRY5rx_JjuPAqurZSXFzcpJhgpNXhuxTI9BQvLJGgDU0-7qLYs3JWKPuZI7s08bCKy8rUoDXNam-w0WvXT8rnCYbrEEj8oZCbGUbx7EaxFpmycAqmjPGkZXi339uJX5go8CG5eCU51xwZAX_JnYdqcMsvUfJaR5niRX0ErO4B3jPoG8GNqjb0KzFWx1sQ8l5zvYUjFeXpvkwlE_tWlCWNOZZ7mmiPIrUSNFtEhV6eWqdPZvhPV8pA0GbxBNFmfOK_x--U3K-6wpefJvPnwZlN8pBbY-YekIoEX43xGzS9DBPCPe70c6zXW7tXI2IY9JG1B3PwT0hBSmeGTfzncNX3e2hCBIBgtTPvMoTUr9TwujssaU_PMFqT0jzwf0DGGUer4kmJUaTVPwrDiBbjexh5GBFNBWxGsmU5ilfhyJP7c5T01hJ9hEp7sjUCx5ryVMxd15eEb8he01BBCc_q9lDm0dgsYs-x9kEPUMH9M56r3xKA3GHaRPsuidJljz-TGPC2W9hXfHbatTb4kWwi3QDwqR96rgakkaOTvXy7NW2pbVP10JFga-5_90e4yHS6d6M1oUrRv1Z3a5RHgW_uEhh0hEYFvvR2Z-TTIrLdL3foOh5e6zxHPntHkVn7_L66GctYypNxJykCzibQbntkKwVsAY6eCzyCnsOObzF1Z7jU4tBa5O4i7PmgNO8avwH"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-before.jpg" width="200" alt="refraction-glass: before"></a><br>[`refraction.reel`](../evals/edit-bases/refraction.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLjuM2FNz7FAU1AiSIQJCUKMkJtAiy7dkEAbKmJMoiWiYNkh7ZOVXOkJMFpGS72zMDTFYynl9VvS_fC_5Qo5N90Nb8glkfpgBlgnLaHHCYpfeQAaXAoA5OKY-DVR7WRKvs7DmAN_jRoAUj4idIM8DPdvEY7GJ-RZgUvDwqdMoMOMo35SHhg5MLZmvf0Dn7pgzZOaVmVCW9FBUFL4nw6A7tC-0Y5xwn64NyLWfw565drBv8bhfUJSDoMCsUnOZFieyv6brlEPV8Bq__Vi3nWFS0tjWlGPU8ty-qUWqsd071AYsMyqGkOWso-J5e2N2NDcUo6t2sjYI_u1H26uZYFOvXh5hC-1KPXaEqLHoIU8vX6GapHQTPWdUgk9ptAbFyo9-PXdE3kKafrGt9kC5swDUmwXNOKbLUiO8Bp0CNdUc5gzUir2n68Ka8x7nB1jgZERikn9oyF7Cnlm6pBidTGSM4VaUWOa8fyY7jwKrqmaS4kZxkmODklSH71Ag0FK-sEWANzb5OUaw5GWvUHcyRfdpQeOVFTTh4XZPqOyh67fpZ4TTZYA0akTcUYivbOI7VINYySwZW0ZwxjqwU__5zK_HDNwpsvhyc8pwLjow33_RdR2rdnJLTPM4SK-glZnEP8J5B3wxsULehWYu3EmxDyXnO9hSMV5emuQ1lVdKqe2rXgrKkMc9yTxPkUaRGim6TqNDLU-vs2Qzv8UoZCNoknCjKnFf8_-CdkvNdV_Di23j-NCi7UQ5qW2LqCaFE-N0Qs0nTwzwh3O9GO892ubVzNSKOSRu97v4c3BNSkOIZcTPfMXzV3RZFkOggSP2Mqzwh9TsljM4eW_rDk1vtCWk-0D8co8xjm2hSYjRJxb_iALLVyB5GDlZEUxGrkUxpnvJ1KPLU7jw1jZVkHz3F3TP1gsda8lTMnZdXxF_IXlMQwcnPavbQ5hFY7KLPcTZBz9ABvbPeK5_SQHzDtAl2DYJkifFnGhPOfgvrE789jXp7eBHsIt2AMGmfOq6GpJGjU708e7W90tqna6GiwNfof7fHeId0OjejdeGKUX9Wt2OUR8EvDlJYlAlXpBf_I92fk0yay3S9X6HIva1rPEh-u0iR7l1mH3nWQqbiRJ-TdAFnMyi3nZK1BtZAB49FXmHPIYe3uNpzXLYYtjYJuzhrDjjNq8Z_"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVBjuM2ELz7FQUNFkgQgSApUdJkoUOQ6-wlCJAzJbVsYTSkQdKrcU75Rn6RN-QpeUlASrZ3nB1gc5LR7urqrm52O6IZVclfi4pDlkx5dPv2gXdCSomj9YFcKwX8qWsX6wa_e8AvNDrdh8maHzFP-0MAmUBuMnvsZ-09dECpMNDeEXnsLXlYE626s6cA2eA7gxaCqe-hzQA_28VjsIv5iHAgeP1CoHGkPmAyWHQghxf9TB4aPji9YLb2GZ2zz2TYbhfoNSBMYSYUkudFiey3w3lLriMz-Ax--p1aKbFQtLY15xineW4fqCEa652LbCtVyXPRcMhH_iqubqIqedXt5skQ_MmNuqeLY1GsXx9iQu1DPXYFVVimIRxauWY368lByVxUDTI9uS0hUW7hH8eu6Bto0x-sa33QLmzANSclc8k5sqTwt4BTosa6Fz1DNCqvefrIprzmucHWPAVTGLQ_tGWuYI8t30oNTicZIzipUqtc1rdix3EQVXUfpLgEOepwgNNngexTo9BwPIlGQTQ8-3qIYq3JWENXsET2aUPhSRY1k5B1zapvCNFPrp8Jx4MN1qBRecOhNtnGcawGtcqsBUTFcyEkslL9_ddF4ptvJNh8JSSXuVQSmWze9V1Han0SpeR5nCVR8NdYxTXBawV9M4iBLkOzircG2IZSylw8cghZvTbNm6G8a9eCsuSxzvKRJ8hNpEarbqOo0Otj6-zJDF_iiQwUbxJOFWUuK_l_8I70fOVVsngfL-8GZTfqgbZHzD1jnCm_G2I1aXqEZ0z63Wjn2S6Xdq5GxDFpo9fVX0J6xgpW3CMu5itGrrzbQ1EsOihW3-Mqz1j9BRNGZ19a_uHOrfaMNW_C3xwjze018cQkeKKKf8UBFKtR3IwSooimIqqRTGme8nUo8tTuPDVNlOwxeqqrZ-qFjFrKJObO6zPiL2RPKYng9Geafdyx18RiF32OkwnTjCmgd9Z78qkMxB02mWDXJFiWIv7AY8HZT2Hd3dtqnLbFi2AX7QaEw-RTx2lIHDk66vXJ07alJ5_OAEWCr4X_2b7EAzOlOzJaF84Yp890uTJ5JPzPpQkLmXBG2vhvw_16d2bevS4xWKwr6f3PH3_6S4Vv462CJpGi91G7gJMZyG0nZdXCGkzBY9Fn2FPI4S3O9hQfXUx_MiuTs2aP47xy_As"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLjuM2FNz7FAU1AiSIQJCUKMkJtAiy7dkEAbKmJMoiWiYNkh7ZOVXOkJMFpGS72zMDTFYynl9VvS_fC_5Qo5N90Nb8glkfpgBlgnLaHHCYpfeQAaXAoA5OKY-DVR7WRKvs7DmAN_jRoAUj4idIM8DPdvEY7GJ-RZgUvDwqdMoMOMo35SHhg5MLZmvf0Dn7pgzZOaVmVCW9FBUFL4nw6A7tC-0Y5xwn64NyLWfw565drBv8bhfUJSDoMCsUnOZFieyv6brlEPV8Bq__Vi3nWFS0tjWlGPU8ty-qUWqsd071AYsMyqGkOWso-J5e2N2NVSWtut2sjYI_u1H26uZYFOvXh5hC-1KPXaEqLHoIU8vX6GapHQTPWdUgk9ptAbFyo9-PXdE3kKafrGt9kC5swDUmwXNOKbLUiO8Bp0CNdUc5gzUir2n68Ka8x7nB1jgZERikn9oyF7Cnlm6pBidTGSM4VaUWOa8fyY7jwKrqmaS4kZxkmODklSH71Ag0FK-sEWANzb5OUaw5GWvUHcyRfdpQeOVFTTh4XZPqOyh67fpZ4TTZYA0akTcUYivbOI7VINYySwZW0ZwxjqwU__5zK_HDNwpsvhyc8pwLjow33_RdR2rdnJLTPM4SK-glZnEP8J5B3wxsULehWYu3EmxDyXnO9hSMV5em-TCUT-1aUJY05lnuaYI8itRI0W0SFXp5ap09m-E9XikDQZuEE0WZ84r_H7xTcr7rCl58G8-fBmU3ykFtS0w9IZQIvxtiNml6mCeE-91o59kut3auRsQxaaPX3Z-De0IKUjwjbuY7hq-626IIEh0EqZ9xlSekfqeE0dljS394cqs9Ic0H-odjlHlsE01KjCap-FccQLYa2cPIwYpoKmI1kinNU74ORZ7anaemsZLso6e4e6Ze8FhLnoq58_KK-AvZawoiOPlZzR7aPAKLXfQ5ziboGTqgd9Z75VMaiG-YNsGuQZAsMf5MY8LZb2F94renUW8PL4JdpBsQJu1Tx9WQNHJ0qpdnr7ZXWvt0LVQU-Br97_YY75BO52a0Llwx6s_qdozyKPjFQQqLMuGK9OJ_pPtzkklzma73KxS5t3WNB8lvFynSvcvsI89ayFSc6HOSLuBsBuW2U7LWwBro4LHIK-w55PAWV3uOyxbD1iZhF2fNAad51fgP"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +7 −7 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLjuM2FNz7FAU1AiSIQJCUKMkJtAiy7dkEAbKmJMoiWiYNkh7ZOVXOkJMFpGS72zMDTFYynl9VvS_fC_5Qo5N90Nb8glkfpgBlgnLaHHCYpfeQAaXAoA5OKY-DVR7WRKvs7DmAN_jRoAUj4idIM8DPdvEY7GJ-RZgUvDwqdMoMOMo35SHhg5MLZmvf0Dn7pgzZOaVmVCW9FBUFL4nw6A7tC-0Y5xwn64NyLWfw565drBv8bhfUJSDoMCsUnOZFieyv6brlEPV8Bq__Vi3nWFS0tjWlGPU8ty-qUWqsd071AYsMyqGkOWso-J5e2N2NVSWtut2sjYI_u1H26uZYFOvXh5hC-1KPXaEqLHoIU8vX6GapHQTPWdUgk9ptAbFyo9-PXdE3kKafrGt9kC5swDUmwXNOKbLUiO8Bp0CNdUc5gzUir2n68Ka8x7nB1jgZERikn9oyF7Cnlm6pBidTGSM4VaUWOa8fyY7jwKrqmaS4kZxkmODklSH71Ag0FK-sEWANzb5OUaw5GWvUHcyRfdpQeOVFTRh4XZPqOyh67fpZ4TTZYA0akTcUYivbOI7VINYySwZW0ZwxjqwU__5zK_HDNwpsvhyc8pwLjow33_RdR2rdnJLTPM4SK-glZnEP8J5B3wxsULehWYu3EmxDyXnO9hSMV5em-TCUT-1aUJY05lnuaYI8itRI0W0SFXp5ap09m-E9XikDQZuEE0WZ84r_H7xTcr7rCl58G8-fBmU3ykFtS0w9IZQIvxtiNml6mCeE-91o59kut3auRsQxaaPX3Z-De0IKUjwjbuY7hq-626IIEh0EqZ9xlSekfqeE0dljS394cqs9Ic0H-odjlHlsE01KjCap-FccQLYa2cPIwYpoKmI1kinNU74ORZ7anaemsZLso6e4e6Ze8FhLnoq58_KK-AvZawoiOPlZzR7aPAKLXfQ5ziboGTqgd9Z75VMaiG-YNsGuQZAsMf5MY8LZb2F94renUW8PL4JdpBsQJu1Tx9WQNHJ0qpdnr7ZXWvt0LVQU-Br97_YY75BO52a0Llwx6s_qdozyKPjFQQqLMuGK9OJ_pPtzkklzma73KxS5t3WNB8lvFynSvcvsI89ayFSc6HOSLuBsBuU2orUG1kAHj0VeYc8hh7e42nNcthi2Ngm7OGsOOM2rxn8"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +8 −8 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- rect water 40,180 290x100 fill=#16406b
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- text a2 202,252 "32°" size=15 fill=#ffd166
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same bend makes a straw look broken.
+ rect water 40,180 290x100 fill=#1d3f57
+ text lwater 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L237.2 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 202,252 "28°" size=15 fill=#ffd166
+ say 0.5s "Light travels in straight lines, until it crosses from air into glass."
+ say +0.3s "At the surface it bends toward this dashed line, because light is slower in glass."
+ say +0.3s "Coming in at forty five degrees, it goes on at about twenty eight."

GPT-6.2 Sol
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- text a2 202,252 "32°" size=15 fill=#ffd166
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
- say +0.3s "That is why a straw in a glass looks broken at the surface."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same effect in water makes a straw look broken.
+ text lwater 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L237.2 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 202,252 "28°" size=15 fill=#ffd166
+ say 0.5s "Light travels in straight lines, until it crosses from air into glass."
+ say +0.3s "At the surface it bends toward this dashed line, because light is slower in glass."
+ say +0.3s "Coming in at forty five degrees, it goes on at about twenty eight."
+ say +0.3s "The same effect makes a straw look broken at the water’s surface."

Gemini 3.8 Flash
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- text a2 202,252 "32°" size=15 fill=#ffd166
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same bend makes a straw look broken.
+ text lwater 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L237.2 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 202,252 "28°" size=15 fill=#ffd166
+ say 0.5s "Light travels in straight lines, until it crosses from air into glass."
+ say +0.3s "At the surface it bends toward this dashed line, because light is slower in glass."
+ say +0.3s "Coming in at forty five degrees, it goes on at about twenty eight."

Qwen 3.8 Flash
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- text a2 202,252 "32°" size=15 fill=#ffd166
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
- say +0.3s "Light from the part under water bends on its way out, so you see it in the wrong place."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same bend makes a straw look broken.
+ text lwater 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L237.1 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 202,252 "28°" size=15 fill=#ffd166
+ say 0.5s "Light travels in straight lines, until it crosses from air into glass."
+ say +0.3s "At the surface it bends toward this dashed line, because light is slower in glass."
+ say +0.3s "Coming in at forty five degrees, it goes on at about twenty eight."
+ say +0.3s "Light from the part under glass bends on its way out, so you see it in the wrong place."
```

</details>

### lever-three-metres

> Move the light weight out to 3 metres instead of 2, so the seesaw tips the other way.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXNcrM2FN3zFGfIsoSRxI9xOiy-XTfddaZrGS5GExkRSQSnL9IH6ot1hHBqp99kBRbnnHvuj6-e8MdI0PRO9gUrqfPo4dWFHHrlvJw6Qk-d6snBj4ST1OEsh8DrGdKD4wKvZgcJR-TkCnmWanLhyyfi1_AUATlSPN91HJTP8QOdNetJWixuj-PkhWAXTXliiTTqkl2LmkFUDqdz-8ROXAiB2ThPtuU13HJqV2N7lySeriEHrwmFYFlRIv3MMYVTf1ErxJ5re2AMg9K6faKGaDgks9EfmNW78UgFKzJRC4jiEJ-CZaIQ6c44DqeiaxJLnceJ5AUHlglRomDs2sC2Ysd1jSxrirhxBS9ZxpsSJbuWDLYtd9gwNLI6QU1tEItpjBq8ZpngDGko-e6fF__3v5dETe24xlh6hairjB8bFOwq6rtYJcliGB5jaQ3RhFg1Un4Xi38XS6-RTG8cvGIZZ7tT_PP3NhwtxE2oekzUzC27kQXEcSfzBzL_St6db-TYrGHRnV0uSCteZ6IRqMoyPgsW2valXaS1mh3Bmu4VVVNloqhRlJm41aY-HUTDEq2mMO8WZZBhDDULcjWct-aVQlt73hNW1fuxrdDJubVmmfpEdWbCvLgRpSgzXteQ1pr1uTfrFLMp2KfKMPQBEfMZZE_76DKX5yyvXOJmNcXx4nnl8lzklcMzZzBWndXUbkMpGpB01KrJLD7K0BvPQmGLjVW65GLeKczEMa9dnnOe1w7etDXL2D35Lh6PyMLh23Db_25rIo8Wo_bXTma332Ifi-hzKxQ_5iIQg7dkXrT7zz8vw4fGYSarTN8KXNTUsrzcnUoLwWJlhMNzczO6d__e6FaBre93DG9alj3zB2Di5AcCBOmP217btpw3q7T9tqJGku-KLJzqKU83xi8sLxzS38gS_GrwqrQ5W3lxcMrDTIQLeUsYrIm7cNszGeTUb19v-DuomTag8eNPQ_0eMgoAvW3ufYGbxcObzcKm4mKIbbHGZG7791Htz1F6dGaZvINyP78OXjbZeBZs0tsidXyNh341j6rfrfeXcG9cpNZxDAZpvxQHWg0-3C6h3B9b8_I0-Rc"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-before.jpg" width="200" alt="lever-three-metres: before"></a><br>[`lever.reel`](../evals/edit-bases/lever.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLcqw2EN3zFafwMpjSAzB2isXdZZNdqrLWQDOorEFcSRg7P5IPyo-lhJibGd-UVyqkc_qc7hatB_wxEQy9kXvBRvo8BQR9IY9B-6DmnjBQrwfyCBPhpEzcKyHweoYK4Lgg6MVDwRN5tUGdlZ59PPmB-DWuMiInSvt2DbuYhw5Q85BixGMbJnLY1EeJb-id3U7KYfWHvlcXglsNlZkjMmgq9i4bBlF7nM7dAztxIQQW6wO5jjfw66nbrBt8lgV6j7kFQ5CCFbJC_iP3HF7_RZ0QRw26J8YwamO6B2qJxqdsseYDi36zAblgshCNgJBPaRWsEFLkB-N5PMm-zRz1ASdSFzyxQogKkrH3Fq4TB65vVdVQwk0beMUK3lao2HvF4LrqgI1jq-oT9NzFYCmNyYA3rBCcIY-tOPxz-bP_oyR67qYtaZkNoqkL_txCsnfR3GhVpOQ43msZA9FGrQY5v9HiX2mZLZHpOwevWcHZ4RT__L1fmg7iGqi-T9QuHbuSBcTzQeZ3ZP6ZfDjfyalZ42p6t16Q17wpRCtQV1VaJYtt-9QuMkYvnuBs_4q6rQshG8iqENfaNKcn0bLM6Dn-Bw5VDMMYGhbDNfDB2VeKbR34QNj0EKauRq-Wztl1HjLd2xnL6idUoip400A5Z7fHwW5zykayH1HGcYiIlM-oBjquLvNlycraZ37Rc7pevKx9WYqy9njkDNbps567_VKKFqQ8dXq2a0hh6DsvYmHlzqp8drFvFO_Ec9n4suS8bDyC7bhgBbtl3wjyBJUe4iu9_cfbu8iTxxT8cyuL67fcv2WejO6V4s-liMRoLltW4_9LgFfxoPVYyGk7dAIXPXesrA6nykGwVBrh8dhejR7tvzW6l2Bv_A0j2I4Vj_wOmHn1gQhB_u068NLosptywz6jJlJvmhy8HqjMd8YvrJQe-W_kCGGzeNXGnp26eHgdYGfChYIjjM6mIbkPmmKfjPH0ir-B2vlmXP4s9XvMKALMPtKPyW7XgGARJkdHHJ9E9tl6m87dJL6L_OekAnq7zsFD-_9_M172LNNetKw9DPkYVs37RjrafdxH_2rmv8RH5qKMSVdjVO5TwWD0GOJTFFvwsTe0zLN_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLcqw2FNzzFV14GUzpAQx2ioV3-YBUZa2Bw6CyBnEljbHzI_mg_FhKiHFmfG95RSF1n9PnQeOIDJqKvcuGQdQex1P3wI5cCIHF-kCu4w385dit1g0-e8CfE8HQG7lnrKRPU0DQZ_IYtA9q7gkD9XogjzARjsrEsxICryeoAI4zgl48FDyRVyvUSenZx5tPxO_xKSNyonS-UXTYDmyYyGFVHyVe0Du7HpXDxe8ZvToT3MVQmWWB3qO6YAhSsEJWyD_V5_D6b-qE2KvoDoxh1MZ0D9QSjYdsseYDi36zAblgshCNgJCH9BSsEFLkO-NpPMq-zRz1AUdSZxxYIUQFydh7C9eJHde3qmoo4aYVvGIFbytU7L1icF21w8axVfUReu5isFTGZMAbVgjOkMdm7vq5_Fn_Pj49d9OacpkVoqkL_tRCsnfR3OSqSMlxvM9lDEQbczXI-U0u_l0usyYy_eDgNSs425Xi33-2sXcQ10D1faF26diVLCCedjK_I_Ov5F35Rk7DGi-md5cz8po3hWgF6qpKT8ni2L6Mi4zRiyc427-ibutCyAayKsS1N83xIFqWGT3HTXaoYhjG0LAYroEPzr5SHOvAB8KqhzB1NXq1dM5e5iHTvZ2xXPyESlQFbxoo5-z6ONh1TtVI9hllHIeISPWMaqB9dZkvS1bWPvOLntN68bL2ZSnK2uORM1inT3rutqUULUh56vRsLyGFoR-8iI2VG6vy2dm-UdyJp7LxZcl52XgE23HBCnbLvknIE1R6iO_ybSaxTZEnjSn411EW13e5vcs8Cd06xZ9KEYlRXLZcjP-_AF7Fi9ZjIaft0Amc9dyxstqVKgfBUmuEx2N7FbqP_1bo1oJt8DeMYDtWPPI7YObVByIE-cvVsjY3CnZVbtg8ZyL1psnB64HKfGP8xkrpkf9BjhBWi1dt7Mmps4fXAXYmnCk4wuhssrnNaAqoedhur_gbqJ1v7O_nVC_RHR3taF9sYBM_1-iWV6dedpfcC7mz07twf00qoLeXOXho_2urf97UpbOU-0gq-K3gdGrnryq_cezn-FM4K2PSIozKfWkPjB5D_HXEhn9s4yvz7D8"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLcqw2FNzzFV14GUxJ4mHsFIu7yya7VGWtgcOgsgZxJWHs_Eg-KD-WksTczPimvKIQ3af7PDh6wB8zQdMb2RfspM6zh1cXchiV83IZCCMNaiQHPxNOUoezEgKvZ0gPjgu8Wh0kHJGTO-RZqsWFLz8Qv4ZnFZAzpfNIUT4eGD-TxS4_SnzDYM1-khabOxSdvBDspqnMLJFGW7P3qmUQjcPp3D-wExdCYDXOk-15C7ed-t3Y0WWZp_eQjdeESrCiqpH_yDaHU39RL8SRdf_EGCaldf9AHdH0lK1Gf2BVb8YjF6wqRCsgqqf0FKwQlcgPxvN0qoYuszR4nEhe8MQKIWpUjL13sL04cEMn65YSbt7Ba1bwrkbN3msG29cHbJo62Zyglj4ES2nMGrxlheAMeSj-4Z9XP_s_SqKWft6Tlt4h2qbgzx0q9i7aG62aZDVN91paQ3RBq0XOb7T4V1p6T2T6zsEbVnB2OMU_f8cx6SGugZr7RM3asytZQDwfZH5H5p_Jh_NITs2aNj3Y7YK84W0hOoGmrtOzYqFtn9pFWqvVEawZXtF0TSGqFlVdiGtt2tOT6Fim1RIm36IOYRhDy0K4Fs5b80qhrSMfCbsa_dw3GOTaW7MtY6YGs2Dd3Ixa1AVvW0hrzf44mn1J2VTsR5RpGgMi5TPJkY7RZa4sWdm4zK1qSePFy8aVpSgbh0fOYKw6q6WPQyk6kHTUq8VsPoWh77wIha0iq3bZxbxRmInnsnVlyXnZOnjTc8EKdsu-EeQJWjmIr_Tijxe7yJPHFPxzK4vrexXfqzwZjZXiz6UIxGAuWzft_kuA1-FD57CSVWbsBS5q6VlZH06lhWCpNMLhsbsaPdp_azSWIDb-huFNz4pHfgfMnPxAgCD_dl1xcXt5s0s7xh01k3xTZOHUSGUeGb-wsnLIfyNL8LvBq9LmbOXFwSkPsxAu5C1hsiatxbhoCshljF-v-BuoWW7W5c9Sv4eMAkDHJX7scrN5eAM_WzriuCQSd-ttOneb-C7yn7P0GMy2eAfl_v-WeIlG01kSO5H0LuaeTs3yyfBXy_4l3CcXqXWaiUnaT5WCVpMPt06o_UfsZJln_wI"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLcqw2EN3zFafwMpiSxMPYKRZ3l012qcpaA82gsgZxJWHs_Eg-KD-WksTczPimvFLROqf79IPWA_6YCZreyL5gJ3WePby6kMOonJfLQBhpUCM5-JlwkjrYSgi8niE9OC7wanWQcERO7pBnqRYXbn4gfg1nFZAzJXukKB8Nxs9kscuPEt8wWLOfpMXmjohOXgh201Rmlkijrdl71TKIxuF07h_YiQshsBrnyfa8hdtO_W7s6LLM03vIxmtCJVhR1ch_ZJvDqb-oF-LIun9iDJPSun-gjmh6ylajP7CqN-ORC1YVohUQ1VM6BStEJfKD8TydqqHLLA0eJ5IXPLFCiBpVy9472F4cuKGTdUsJN-_gNSt4V6Nm7zWD7esDNk2dbE5QSx-cpTRmDd6yQnCGPBT_0M-rn_UfJVFLP-8plt4h2qbgzx0q9i7am1g1yWqa7mNpDdGFWC1yfhOLfxVL74lM3zl4wwrODqX45-84Jj3E1VFzn6hZe3YlC4jng8zvyPwz-VAeyalZ06YHu12QN7wtRCfQ1HU6Kxba9qldpLVaHcGa4RVN1xSialHVhbjWpj09iY5lWi1h8i3q4IYxtCy4a-G8Na8U2jrykbCr0c99g0GuvTXbMmZqMAvWzc2oRV3wtoW01uyPo9mXlE3FfniZpjEgUj6THOkYXebKkpWNy9yqljRevGxcWYqycXjkDMaqs1r6OJSiA0lHvVrM5pMb-s6LUNgqsmqXXcwbhZl4LltXlpyXrYM3PResYLfsm4A8QSsH8VW8-OPFLvKkMTn_3Mri-l3F7ypPQmOl-HMpAjGIy9ZNu_8S4HW46BxWssqMvcBFLT0r60OptBAslUY4PHZXoUf7b4XGEsTG3zC86VnxyO-AmZMfCBDk364rLm4vb3Zpx7ijZpJviiycGqnMI-MXVlYO-W9kCX43eFXanK28ODjlYRbChbwlTNaktRgXTQG5jPH2ir-BmuVmXf4c6veQUQDouMSPXW42D2_gZ0uHH5eCxN16m87dJr7z_OcsPQazLd5Buf9_JV5ilskWJCsHTS64lUs0pKuo4977Vzv_JTwrF6l1Go1J2k8Fg1aTD49PaMFHbGiZZ_8C"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +7 −7 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
+ # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 3 m the 1 kg outweighs it and tips the other way. A crowbar uses the same rule.
+ move lw 9.6s..11.6s to=120,0 ease=inout
+ spin beam 11.6s..13s 20 origin=220,228 ease=inout
+ words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 3 m = 3"
+ say +0.3s "Move the light weight out to three metres, and the seesaw tips the other way."
+ say +0.3s "What counts is weight times distance: two times one is less than one times three."

GPT-6.2 Sol
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
+ # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 3 m the 1 kg tips it the other way. A crowbar uses the same rule.
+ move lw 9.6s..11.6s to=120,0 ease=inout
+ spin beam 11.6s..13s 20 origin=220,228 ease=inout
+ words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 3 m = 3"
+ say +0.3s "At three metres, the lighter weight tips the seesaw the other way."
+ say +0.3s "What counts is weight times distance: one times three beats two times one."

Gemini 3.8 Flash
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
+ # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 3 m the 1 kg tips it the other way. A crowbar uses the same rule.
+ move lw 9.6s..11.6s to=120,0 ease=inout
+ spin beam 11.6s..13s 20 origin=220,228 ease=inout
+ words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 3 m = 3"
+ say +0.3s "Move the light weight out to three metres, and the seesaw tips the other way."
+ say +0.3s "What counts is weight times distance: one times three beats two times one."

Qwen 3.8 Flash
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- rect beam 70,224 300x8 r=2 fill=#c8a46e
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
+ # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 3 m the 1 kg tips it the other way. A crowbar uses the same rule.
+ rect beam 70,224 360x8 r=2 fill=#c8a46e
+ move lw 9.6s..11.6s to=120,0 ease=inout
+ spin beam 11.6s..13s 20 origin=220,228 ease=inout
+ words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 3 m = 3"
+ say +0.3s "Move the light weight out to three metres, and the seesaw tips the other way."
+ say +0.3s "What counts is weight times distance: two times one is less than one times three."
```

</details>

### doppler-three-semitones

> Make the pitch drop three semitones instead of two.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh12kcclx_wALbVGRGRRIKXxOF8fkJI99u6OgfXFBorVxWa1SNQL_ukJv9tpGsiBuo6a-VdoeONohLfL2Hr05rUnB-1hZjT2SB56bDHYEznYsaGA99pj0t5Tm-BAjV48Ye4JjXY4LGPTk8cyReik34JET7qNQn5ypFsf1o6wy4wD9WZs2c4RDcgVf09zDqk8Dq_1Cz8IKSUm62dytRDwy6E-Wdd66KU1tj4u3jS7md5nzGYeCKnkSaqw__6oe3jzH9VS4kTmtZ_rgnN0ZhjqFyqJumLnqJnhrG7BE5nx2I1SG0d0skqL3WBGwqBHCpxCBk7897Oz_1L9UnWHtClxMu3c1xKt9n0tVCLkzjR2xNkuUJwnUigsntzaU6qu9Vsr8URnuwyRLSqJ_dku2xFEuvW0brZrjGsGwkmg4onMJWSxnWy0I12li7ZNu2ZrLYWdan4tlRBp-WRtClHmT9YqyFQ9WZtBlvLJ2hxp-qxXBdLiWa9KKPmsVxVU8axXgiOTP2tWvA_hTodvPJPI-buUcHX2g2vT6AOyPJFKQZbvItDSOxrMWDfaXToa9HFCwROpBC5XrOsynekLMV6B3iDLeSIKjv36NF3uQP79Ne66VuT52nusHiyE3KrjC_agWJFOu24t7nRL23vCPWOcZX53tG_rA6c8Y6LwmG2dSZ5wkPZUh3dBu920DH473IU3kTO2rTnLcDRjzZlc9U8CimWeMcVyD86qnW_0cINXAeWCMXG3xaW4uJI2SCJjhWcsY-Wd3gUXnMlHkhLlLW9DU-Ss8owVd5oXVAimHmmmqG55G6pQMuEZK9eGrqoXXMjVks9UFYS4JW5whoqlwZO1p6vsBRfp6sxnshmEvCVucA7Bo9eCfzOpj5XskW4OkX7QNrAIZyhWa-7n9bGSPx5YAaFuiRtchmNE09M73Q-8eDy0EiK7JW5wFbaLrqtv5vaxUj4eXAVR3BIvHzMPO0bns29md7NUPZ5eYJa3zBXvDar4TWR-BcKjoC7j2I12Jg_l8VUlf6nkqV9wpmLQqWdn8GaHmjMhN2khg1lfVPKnSh7-fqLi9RnhI8P-b-NnGjHba2ZbU1rrTMhYk_YxMrB9rPmFs9Rj_4duejgzvsJ4hAc_7ADbrXkvgadxjjmsc_aIU0_uI8qdtIeeMfd6xtEeaZzvtb-EVJdc6U2vPYWOPOxpXJNfAm8D4bzmwpAKYwoMm29Z817za4yDyVqzhsXQXtT5UfwMm09mbnq0zk7-XiyEwNWpkd4odji-kv8NdhzON_E0ntBRsCoEtNay_e5_"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-before.jpg" width="200" alt="doppler-three-semitones: before"></a><br>[`doppler.reel`](../evals/edit-bases/doppler.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh2yyGIvOeYHaKk1IiKLAimNx_n6gJTssXd3HMQXGyhWF5vVIlEv-Ksn_GGnaSAH6jpq5l-h4Y2jEd4uY-vRm9eeHLSHmdHYI3noscVgT-Rgx4YC3muPSXtPbYIDNXrxhLknNNrhsIxNTx7LFKGTfgsSPek2CvnJkW59WDvCLjMO1JuxZTtHNCBX_D3NOaTyOLzWL_wgpJSYrJ_J1ULAL4f6ZF3roZfW2Pq4eNPsZnqfMZt5IKSSJ6nC_sej7uHNP1RLiROZ136uC87RmWGoX6gk6oqdo2aGs7oFT2TGYzdKbRzRySotdoMZCYMeKXAKGTjx38_O_k31S9Ud0qbEybRzX0u02ve1UImQO9PYEWe7QHGeSKGweHJrT6m61m-txBOd7TJEtqgk9me7bEcQ6dbTutmuMa4ZCCeBiicyl5DFdrLRjnSVLto27ZqttRR2qvm1VEKk5ZO1KUSZP1mrIFP1ZG0GWcona3Ok6bNeFUiLZ70qoeSzXlVQxbNeCY5M_l-z4n0Idzp845lEzt-lhKuzn1ybRh-Q5YlUCrJ8F4GW3tFgxrrR7tLRoI8TCp5IJXC5Yl2X6UxfiPEK9AZZzhNRcOzXp-lyB_Ifr3HXtSLP195j9WAh5FYdX7AHxYp02nVrcadb2t4T7hnjLPO7o31bHzjlGROFx2zrTPKEg7SnOrwL2u2mZfDb4S68iZyxbc1ZhqMZa87kqn8SUCzzjCmWe3BW7Xyjhxu8CigXjIm7LS7FxZW0QRIZKzxjGSvv9C644Ew-kpQob3kbmiJnlWesuNO8oEIw9UgzRXXL21CFkgnPWLk2dFW94EKulnymqiDELXGDM1QsDZ6sPV1lL7hIV2c-k80g5C1xg3MIHr0W_LtJfaxkj3RziPSDtoFFOEOxWnM_r4-V_PHACgh1S9zgMhwjmp7e6X7gxeOhlRDZLXGDq7BddF19N7ePlfLx4CqI4pZ4-Zh52DE6n303u5ul6vH0ArO8Za54b1DFbyLzKxAeBXUZx260M3kojy8q-aaSp37BmYpBp56dwZsdas6E3KSFDGZ9e1HJV5X8998nWl6fET417P80fqYRs70mtzWrtc6EpDVpH4MD28eaXzhLPfZfddPDmfEVxiM8-2EH2G5NfQk8jXNMY52zR5x6ch-B7qQ99Iy51zOO9kjjfK_9e8h2yZXe9NpT6MjDnsY1_yXwNhDOazoM2TBmwbD5ljjvNb_EUJisNWtkDO1FnZ-F0LD5ZOamR-vs5O_FQhRcnRrpjWKH4yv532DH4XwTUuMJHQWrQkxrLdvv_gU"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKgXAh2yyGIvOeYHaKk1IiKLAkmNx_n6gJLssScZL-KLBBSrq7urSYKOaECu-Huac0jlcXitX_hBSCkxWR_I1ULAz4f6ZF3roefW2Po4e9PsAr0HBBMGQip5kirs_-wJv9tpGsiBuo6asIc3f1MtJU5kXvtQF5yjM8NQv1BJ1BU7R02As7oFT2TGl2qU2jiik1Va7AYzEgY9UuQUMnKWvw_O_kX1S9Ud0qbEybShryVa7ftaqETInWnsiLOdoThPpFCYPbm1plRd47dSlo7Odh4Wtqgk9mc7by2IdKtpTbZrjGsGwkmg4onMJWSxdTbaka7SRdumXbOVlsJONb-GSoi0fDI2hSjzJ2MVZKqejM0gS_lkbI40fdarAmnxrFcllHzWqwqqeNYrwZHJ_2vWch4a7RD3eCaR83cp4ersP45Now_I8kQqBVm-i0hL72gwY91od6lo0McJBU-kErgcsa7LdKYvxOUI9AZZzhNRcOx789qTu5yB_N_HuOtakedr7Uv0YCHkFj3Y08NgRTrtujW40y1t9wn3jHGW-d3RvtFqhmdMFB7B1pnkCQdpT3W8F7TbTfPgt-YuvImcsW3NWYajGWvO5Kp_ElAs84wplntwVu18o4cbvIooF4yJuxSX4OJK2iCJjBWesYyVd3oXXHAmH0lKlLe8DU2Rs8ozVtxpXlAhmHqkmaK65W2oQsmEZ6xcC7qqXnAhV0u-UlUQ4pa4wRkqlkZP1pqushdcpKszX8lmEPKWuME5BF-8FvzTpD5Wske6OUT6QdvAIvZQrNbcz-tjJX88sAJC3RI3uIxtLKand7ofePF4aCVEdkvc4CqmW1xXn-b2sVI-HlwFUdwSL5uZx4yL89mn2d0sVY-nF5nlLXPFe4Nq2ROZX4F4KajLOHajDeShPL6p5IdKnvqCM4WTfqM6OIM3O9ScCblJCxnN-vGiku8q-fnvCy2vz4hbDfs_jA80IlhoeONohPYwAa0zb-Qxab88HNh-ifmFs9Rj_103PZwZX2E84rUfM8B28HYe2wSexgA7B3TOHnHqyRFCv953J-2hA0KvA472SGO41_6tJ90mV3rTa0-xIg97GpdEPoG3kXDGYR6bHvMEPbZrcqzX-r3mN-rNuIqe4SdHuo3lLTp2bCg23OulW09b8smEpkfr7OTvxeJTcHVqpDdaKhxfyf8KOw7nJXQpcu3QUbQqPtNay_a7fwA"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh2yyGIvOeYHaKk1IiKLAimNx_n6gJTssXd3HMQXGyhWF5vVIlEv-Ksn_GGnaSAH6jpq5l-h4Y2jEd4uY-vRm9eeHLSHmdHYI3noscVgT-Rgx4YC3muPSXtPbYIDNXrxhLknNNrhsIxNTx7LFKGTfgsSPek2CvnJkW59WDvCLjMO1JuxZTtHNCBX_D3NOaTyOLzWL_wgpJSYrJ_J1ULAL4f6ZF3roZfW2Pq4eNPsZnqfMZt5IKSSJ6nC_sej7uHNP1RLiROZ136uC87RmWGoX6gk6oqdo2aGs7oFT2TGYzdKbRzRySotdoMZCYMeKXAKGTjx38_O_k31S9Ud0qbEybRzX0u02ve1UImQO9PYEWe7QHGeSKGweHJrT6m61m-txBOd7TJEtqgk9me7bEcQ6dbTutmuMa4ZCCeBiicyl5DFdrLRjnSVLto27ZqttRR2qvm1VEKk5ZO1KUSZP1mrIFP1ZG0GWcona3Ok6bNeFUiLZ70qoeSzXlVQxbNeCY5M_l-z4n0Idzp845lEzt-lhKuzn1ybRh-Q5YlUCrJ8F4GW3tFgxrrR7tLRoI8TCp5IJXC5Yl2X6UxfiPEK9AZZzhNRcOzXp-lyB_Ifr3HXtSLP195j9WAh5FYdX7AHxYp02nVrcadb2t4T7hnjLPO7o31bHzjlGROFx2zrTPKEg7SnOrwL2u2mZfDb4S68iZyxbc1ZhqMZa87kqn8SUCzzjCmWe3BW7Xyjhxu8CigXjIm7LS7FxZW0QRIZKzxjGSvv9C644Ew-kpQob3kbmiJnlWesuNO8oEIw9UgzRXXL21CFkgnPWLk2dFW94EKulnymqiDELXGDM1QsDZ6sPV1lL7hIV2c-k80g5C1xg3MIHr0W_LtJfaxkj3RziPSDtoFFOEOxWnM_r4-V_PHACgh1S9zgMhwjmp7e6X7gxeOhlRDZLXGDq7BddF19N7ePlfLx4CqI4pZ4-Zh52DE6n303u5ul6vH0ArO8Za54b1DFbyLzKxAeBXUZx260M3kojy8q-aaSp37BmYpBp56dwZsdas6E3KSFDGZ9e1HJV5X8998nWl6fET417P80fqYRs70mtzWrtc6EpDVpH4MD28eaXzhLPfZfddPDmfEVxiM8-2EH2G5NfQk8jXNMY52zR5x6ch-B7qQ99Iy51zOO9kjjfK_9e8h2yZXe9NpT6MjDnsY1_yXwNhDOazoM2TBmwbD5ljjvNb_EUJisNWtkDO1FnZ-F0LD5ZOamR-vs5O_FQhRcnRrpjWKH4yv532DH4XwTUuMJHQWrQkxrLdvv_gU"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh2yyGIvOeYHaKk1IiKLAimNx_n6gHr4MbvjxfpiA8XqYrNaJOoF_7SEv-wwdORATUPV-Ds0vHHUw9uprz1a89qSg_YwIyp7JA_d1-jsiRxsX1HAW-0xaO-pjnCgSk-eMLaESjscpr5qyWMaZuik34JES7qehfzgSNc-rB1hpxEHak1fs50j6pAq_h6nHFJ5HF7LF34QUkoM1o_kSiHgp0N5sq720FNtbHmcvKl2I72PGM3YEWLJo1hh__1R9_DmPyqlxInMazuWGedoTNeVL5QTNdnOUTXCWV2DRzLhczdKrRzRyCLOdp3pCZ3uKXAyGTjzvx-d_ZfKl6I5xFWOk6nHtpSotW9LoSIhd6ayPc52guI8kkJh8uSWnmJ1qV9bmU90tlM3s0UhsT_baT2CiNeels12lXFVRzgJFDySqYTM1pP1tqeLdFbXcVOtrcWwQ8kvpRIizp-sjSHy9MlaBRmrJ2sTyFw-WZsijp_1KkOcPetVDiWf9aqAyp71SnAk8lfNmu9DuNPhG08kUv4uJVyZ_ODaVPqAJI2kUpD5uwi0-I4G05eVdltHnT4OyHgklcB2xZom0YneiPMVaA2SlEci49gvT9N2B9Lvr3HT1CJNl97n6s5CyLV6fsEeFCvScdMsxY2uaX1PuGeMs8TvjvZteeCUZ0xkHqMtE8kjDtKeyvAuaLcbps6vh9t4Azlj65KzBEfTl5zJRf8koFjiGVMs9eCs2PlKdzd4EVAuGBN3W2zF2YW0QhIJyzxjCcvv9DZccCYfSUrkt7wVjZGywjOW3WluqBBMPdKMUdzyVlQhZ8Izli8NXVQ3XMjFks9UFYS4Ja5wgoLFwZOlp4vshot4ceYz2QRC3hJXOIXgs9eCf5jUdSV5pJtCxFfaCmbhDNlizf28rivp44FlEOqWuMJ5OMZsenyne8Wzx0PLIZJb4goXYbvZdfVhbteV_PHgCojslrh9zDzsODuffJjdzVLxeHqBmd8yF7w1KOZvIvELEB4FtY1j19uRPJTHFxV9U9Ev_oIzNUeccnQGb7YrORNyFRUy2PTtRUVfVfTzv0-0vD4jfGTY_238SD1Ge8lsS0qrnQkZa9B-jgxsP9f8xlnssf-qqxbO9K8wHuHBDzvANkvei-CpH-cc1jh7xKkld41yJ-2hR4ytHnG0R-rHe-0_Q6qLLvSq1Z5CRx721C_JL4K3gXBecmFIhXMKDJuvWfNe88scB6OlZgmLob1Z50fxM2w-mLFqUTs7-HuxEAIXp3p6o7nD_pX8H7B9d76Jp_MJHQWrQkCrLdvv_gc"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- notes 12.2s A4,F4,A4,F4,A4,F4,A4,F4,A4,F4,A4,F4 0.4 wave=tri vol=0.12
+ notes 12.2s G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4 0.4 wave=tri vol=0.12

GPT-6.2 Sol
- # The Doppler effect: a siren sounds higher as it comes and lower once it has passed, because the car bunches up the waves ahead and spreads them out behind.
- notes 12.2s A4,F4,A4,F4,A4,F4,A4,F4,A4,F4,A4,F4 0.4 wave=tri vol=0.12
+ notes 12.2s G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4 0.4 wave=tri vol=0.12

Gemini 3.8 Flash
- notes 12.2s A4,F4,A4,F4,A4,F4,A4,F4,A4,F4,A4,F4 0.4 wave=tri vol=0.12
+ notes 12.2s G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4 0.4 wave=tri vol=0.12

Qwen 3.8 Flash
- notes 4s B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4 0.4 wave=tri vol=0.12
- notes 12.2s A4,F4,A4,F4,A4,F4,A4,F4,A4,F4,A4,F4 0.4 wave=tri vol=0.12
+ notes 4s B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4,B4,G4 0.4 wave=tri vol=0.12
+ notes 12.2s G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4 0.4 wave=tri vol=0.12
```

</details>

### dns-wikipedia

> Look up wikipedia.org instead of example.com.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVa7kuM2EMz1FVPcwIG5KAAEHzoXMwd2comvyjFIDlcokQQLA60kf70LgB6rO90Gl7GAnu5G4zF8gT-__gOTtfvD-gU0LHpGmMweAU96XidkvZ2hw97OSGH-MHfoQA-DQyLozqBpb5Y38DsEZ63P41esInTv6Aj0MsRBMh5_I7DHJcmk-T_inF7oiA4MQa_7HQ4wWgcLnjx4MyPbOMQJKsVPRcVB1gTdW_vCOyGlhNWSR9eKCujQtUfrBtr4VOonhELyvFCQ_WWP1wWOZhkIjKfrQjIg8x-2UsIRzdvOtzXnMJppal-wQRzrjcPeQ-fskdBBwfNagqj5qanAtc0FKipZFBrIO7vH9kWhLsYRjmbwu1YmS90EQpT5toLsQnaRFsWFZDt2Rd8k9MEluCg4ZB825FpTf243RhnMSs6j25r_3G3SvbqFQdOuLXOVjPTJR0g7i6yfue7NmtClhGxbMNEoJkXJhLpWlT_6rhG5FmDXlifzDglkyXNRchCSn8oH74PslLp5H8dBVNVj0m6CQvBcNBwyh2Sn93vWT_QTRSrVC8VaWUjINO1vh_tarx6KPpq21oOqeV5xEIqf1CfHo2-0qvA709b6CUrF86aB7KNk-Wx_7RzFYkS_oNbbOYmJuoHs4539THWhKCrVr4kulDRl1UC2kGBPzrV6lO2N6yeEmd7SltYl1LcdGKuhTDsw6gEvd54TY5yVtPHnFdM1IsYkUwT9wZF1CRwYS9YQYxVtZvueRipirCYYnZ3bVyF4_lpxQE3YmsUe_B1YM0WMNYHV21ZUPH_dyqfIhgXSLasi8jVAH5HRTjh32wtyS5v4ksVBoSgXFSspHccQVR4-vosvf7xsd3kh4iKFZM3d6nOnoghAdff5E5hiEViy4sbYNM-hJSsDNPq_sr7-DBx9bpm8QH9MPyYVn5htjF9sWUP37Yy1cbQk4Jv1MBFeHkIpoxGpwtSKztihFTCbpeVMbUifgceI_93hAmd7gHh4nvREGGy8PHlAufC1Hjw6GI0jDwvipbmkZsmyyP07D1Flf_vQMUMrvT5KORx3pt8Bee1CR_K35-Z6G7-EkTOQPueh-Cr_SPxtd_N167yrNYsHbz9pv_mlPWsPdkF4M-9IEf7M_LfbOKQfgk73-8Afc7g0tMRoCPa4ejAL6JT_I9XXa2_PP_b_xEre6fA8xysYpyNBDkfjd7BY8M6sISg9TSzb_A8"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-before.jpg" width="200" alt="dns-wikipedia: before"></a><br>[`dns.reel`](../evals/edit-bases/dns.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVY9b-M4EO39KwZKscUpBElRH96Duiv2mm1ugatpaWQTlkWBQ8fx_foDScuOEyfFdgL55r3HmSFHT_DXz39gtHZ_nL-DhkkfEEazRziZvZmxN5pZt4UNdvaAFBDHwwYd6L53SASbM2jam2kLfofgrPV5_IpRhO4FHYGe-rhIxuM3AnuaklDa_zPu6YlO6MAQdLrbYQ-DdTDhqwdvDshWDnGESvHXouIga4LNtn3iGyGlhNmSR9eKCui4aU_W9bTyKdSPCIXkeaEg-2FPyxEHM_UExtNykAzI_IetlHBCs935tuYcBjOO7RM2iEO9cth52Dh7InRQ8LyWIGr-2lTg2uYCFZUsCg3knd1j-6RQF8MAJ9P7XSuTpc0IQpT5uoLsQnaRFsWFZD1siq5J6KNLcFFwyO5KskTVXxuOyQx2JefRb80_95uUF7_Qa9q1Za6SlS45CfnOIutXvjszJ3QpIZO8YQ1nolRMSrWElR-N14hcC7Bzy5N7hwSy5LkoOQjJX8s7873cKHU1Pwy9qKr7ZLsRCsFz0XDIHJIdX27pfqCfKFKonijGykJCpml_7e8lXt0FvTVtrQdV87ziIBR_VV90SNdoVeE709b6EUrF86aB7K1k-ajA9hDFYop-Q62zhyQm6gayt9f2K9WJoqhUvyc6UdKUVQPZRJyF1j68b211L9wZ140IB9qmotYl1NcaDFVfphoMusfLxefEGGclrfx5xnSXiDHJFEF3dGRdAgfGkjXEWEWrg31JKxUxVhMMzh7aZyF4_lxxQE3Ymske_Q1YM0WMNYHV21ZUPH9ey4fIhgXSNasi8jlA75HRTui89QW5plV8zuKiUJSLipWUGjKkKg8fHxKYv7txNwdCxHMKyZqb28dmRRGA6mb1E5hiEViy4srYNI-hJSsDNB5hYX3-DBx9rpm8QD8WICYrPjTrWAGxZg3dKhpj42pJwFfzcSS8PIdSRiNSha0ZnbF9K-BgppYztSJ9Bh6z_O8OJzjbI8T-eTgdobceQsoDzoXbNB89OhiMIw8T4mXMpLHJssj-Bw_Jyv72YXaGobq8TTmcdqbbAXntwmzy11dnuZTfw8oZSJ_zELzI3xP_2uGycZ3BszWTB2-_GMT5ZVBrD3ZC2JoXpAh_ZP7XdR3Sr8FGd_vAH_NwGW2J0RDscfZgJtCpAvdUP5cpn7_9E0is5J0Or3S8h3E7EuRwMn4HkwXvzBwSpceRZav_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVW7bus4EO39FQOl2GIVgqSohxdQv9tsdYFb09IoIiyLAoeOk_36BUnJvk6cFLcTqDPnHM6LDnGCSvG3ouIga4LDS_vED0JKCYslj64VFdD50F6s62nn8c2DN35CKCTPCwXZ3_YCGmZ9QhjM3BMYT6D73iFRBmT-w1ZKuKB5GX1bcw6Dmab2CRvEod457DwcnL0QOih4XksQNX9rKnBts0JFJYtCA3lnj9g-KdTFMMDF9H5sZbJ0mECIMt9XkK1kq7QoVpL9cCi6JqHPLsFFwSG7mKNZsDeaWfeyRdXfG-50N2KwKzmPfmv-td-kvPmFXtPYlrlKVrrkJOQ7i6zf-e7MktClhEzyhjWciVIxKdUWVn42XiNyLcAuLU_uHRLIkuei5CAkfyvvzPfyoNTV_DD0oqruk-0mKATPRcMhc0h2er2l-4F-okiheqYYKwsJmaYj-BHBWeu3eHUX9Ktpaz2omucVB6H4m_qmQ7pGqwo_mLbWT1AqnjcNZL9Klo8KbE9RLKboN9Q6e0piom4gC50FhO4VHX2nOlMUler3RGdKmrJqIJuJs9Dap4-tre6FO-O6CeFEL6modQn1tQZD1ZepBoPucR18ToxxVtLOvy-YZokYk0wRdGdH1iVwYCxZQ4xVtDvZ13RSEWM1weDsqX0WgufPFQfUhK2Z7dnfgDVTxFgTWL1tRcXz5718iGxYIN2zKiKfA_QeGe2EztuvyD3t4jqLh0JRLipWUmrIkKo8fHxKYP5h4m4OhIj3FJI1N7ePzYoiANXN6hcwxSKwZMWVsWkeQ0tWBmi8wsb6_BU4-twzuUI_FyAmKy6afayA2LOGbhWNsfG0JOC75TwRrutQymhEqvBrQWds3wo4mbnlTO1IvwOPWf454gzv9gyxf9anYzJHhJ_bKobeeggpDzgXpmk5e3QwGEceZsT1mZnPpwM6lkX2P3lIVvaPB01HAg3bbsrhMppuBPLahbfJX7fONpR_hZN3IP2eh-BN_p74x4jbjy0OFmtmD95GRjIe_yCwlzndKYFy0HMPftQe7IzwYl6RIvyR-R_X83BpJDjo7hj4Yx7Wpy0xGoIjLh7MDDpV4J7q3_RUnzCPanqmy5WVvNNhS8c5jL8jQQ4X40eYLXhnlpAoPU0s2_0P"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +8 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVY9j-M2EO39KwbaIkW0BElRH75AXYqkuSYHpKalkU1YFgUOvV7n1wckLXt963VxnUC-ee9xhsPRC_z5_R8Yrd0f52-gYdIHhNHsEU5mb2bsjWbWbWGDnT0gBcTxsEEHuu8dEsHmDJr2ZtqC3yE4a30ev2IUoXtDR6CnPi6S8fgbgT1NSSjt_xH39EQndGAIOt3tsIfBOpjw3YM3B2QrhzhCpfh7UXGQNcFm277wjZBSwmzJo2tFBXTctCfrelr5FOpHhELyvFCQ_WVPyxEHM_UExtNykAzI_IetlHBCs935tuYcBjOO7Qs2iEO9cth52Dh7InRQ8LyWIGr-3lTg2uYCFZUsCg3knd1j-6JQF8MAJ9P7XSuTpc0IQpT5uoLsQnaRFsWFZD1siq5J6KNLcFFwyO5KskTVzw3HZAa7kvPot-Zf-03Ki1_oNe3aMlfJSpechHxnkfWZ787MCV1KyCRvWMOZKBWTUi1h5WfjNSLXAuzc8uTeIYEseS5KDkLy9_LOfC83Sl3ND0Mvquo-2W6EQvBcNBwyh2THt1u6H-gnihSqJ4qxspCQadpf7_cSr-6CPpq21oOqeV5xEIq_qyc3pGu0qvAn09b6EUrF86aB7KNk-ajA9hDFYop-Qa2zhyQm6gayj237THWiKCrVr4lOlDRl1UA2kWAPr7a6F-6M60aEA21TUesS6msNhqovUw0G3eOl8TkxxllJK3-eMfUSMSaZIuiOjqxL4MBYsoYYq2h1sG9ppSLGaoLB2UP7KgTPXysOqAlbM9mjvwFrpoixJrB624qK569r-RDZsEC6ZlVEvgboPTLaCTdvfUGuaRWfs7goFOWiYiWlCxlSlYePTwnMf-q4mwMh4jmFZM3N7WOzoghAdbP6BUyxCCxZcWVsmsfQkpUBGo-wsL5-BY4-10xeoJ8LEJMVH5p1rIBYs4ZuFY2xcbUk4Kv5OBJenkMpoxGpwtaMzti-FXAwU8uZWpE-A49Z_neHE5ztEeL9eTgdobceQsoDzoVumo8eHQzGkYcJ8TJm0thkWWT_nYdkZX_7MDvDUF3ephxOO9PtgLx2YTb566uzNOW3sHIG0uc8BC_y98Q_drhsXGfwbM3kwdsngzi_DGrtwU4IW_OGFOGPzP-4rkP6Ndjobh_4Yx4uoy0xGoI9zh7MBDpV4J7q-zLl849_AomVvNPhlY59GLcjQQ4n43cwWfDOzCFRehxZtvof"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVY9j-M2EO39KwbaIkW0BElRH75AXYqkuSYHpKalkU1YFgUOvV7n1wckLXt963VxnUC-ee9xhsPRC_z5_R8Yrd0f52-gYdIHhNHsEU5mb2bsjWbWbWGDnT0gBcTxsEEHuu8dEsHmDJr2ZtqC3yE4a30ev2IUoXtDR6CnPi6S8fgbgT1NSSjt_xH39EQndGAIOt3tsIfBOpjw3YM3B2QrhzhCpfh7UXGQNcFm277wjZBSwmzJo2tFBXTctCfrelr5FOpHhELyvFCQ_WVPyxEHM_UExtNykAzI_IetlHBCs935tuYcBjOO7Qs2iEO9cth52Dh7InRQ8LyWIGr-3lTg2uYCFZUsCg3knd1j-6JQF8MAJ9P7XSuTpc0IQpT5uoLsQnaRFsWFZD1siq5J6KNLcFFwyO5KskTVzw3HZAa7kvPot-Zf-03Ki1_oNe3aMlfJSpechHxnkfWZ787MCV1KyCRvWMOZKBWTUi1h5WfjNSLXAuzc8uTeIYEseS5KDkLy9_LOfC83Sl3ND0Mvquo-2W6EQvBcNBwyh2THt1u6H-gnihSqJ4qxspCQadpf7_cSr-6CPpq21oOqeV5xEIq_qyc3pGu0qvAn09b6EUrF86aB7KNk-ajA9hDFYop-Qa2zhyQm6gayj237THWiKCrVr4lOlDRl1UA2kWAPr7a6F-6M60aEA21TUesS6msNhqovUw0G3eOl8TkxxllJK3-eMfUSMSaZIuiOjqxL4MBYsoYYq2h1sG9ppSLGaoLB2UP7KgTPXysOqAlbM9mjvwFrpoixJrB624qK569r-RDZsEC6ZlVEvgboPTLaCTdvfUGuaRWfs7goFOWiYiWlCxlSlYePTwnMf-q4mwMh4jmFZM3N7WOzoghAdbP6BUyxCCxZcWVsmsfQkpUBGo-wsL5-BY4-10xeoJ8LEJMVH5p1rIBYs4ZuFY2xcbUk4Kv5OBJenkMpoxGpwtaMzti-FXAwU8uZWpE-A49Z_neHE5ztEeL9eTgdobceQsoDzoVumo8eHQzGkYcJ8TJm0thkWWT_nYdkZX_7MDvDUF3ephxOO9PtgLx2YTb566uzNOW3sHIG0uc8BC_y98Q_drhsXGfwbM3kwdsngzi_DGrtwU4IW_OGFOGPzP-4rkP6Ndjobh_4Yx4uoy0xGoI9zh7MBDpV4J7q-zLl849_AomVvNPhlY59GLcjQQ4n43cwWfDOzCFRehxZtvof"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +9 −9 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # DNS lookup: a name like example.com becomes a number address by asking the root, the .com servers and the site's own name server; the answer is cached for next time.
- text url 115,130 "example.com" size=17 weight=700 fill=#e8eef7
- text cip 115,252 "93.184.215.14" size=15 weight=700 fill=#7ee0a1 op=0
- text coml 540,178 ".com servers" size=15 fill=#e8eef7
- text nsl 540,268 "ns1.example.com" size=14 fill=#e8eef7
- words ans 14s,16.5s "ask .com,ask ns1.example.com,93.184.215.14"
- say 0.5s "When you type a name like example dot com, your computer first needs its number."
- say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot com."
- say +0.3s "The dot com servers point to the site's own name server, and that one gives the number."
+ # DNS lookup: a name like wikipedia.org becomes a number address by asking the root, the .org servers and the site's own name server; the answer is cached for next time.
+ text url 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7
+ text cip 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 op=0
+ text coml 540,178 ".org servers" size=15 fill=#e8eef7
+ text nsl 540,268 "ns0.wikimedia.org" size=14 fill=#e8eef7
+ words ans 14s,16.5s "ask .org,ask ns0.wikimedia.org,208.80.154.224"
+ say 0.5s "When you type a name like wikipedia dot org, your computer first needs its number."
+ say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot org."
+ say +0.3s "The dot org servers point to the site's own name server, and that one gives the number."

GPT-6.2 Sol
- # DNS lookup: a name like example.com becomes a number address by asking the root, the .com servers and the site's own name server; the answer is cached for next time.
- text url 115,130 "example.com" size=17 weight=700 fill=#e8eef7
- text cip 115,252 "93.184.215.14" size=15 weight=700 fill=#7ee0a1 op=0
- text coml 540,178 ".com servers" size=15 fill=#e8eef7
- text nsl 540,268 "ns1.example.com" size=14 fill=#e8eef7
- words ans 14s,16.5s "ask .com,ask ns1.example.com,93.184.215.14"
- say 0.5s "When you type a name like example dot com, your computer first needs its number."
- say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot com."
- say +0.3s "The dot com servers point to the site's own name server, and that one gives the number."
+ text url 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7
+ text cip 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 op=0
+ text coml 540,178 ".org servers" size=15 fill=#e8eef7
+ text nsl 540,268 "ns0.wikimedia.org" size=14 fill=#e8eef7
+ words ans 14s,16.5s "ask .org,ask ns0.wikimedia.org,208.80.154.224"
+ say 0.5s "When you type a name like Wikipedia dot org, your computer first needs its number."
+ say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot org."
+ say +0.3s "The dot org servers point to the site's own name server, and that one gives the number."

Gemini 3.8 Flash
- # DNS lookup: a name like example.com becomes a number address by asking the root, the .com servers and the site's own name server; the answer is cached for next time.
- text url 115,130 "example.com" size=17 weight=700 fill=#e8eef7
- text cip 115,252 "93.184.215.14" size=15 weight=700 fill=#7ee0a1 op=0
- text coml 540,178 ".com servers" size=15 fill=#e8eef7
- text nsl 540,268 "ns1.example.com" size=14 fill=#e8eef7
- words ans 14s,16.5s "ask .com,ask ns1.example.com,93.184.215.14"
- say 0.5s "When you type a name like example dot com, your computer first needs its number."
- say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot com."
- say +0.3s "The dot com servers point to the site's own name server, and that one gives the number."
+ # DNS lookup: a name like wikipedia.org becomes a number address by asking the root, the .org servers and the site's own name server; the answer is cached for next time.
+ text url 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7
+ text cip 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 op=0
+ text coml 540,178 ".org servers" size=15 fill=#e8eef7
+ text nsl 540,268 "ns1.wikipedia.org" size=14 fill=#e8eef7
+ words ans 14s,16.5s "ask .org,ask ns1.wikipedia.org,208.80.154.224"
+ say 0.5s "When you type a name like wikipedia dot org, your computer first needs its number."
+ say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot org."
+ say +0.3s "The dot org servers point to the site's own name server, and that one gives the number."

Qwen 3.8 Flash
- # DNS lookup: a name like example.com becomes a number address by asking the root, the .com servers and the site's own name server; the answer is cached for next time.
- text url 115,130 "example.com" size=17 weight=700 fill=#e8eef7
- text cip 115,252 "93.184.215.14" size=15 weight=700 fill=#7ee0a1 op=0
- text coml 540,178 ".com servers" size=15 fill=#e8eef7
- text nsl 540,268 "ns1.example.com" size=14 fill=#e8eef7
- words ans 14s,16.5s "ask .com,ask ns1.example.com,93.184.215.14"
- say 0.5s "When you type a name like example dot com, your computer first needs its number."
- say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot com."
- say +0.3s "The dot com servers point to the site's own name server, and that one gives the number."
+ # DNS lookup: a name like wikipedia.org becomes a number address by asking the root, the .org servers and the site's own name server; the answer is cached for next time.
+ text url 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7
+ text cip 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 op=0
+ text coml 540,178 ".org servers" size=15 fill=#e8eef7
+ text nsl 540,268 "ns1.wikipedia.org" size=14 fill=#e8eef7
+ words ans 14s,16.5s "ask .org,ask ns1.wikipedia.org,208.80.154.224"
+ say 0.5s "When you type a name like wikipedia dot org, your computer first needs its number."
+ say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot org."
+ say +0.3s "The dot org servers point to the site's own name server, and that one gives the number."
```

</details>

### market-demand-falls

> Make demand fall instead, so the price drops to four dollars.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLk6M2EL77V3QxuYWoJIEAT4pD7kku2ao9y6YxqmWAqOXB3l-_pQceO7Ob2jmpSvr6e9BC_QT_nJdlvIKeOujwRU_dM7gBYbHmiEDo3IgE64AWw36vx9FMp4SF0UwIL4iOwqk15A8pcvrD333ttMFPdl4pD9BYOb8igTWnwQUHb8rWEBLbWcQRqpJfioqDrAgOp_aJH4SUEpaZHNpWFkDnQ7vOtqOdw4sDZ9yIUEieFxyydwEzIPMVWylhRa_c1pxDb8axfcIGsa93wdtVXwzBnuey5n5RFZCz8xdsn_b9oTg2sJrODa2M8Ms9XFVx_UFBcHkd9QH2Va4kZCFz8iWKZCYV6ek4zLYlp62LlRdfqVSVyz2H7N-znpxx1_8vx6nbLdoNWyeyv0TBoVHwZ1lzkEplN7Ml6qLvk9kysk3zhFG88-Jl3eRSccgevuhNOjE8OA_i6WJEcamSenMn3veNVocfidMm7oNHsv9qJ4IH7dCgQfjuiJpDweO6acauJ03BFHSahrbMFcxLy2P1q7iV-VX-fPnR2OMYf5IbRXMz24mqirgQcBHQyFzUCrJf1BZNvb-oqfCtuXdWBxmCKg5FGdcPBZW3Mr9-IGgMIEMA5QNUHw_Q6w7T_8uJMc4U7Tqr1-3alqwixiomKELDbVSsCZsyYdMtE55BCE8RsOHyCMFk3K7SdmiMKFntt9WNeRD5q8gXAULFCsXqd0d7VvqjPWsIOJNq5x-0zavYB7NSMEHg5rbhOQfUhK2Z5rNL2GDqZ5DBp-TBzA1Z8vw3-YCNDmX-KvNFQgAGfEU70lfwXxSyP777vq-DdrDgvIwIq55cetjDNuE4oiWY-x4tywLXr5wVBNmnAR_GgR8RFKfIYE4D2rdnPT39SLTpHM7X92x38yMOgmfQG1c0frBmOhG8zH4szcHdI83nbWJd4WhnSkPnRdsv6LbYOQSQdtAb34p5HLWlR56_5zWq3H8X4563xHcTLP_eCAvuzIVlu28"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-before.jpg" width="200" alt="market-demand-falls: before"></a><br>[`supply-demand.reel`](../evals/edit-bases/supply-demand.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXJjuM2EL37Kwrq3KIQJCVq6UCH3JNcEiBn2ipZwqhFhUW37Xx9wEVe0jPB9IkA-eot3OoF_jit63wFvfTQ45te-ldwI8JqpwMCoXMzEpxHtBjmBz3P03JMWJinBeEN0VFYtRP5RYqcfvFnX7tscF9NeYDGSvOOBDMOLhi4C_fWrMR2FnGGquSXouIgK4L9sXvheyGlhNWQQ9vJAui0787G9rRzeHHgJjcjFJLnBYfsQ74MaPoHOynhjNNxdF3NOQzTPHcv2CAO9S5Yu-rLRNDyXNbcD6oCctZ8we6lHfbFoYHz1LuxkxF-eYSrKo7fKAgur7PeQ1vlSkIWMidfokhmUpFeDqOxHTltXay8-Eqlqly2HLK_T3pxk7v-fzku_W7VbtwOIvtNFBwaBb-WNQepVHYzW6IuhiGZLSPbYhaM4r0XL-sml4pD9rSjN-nE8OQ8iKd7EcWlSurNg_gwNFrtvyVOm7gPHsn-q50InrTDAY3Cn46oORQ8jptmPPWkKZiCXtPYlbkCs3Y8Vr-LW5kf5feXHyZ7mOMbuVE0N7O9qKqICwFXAY3MRa0g-0Ft0dTHi5oK74f7YHWUIWjrH0wcPxVU3spk9amgMYAMAVofoPx8gEH3mN4vJ8Y4U7TrrT5v17ZkFTFWMUERGm6jYk2YlAmbbpnwDEJ4ioANl0cIJuN0labDwYiS1X5a3ZhHkb-LfBUgVKxQrP6w1LLSL7WsIeBMqp3_zzavog1mpWCCwJnup4bnHFATdtNiTi6Bg6vvggankgc7d2jJc_mEjR5l_i7zVUIABnxFO9JX8HsK2S9f_eDPo3awollnhLNeXPrZwzThPKMlMMOAlmWB60fOCoLszxGf-kH45WMbGafjiPb-sae_H4k2nf3p-pHtoYH4noL0Cnrjisb3dlqOBG_G9yUT3D3T_LW1rCscrKHUdd60_YJui51DAGkHw-TPwsyztvTM87s5w4BnL_ywMZN73SLfe1j-tSbm3Q3m5LfsXw"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLj6M4EL7nV5TovQ1r2QbzaInD3nfnsiPN2QlFg8bBrMtpkvn1K2xgkm7NaPpUyHz1PVxF4hANFDm_ZgUHWRAcX5onfhRSSpgseXSNzIAux2a2rqWDx6sHP3iDkEmeZhySfy_TZG6gxxZaPOuxTYCG79hICTMOL71vSs6hG4xpnrBC7MqDGUaEm74OBDVPZcmXogog7-w3bJ7q7pidKpiH1veNjPDrPVwVsf6kIbi8GX2EukiVhGRywwlXXyJbzaxNejz11jXktfOx87p0KlWksuaQ_HfRox_87dftOLaHSft-vQNI_hEZh0rB33nJQSqV7GZz1FnXrWbzyDbaEaN4u4jnZZVKxSF5uNFdemV4cB7EKc4iiku1qld34l1XaXX8mTht4kvwSPZWeyV40A4D6sUyHVFyyHism2ac-qopmIJWU9_kqQI7NTx2v4q9bany99tPgzsZhDOi3ymq3WwriiLiQsBJQCVTUSpI_lBbNPV-UdfGH8O9s9rLELRePphYPxRU7m2y-FDQGECGAPUSIP94gE63uH6_nBjjTNGhdXre1jZnBTFWMEERGrZRsSocyhW7bplYGIRYKAI2LI8QTMbjYj0OgxE5K5djtTP3In0V6SRAqNihWPnuVc3y5VXNKgLOpDqc7StuXkUdzErBBIG3zZ8VTzmgJmyG0V78Cg6ufgsanb6F5jyVD9joUaavMp0kBGDAF3QgfYPlTiH5C8JvDhB6b5Bg7tEhzL32MKGdDMKsRx8kKR4TGoOOwHYdOpYErk-cZQTJl34PHXao08bQM_geoR9eenThMQim4dEg0aZzvNzes60jDGxuIKRn0BtXNH50w_hCcLYOwdvg7pHma0jke7zByVmiqHzW7hv6LXYKAaQ9dMMyC2uMdvTI89nO0OG8CN9dzOCft8jLbAgMdj4N_zJ7VmidnZYhQWcv7o79fw"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +7 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXJjuM2EL37Kwrq3KIQJCVq6UCH3JNcEiBn2ipZwqhFhUW37Xx9wEVe0jPB9IkA-eot3OoF_jit63wFvfTQ45te-ldwI8JqpwMCoXMzEpxHtBjmBz3P03JMWJinBeEN0VFYtRP5RYqcfvFnX7tscF9NeYDGSvOOBDMOLhi4C_fWrMR2FnGGquSXouIgK4L9sXvheyGlhNWQQ9vJAui0787G9rRzeHHgJjcjFJLnBYfsQ74MaPoHOynhjNNxdF3NOQzTPHcv2CAO9S5Yu-rLRNDyXNbcD6oCctZ8we6lHfbFoYHz1LuxkxF-eYSrKo7fKAgur7PeQ1vlSkIWMidfokhmUpFeDqOxHTltXay8-Eqlqly2HLK_T3pxk7v-fzku_W7VbtwOIvtNFBwaBb-WNQepVHYzW6IuhiGZLSPbYhaM4r0XL-sml4pD9rSjN-nE8OQ8iKd7EcWlSurNg_gwNFrtvyVOm7gPHsn-q50InrTDAY3Cn46oORQ8jptmPPWkKZiCXtPYlbkCs3Y8Vr-LW5kf5feXHyZ7mOMbuVE0N7O9qKqICwFXAY3MRa0g-0Ft0dTHi5oK74f7YHWUIWjrH0wcPxVU3spk9amgMYAMAVofoPx8gEH3mN4vJ8Y4U7TrrT5v17ZkFTFWMUERGm6jYk2YlAmbbpnwDEJ4ioANl0cIJuN0labDwYiS1X5a3ZhHkb-LfBUgVKxQrP6w1LLSL7WsIeBMqp3_zzavog1mpWCCwJnup4bnHFATdtNiTi6Bg6vvggankgc7d2jJc_mEjR5l_i7zVUIABnxFO9JX8HsK2S9f_eDPo3awollnhLNeXPrZwzThPKMlMMOAlmWB60fOCoLszxGf-kH45WMbGafjiPb-sae_H4k2nf3p-pHtoYH4noL0Cnrjisb3dlqOBG_G9yUT3D3T_LW1rCscrKHUdd60_YJui51DAGkHw-TPwsyztvTM87s5w4BnL_ywMZN73SLfe1j-tSbm3Q3m5LfsXw"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLk6M2EL77V3QxuYWoJIEwTIrD3pNckqqcZdMYahnEquXBzq9P6YHH3tnd2jmpSvpeTQv1E_x9XpbpCnruoMMXPXfP4AaExY5HBELnJiRYB7QY9ns9TeN8SliYxhnhBdFROLUj-UOKmv7wd8-dN7hnUx6gkWlekWDC3oUAb8adNQuxnUWcoCr5pag4yIrgcGqf-EFIKWEx5NC2sgA6H9rV2I52Di8O3OgmhELyvOCQvasvAxr_w1ZKWHE8Da7dcw79OE3tE9aI_X4Xol31ZSRoeC733C-qAnLWfMb2qekPxbGGdezc0MoIv9zDVRXX7xBCyuukD9BUuZKQhZpTLlGkMImk5-NgbEtOWxeZF89UqsplwyH7ctazG931x3Scu92i3bA1IvtTFBxqBX-Uew5SqewWtkRd9H0KW0a12cwYzTtvXu7rXCoO2cMXvVknhYfkwTzdi2guVXKv78z7vtbq8D1z2sx94VHsa-8k8OAdGjQI3x2x51DwuG6esevJUzAFnaahLXMFZml5ZL-KG82v8ufpx9Eep_iP3CTqW9hOVFXEhQIXAbXMxV5B9ovaSlPvL2oivjX3LuogQ6GN_2Hi-qFC5Y0mqw8VGguQoYDGF1B-vIBed5j-X06McaZo11m9bte2ZBUxVjFBERpuo2J12JQJm26Z8ApCeImADZdHCCbjdpW2Q2NEyfZ-W92UB5G_inwRIFRkKLZ_d9Sw0h81rCbgTKqdf8-2rKIJYaVggsCZ9rea5xxQE7bjbM4ugUOqn4KGpJKHOG_QkufyARszyvxV5ouEAAz4inakr-C_KWSfvvnAr4N2sKBZJoRVzy697GGbcJrQEpi-R8uyoPUrZwVB9s-AD_MgvPJxjAzjaUD79rCntx-JNp_D-fpe7W6A-JmC9Ax604rBD3acTwQvxs8lE9I9yvy7jawrHK2hNHVetP2Mbis7hwDSDvrR98JMk7b0qPOXWaHH1RvffZjRPX81074xv3yw3pztnfD_"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +8 −8 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand grows, the line moves right and the price rises.
- line h2 90,150 340,150 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- line v2 340,150 340,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- text p2 82,155 "$6" size=15 weight=700 fill=#ffd166 anchor=end op=0
- move demand 19.6s..21.1s to=80,0 ease=inout
- move dlab 19.6s..21.1s to=80,0 ease=inout
- move meet 20.2s..21.1s to=40,-20 ease=inout
- say +0.3s "Now more people want it: demand moves right, and the price rises to six."
+ # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand falls, the line moves left and the price drops.
+ line h2 90,190 260,190 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ line v2 260,190 260,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ text p2 82,195 "$4" size=15 weight=700 fill=#ffd166 anchor=end op=0
+ move demand 19.6s..21.1s to=-80,0 ease=inout
+ move dlab 19.6s..21.1s to=-80,0 ease=inout
+ move meet 20.2s..21.1s to=-40,20 ease=inout
+ say +0.3s "Now fewer people want it: demand moves left, and the price drops to four."

GPT-6.2 Sol
- # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand grows, the line moves right and the price rises.
- line h2 90,150 340,150 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- line v2 340,150 340,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- text p2 82,155 "$6" size=15 weight=700 fill=#ffd166 anchor=end op=0
- move demand 19.6s..21.1s to=80,0 ease=inout
- move dlab 19.6s..21.1s to=80,0 ease=inout
- move meet 20.2s..21.1s to=40,-20 ease=inout
- say +0.3s "Now more people want it: demand moves right, and the price rises to six."
+ line h2 90,190 260,190 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ line v2 260,190 260,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ text p2 82,195 "$4" size=15 weight=700 fill=#ffd166 anchor=end op=0
+ move demand 19.6s..21.1s to=-80,0 ease=inout
+ move dlab 19.6s..21.1s to=-80,0 ease=inout
+ move meet 19.6s..21.1s to=-40,20 ease=inout
+ say +0.3s "Now fewer people want it: demand moves left, and the price drops to four dollars."

Gemini 3.8 Flash
- # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand grows, the line moves right and the price rises.
- line h2 90,150 340,150 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- line v2 340,150 340,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- text p2 82,155 "$6" size=15 weight=700 fill=#ffd166 anchor=end op=0
- move demand 19.6s..21.1s to=80,0 ease=inout
- move dlab 19.6s..21.1s to=80,0 ease=inout
- move meet 20.2s..21.1s to=40,-20 ease=inout
- say +0.3s "Now more people want it: demand moves right, and the price rises to six."
+ # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand falls, the line moves left and the price drops.
+ line h2 90,190 260,190 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ line v2 260,190 260,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ text p2 82,195 "$4" size=15 weight=700 fill=#ffd166 anchor=end op=0
+ move demand 19.6s..21.1s to=-80,0 ease=inout
+ move dlab 19.6s..21.1s to=-80,0 ease=inout
+ move meet 20.2s..21.1s to=-40,20 ease=inout
+ say +0.3s "Now fewer people want it: demand moves left, and the price drops to four."

Qwen 3.8 Flash
- # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand grows, the line moves right and the price rises.
- line h2 90,150 340,150 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- line v2 340,150 340,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- text p2 82,155 "$6" size=15 weight=700 fill=#ffd166 anchor=end op=0
- move demand 19.6s..21.1s to=80,0 ease=inout
- move dlab 19.6s..21.1s to=80,0 ease=inout
- move meet 20.2s..21.1s to=40,-20 ease=inout
- say +0.3s "Now more people want it: demand moves right, and the price rises to six."
+ # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand falls, the line moves left and the price drops.
+ line h2 90,190 260,190 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ line v2 260,190 260,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ text p2 82,195 "$4" size=15 weight=700 fill=#ffd166 anchor=end op=0
+ move demand 19.6s..21.1s to=-80,0 ease=inout
+ move dlab 19.6s..21.1s to=-80,0 ease=inout
+ move meet 20.2s..21.1s to=-40,20 ease=inout
+ say +0.3s "Now fewer people want it: demand falls, and the price drops to four dollars."
```

</details>

### leaf-third-co2

> Add a third carbon dioxide molecule.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZbbus2EP3XKgbKZxhiSNGUVEAfRX5S4F6kQFdAS5RFRBF9RTqOu4AuoEvsSgo-7DjJbZEvy8PDM3OGQx3dwO-T9dadFj9pZ9wvoGDWagSvnrQDs0Cv1q1dYDD21QwaxtU-g580KLOCWgY4Kq_Xt_BqrXckrRg_xZhe9Lo7gR1hNrvJw3PkdoedShQ786Id2IMH-3ra6YUWq9YzSIGvlUTg0sF2193glnHOYW-d12vHWnCHbXe06-AKr189eONnDRVHUiGUD_Z41pLyjdYOJTjzp-44h6MOpXQ1Ioxmnrsb3Wg91olJ_4CqQSIFlBLuHzncgoQH_gi3WcE_f_2d6w8rjzzzsk0mG8eBSQl232FheruAOyxQI2kwPkWwFOD8ap_0GV6suvfgrJkBCZc8NqBtMiXfcsaaYjaLBuf1M1SYUPEX8UImejVuEI5m8FMnoVf7brWHZSj2yk_pfKD8XmFoLIdvvOHAmwbeIhVH4C2_joSHtikvORRrmnrMOapU4WIXXeh5NnunU99DD1mD0Eoi5FnG2GohkowXbRbgrSSslSBkQ0LPzima7cDqPqfguXh1YlB-ZwyBoYBvVYXAJJYfGvmTus7bediOAhgPsiQCa-UXtvdm7WcNPYONRNJKYHn1ph23Vd-ksemZj-sMEcr7y1S0n4ctj7JZup5dyDlIRMIE_gc79xkgvs7Oz-wTS4PSiDd2oVU1jol9Yj4DGigf-ONX2CeW9qabkE5bQhn_nm-E_EwwjqMcNuly5OosA8GQsPpKe601KpZgMY1lPqMElF_Tby_dtRyEQMLa_83AfUZ9PQMvRjXo_PJBRynSjSuGVR3TuAraOko3tH0LcthQ7iiVlLvi2b7EwWpiiKEDb7s7tkFSI2jldGcWe_AZx6GhMuKoyEiJ4XZ9RE4MGCYoo02EIrlr8KfAgKCUcSojcIPkjolrZJTYM9JzEvBVqrWitQMsXK9mnYeAVVSEJeEAKWWJY6v6p0TxHlSFTsW4ZcRyYHWK17TOfbEsBIMKnhrDGiR37WcVaXcbgbRK0BrJncBPMvQP4Ekw51S4wqkThDOD8tdruzDegT0u0TZIMqcxmB7JjheMK5oBLSPFbcxb_nFYkkWMap4d2CU6YOR9szrjsye-33v_3mp7-5ws-NpzyZXprsYFX3tnve8Zf1tcYDqXQMLTCbY6UKfDIHCcTD_BqPXgInA_q-WDqMdoy2AczHr0YF90rmNns3GbxdvLZ8FRw3bVyk_6Q2_Ma2iiVv0EOwtmSSQuhFOGWFfgu3w7xCJpWfwL"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-before.jpg" width="200" alt="leaf-third-co2: before"></a><br>[`photosynthesis.reel`](../evals/edit-bases/photosynthesis.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVZdbuM2EH7XKQbKYxhiSNGUVEAPRV62wC5SoCegJcoioohekY6THqAH6BF7koI_dpx4t0ifTA-_-eaHQ328gd8n6617XfyknXG_gIJZqxG8etQOzAK9Wrd2gcHYFzNoGFf7BH7SoMwKahngqLxe38yrtd6RtGP8FG160evuFewIs9lNHp4itzvsVKLYmWftwB482JfXnV5osWo9gxT4UkkELh1sd90NbhnnHPbWeb12rAV32HZHuw6u8PrFgzd-1lBxJBVC-cUeT7WkeKO1QwnO_Kk7zuGoQypdjQijmefuRjdaj3Vi0t-hapBIAaWE-wcOtyDhC3-A21zBP3_9nfMPOw8887JNJhvHgUkJdt9hYXq7gDssUCNpMK4iWApwfrWP-gQvVt17cNbMgIRLHhvQNpmSbzljTTGbRYPz-gkqTKj4i3gmE70aNwhHM_ipk9CrfbfawzIUe-WndD5QfqswNJbDV95w4E0Db5aKI_CWX1rCom3KcwzFmqYec4wqZbjYRRd6ns3e6dT30EPWILSSCHkqY2y1EKmMZ20W4K0krJUgZENCz04hmu3A6j6H4Dl59cqg_MYYAkMBX6sKgUksPzTyB3md3HlwRwGMh7IkAmvlJ9x7s_azhp7BRiJpJbC8e9OO26pv0tj0zMd9hgjl_Xkq2uthy6Nslq5nZ3IOEpEwgT9h5z4DxOfZ-Zm9gk0TBuVnuVc-Adj_yL06sU8sjWEj3tiFVtU4JvaJ-QxooPzCHz7DPrHkm-5ZmiUJZfx7um_ymmAcRzls0tXL2VkGgiFh9UVna61RsQSLYSzzGSWg_Fz99nx2loMQSFj7nxG4z6jPR-DFqAadP23oKEW6ccWwqmO6DIK2jtINbd-MHDaUO0ol5a54ss9xbJtoYujA2-6ObZDUCFo53ZnFHnzGcWiojDgqMlJiuLtXyArahGsyrkZyDZsYMEyMLCOR3DX4Q2BAUMo4lRG4QXLHxCUydqJnpOekr0hwqVJVFa0dYOF6Nes8LqyiImwJB0gpSzRb1T8mlvegKvQ02i0jlgOrk72mde6gZcEYCuGphaxBctdeF5K82wikVYLWSO4EXlWivwNPNXNOhSuceoVwulD-eilbxjuwxyXKF0kiOQbxJVl5g4BGUaJlpLiNccs_DkuSqlHNswO7RCWOvG-Sa3zW5ve-9-8lv7dP6Slwqf3kQvxX44K-vnsCvGf8bXGB6ZQCCatX2OpAnQ6DwHEy_QSj1oOLwP2slg9FPcTnARgHsx492Ged89jZ_IAwi7fn58lRw3bVyk_6Q2_MS2iiVv0EOwtmSSQumFOEmFfgO79hYpK0LP4F"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jZXPcuMoEMbveoou5RhC0YAROuiwlUu2aqZy2CfAMrKoKMIjcJzsA-wD7CPuk2wBcv7OTPlkufn6192fQCzWTqAkexaKAVcBtvvuim2Rcw4HH6JdOmwhHLfdyS-7UEX7HCG6OFkQnBHBoL7zJzAwWTPAo3mwAQbvdzUE97ftOIeTdfsxdg1jMLhp6q6stnZoCsn-AKEZURJqBbf3HK5BwR2_h2uYUhr898-_EI57s-SVe75ycbPChmGHSoE_dKxyvZ8hHGdoGNEsP2WxkhDi4h_sWV4tto8QvJuAEa54NqDVK5JvOaKuJjdbCNE-gmBFlX8Ze4XJ3gwbBie3i2OnoDeHbvHHeVcdTBxh8T4GqL8Llozl8I1rDlxreIsIzoC3_H0kPbS6fq1hUOtmWGuI0uHsZ1vZaXKHYIvvyUPUDFpFpDqPMbRWyjLGk3Uz8FYRbBVIpUny7FxCb3fY9GsJvjZvXhDq74gMkEn4JgQDVKz-ZORP-jqn85TOJCBPYykG2KoL0nu39JOFHmGjGGkV4Lp61Q5b0euybXqMeR0Zg_r2dVe0XzfbupXd3PX4CuegGCMo2S_oPK4CeTmdv9IFbMSGoOC_oIu4CtTldHGmj1i2oZZvdGmNGIZCHzGuAg31Hb-_hD5iyS3nrOwlBXX-ez5v6itgGAa125Sjt3bnESQygs07ZxtrmcEiy2U8xlUlob5sfv_67jwHKRnB9rcVeFxVl1fg1WB2dv20sUApo5tQ7RZzKodB0jZQuqHtW5DDhvJAqaI8VI_-KW9bnUPIAkTf3eCGkYaBNcF2bvbHuOo4aKqyjspVqVg6u1-UAjTVRamKsmnTZ_ezcETIEkoRqc5KRm70z4VYkHxFbhi5Qflemb3okfSc9IKkFFHmErQJwKrQm8muGwYFlWlJBmCUYsFsTf9QKB9FIrma4x6J54BNiTe0WT30mIJpEF5MRM3ITft1kJLdZiEVRdowciPZl0nsD-BlZs6pDFUwL5DeL9R_vL-4XAzgT3O-wAj4YwQ_gHELgZOJdgEz78q1ROuMuM5167-Oc7msBjNNAfwMcVw_zClj754yG-xsl_3Lx9xbs2z9DDvnn12y3D8m7QzD4h8zJpdPmNLC4kK6Yc-r-ZL5SPxzDol0boGkpxfY2oQuL4PAaXT9CIO1u5CFh8nMn4a6f37Z2xlcgMkOEfyTXfvYexuyN26O_twinCxsF2viaD95456Tidb0I-w9uLlAQgqXCrmvxDu5OGZebpLW1f8"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZZdbuM2EMffdYqB8hiGGFI0JRXwQ5GXLbCLFOgJaImyiCiiV6TjuAfoAXrEnqTghz8S7xbpU5Thn7_54NDDO_h9tN664-xH7Yz7BRRMWg3g1bN2YGbo1LKxM_TGvplew7DYF_CjBmUWUHMPB-X1cjEv1npH0orxY7TpWS_bI9gBJrMdPbxEtttvVUJszat2YPce7Ntxq2daLFpPIAW-VRKBSweb7foON4xzDjvrvF7WrAW336wPduld4fWbB2_8pKHiSCqE8os9nHJJ_gZr-xKc-VOvOYeDDqGsa0QYzDSt73Sj9VAnkv4OVYNECiglPD5xuAcJX_gT3OcM_vnr7xx_WHnimctWGTYMPZMS7G6NhensDG4_Q42kwfgVxVKA84t91id5sejOg7NmAiRc8liAtslIvuGMNcVkZg3O6xeoMKniX8QzTHRqWCEcTO_HtYRO7daL3c99sVN-TOcD5bcKQ2E5fOUNB940cLFUHIG3_NoSPtqmPPtQrGnqIfuoUoSznXWhp8nsnE51DzVkDUIriZCnNIZWC5HSeNVmBt5KwloJQjYk1Ozkotn0rO6yC56DV0cG5TfGEBgK-FpVCExi-aGQP4jrtJ2H7SiA8ZCWRGCt_MT2zizdpKFjsJJIWgksr961w6bqmtQ2HfNxnSFC-Xjuiva22XIrm3ndsTOcg0QkTOBP6Nxngfg8nZ_pFaw4Elb9jF75LPgf9OpEH1lqw0Zc6EKrahgSfWQ-Cxoov_Cnz9BHlvame5Z6SUIZ_z3dN3kLGIZB9qt09XJ0loFgSFh9lXutNSqWZNGNZT6rBJSfy9-ez85yEAIJa__TA_dZ9XkPvBhUr_NPGzpKka5c0S_qkC6DoK2jdEXbi5HDinJHqaTcFS_2NbZtE00MHXi7fmArJDWCVk6vzWz3Pus4NFRGHRVZKTHc3RtlBU30zJDWF-XqljkyYJigjDZRiuSh-bEwKChlnMooXCF5YOJaGYvRMdJx0lUkbKlSYlUIAwvXqUnnjmEVFWFJOEBKWcJsVPecKO9FVShrtFtGLAdWJ3tN61xEy4IxJMJTFVmD5KG9TSTtbqOQVklaI3kQeJOJ_g485cw5Fa5w6gjhgKH89XpyGe_AHuY4wUiak0OYvyQP3zBD41yiZUTcR7_lH_s5TatBTZMDO8dhHLmXqWt8Hs_v9z6-n_qdfUmvgevxT67m_2JcGLHvXgHvib_NLpBOIZDwdYSNDuh0GAQOo-lGGLTuXRTuJjV_SOopvhDAOJj04MG-6hzH1uY3hJm9Pb9QDho2i1Z-1B9qY95CEbXqRthaMHOCuGBOHmJcgXd-xsQgaVn8Cw"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZZdbuM2EMffdYqB8hiGGFI0JRXQQ5GXLbCLFOgJaImyiCiiV6TjpAfoAXrEnqTgh5043i3SpyjDP3_zwaGHN_D7ZL11r4uftDPuF1AwazWCV4_agVmgV-vWLjAY-2IGDeNqn8BPGpRZQS0DHJXX65t5tdY7klaMn6JNL3rdvYIdYTa7ycNTZLvDTiXEzjxrB_bgwb687vRCi1XrGaTAl0oicOlgu-tucMs457C3zuu1Yy24w7Y72nVwhdcvHrzxs4aKI6kQyi_2eMol-RutHUpw5k_dcQ5HHULpakQYzTx3N7rReqwTSX-HqkEiBZQS7h843IKEL_wBbnMG__z1d44_rDzwzGWbDBvHgUkJdt9hYXq7gDssUCNpMH5FsRTg_Gof9UlerLr34KyZAQmXPBagbTKSbzljTTGbRYPz-gkqTKr4F_EME70aNwhHM_ipk9CrfbfawzIUe-WndD5QfqswFJbDV95w4E0Db5aKI_CWv7eEj7Ypzz4Ua5p6zD6qFOFiF13oeTZ7p1PdQw1Zg9BKIuQpjbHVQqQ0nrVZgLeSsFaCkA0JNTu5aLYDq_vsgufg1SuD8htjCAwFfK0qBCax_FDIH8R12s7DdhTAeEhLIrBWfmJ7b9Z-1tAz2EgkrQSWV2_acVv1TWqbnvm4zhChvD93RXvdbLmVzdL17AznIBEJE_gTOvdZID5P52d6BRuBhPGf0SufBf-DXp3oE0tt2Ig3utCqGsdEn5jPggbKL_zhM_SJpb3pnqVeklDGf0_3TV4DxnGUwyZdvRydZSAYEla_y73WGhVLsujGMp9VAsrP5W_PZ2c5iFC89j89cJ9Vn_fAi1ENOv-0oaMU6cYVw6qO6TII2jpKN7R9M3LYUO4olZS74sk-x7ZtoomhA2-7O7ZBUiNo5XRnFnvwWcehoTLqqMhKieHuXikraKhISp6VDMlGXCknBgwTlNEmSpHcNfhDYVBQyjiVUbhBcscukLEYPSM9J31FwpYqJVbR2gEWrlezzh3DqhShcICUsoTZqv4xUS5FVShrtFtGLAdWJ3tN61xEy4IxJMJTFVmD5K69TiTtbqOQVklaI7kTeJWJ_g485cw5Fa5w6hXCAUP56_vJZbwDe1ziBCNpTo5h_pI8fMMMjXOJlhFxG_2WfxyWNK1GNc8O7BKHceS-TV3j83i-3Ht_OfV7-5ReA-_HP3k3_1fjwoi9eAVcEn9bXCCdQiDh6xW2OqDTYRA4TqafYNR6cFG4n9XyIamH-EIA42DWowf7rHMcO5vfEGbx9vxCOWrYrlr5SX-ojXkJRdSqn2BnwSwJ4oI5eYhxBd75GRODpGXxLw"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 580,206 13 fill=#9fb3c8
+ text c3t 580,210 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 9s..10.8s to=-170,6 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0

GPT-6.2 Sol
- # Photosynthesis: a leaf takes in carbon dioxide from the air and water from the roots, and with the energy of light makes sugar and gives out oxygen.
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 535,132 13 fill=#9fb3c8
+ text c3t 535,136 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 8.8s..10.6s to=-79,30 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0

Gemini 3.8 Flash
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 520,130 13 fill=#9fb3c8
+ text c3t 520,134 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 8.9s..10.7s to=-160,50 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0

Qwen 3.8 Flash
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 540,120 13 fill=#9fb3c8
+ text c3t 540,124 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 8.4s..10.2s to=-110,54 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0
```

</details>

### bubble-orange

> Make the sorted bars turn orange instead of green.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZNbvM2EN37FANny7IckqKlFOqiQLdFF7mAJFO2EFk0RFrK12P1CD1ZwR85_mDL8ErJeN68x_kh5w3-uNR1r8Ga0b1D200a6mq04X-9h3NlLdQ_wvc30FVzhMacztWooe8OR2ehgnPVjQQqqLvDQY_Q69b5GGDn6mxh9G50M2rdg5LsSygGfGehPpRvTOOOKzgb6_RYogR7qcvZjHu72Tj95cB1rtcgOCMZh-2N1C3Y7h9dcgWz9gTljjFou74v33SudbuLeDv3kKmIDnISDhVUQ3M0Y6mHfcLlbSXqdsFBtuMBxhZIfkuV0NZVo0v4tt2jUhEf0pZ4w994R3wLTdSjbhxMElDlBBUHmX8hz2Es1eLHq6pNEgcJWHDCc4StfKgxYlKOu6GcZGLgwAUnnCvPoOQaAQeeqUjAXyPgiSADXiiCgoUjKLbGkIXSBobsNYYsMSAIxQjPcs8g-BoBgshlJMDXCDARCJBcEiykJyjUGoEAKfNIIF4jEJGgOZ0BFSeIOSCXX5j7LGECDGbQYN1oPvXSWDB3e3csRST2betzVyjYDjBcTrUe7TtUtbk4GP7791e-zKm9k6WuskTTtkW12bTVXqdZY5ZSRjMbbZMkEydTRiYkkwBGRfh5Z8G6yk97yShmm5OZnvm2ozmVjHD2Myow2LkndiZhSDKaW0oV5Ynd50gFi7CbtzhUuJCBCt47Kq4EDJwplSQMdGV12Q3m4pI7X3P_5aG_Z95RFQD5ffxvpzxELdZcpgwKyr3HTR6eyMQ193WZ6CuGjPInGpBRGb2KV1SIdcCdjsb0Zgwc6CWk6fh9aa1UNX6j158P-V0d_GXGNuHyT5XmlqCi0hIs7HKNxkbh8SPiR25voouQPxRUruZDei9fW5QUX6vKKuBJXWRMoaTqmRIZGgiz19pYrAPWKiMBMy9hpTLiRrGKitVd8yHPr5q59wsSXhw9XAc8yV6cPnw8fuloAjD3dV45mrwJV_hgxUP-77sGC-r9eBimKwsS_2CyR90du9XO4XIhfnRJmBwS-oWEWpFwetgygoQTQSTJiNpG0tjMLByVo-cMZn-5cww2fxNvbPUDvNNPG9D7dRFzs4HBX-21uYyWQDXsw-4F7qhP0LX-G7cy_6p0Ni1qdBsC-6LD9m-vxAyawsdRRwfr0rsCdWC1cDmDMyGaHvYJjnxBRxl6H-J8b4na2sU1Uv3pl8hw8oN2FuzRb5qLmjDqf5m0O3rR72kVTQ4hJbD90MP1gYPWjHFzTe8ghY-5a3RQmkwkPY2tuYzgupO24dfZjJ8-cPsVSghN3zWfMJm-ZDQLZl_UB-ZQ5kd2X_hHdvk4PK7Qxn6zl6bR1m7-Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-orange-before.jpg" width="200" alt="bubble-orange: before"></a><br>[`bubble-sort.reel`](../evals/edit-bases/bubble-sort.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZNbvM2EN37FANny7IckqKlFOqiQLdFF7mAJFO2EFk0RFrK12P1CD1ZwR85_mDL8ErJeN68x_kh5w3-uNR1r8Ga0b1D200a6mq04X-9h3NlLdQ_wvc30FVzhMacztWooe8OR2ehgnPVjQQqqLvDQY_Q69b5GGDn6mxh9G50M2rdg5LsSygGfGehPpRvTOOOKzgb6_RYogR7qcvZjHu72Tj95cB1rtcgOCMZh-2N1C3Y7h9dcgWz9gTljjFou74v33SudbuLeDv3kKmIDnISDhVUQ3M0Y6mHfcLlbSXqdsFBtuMBxhZIfkuV0NZVo0v4tt2jUhEf0pZ4w994R3wLTdSjbhxMElDlBBUHmX8hz2Es1eLHq6pNEgcJWHDCc4StfKgxYlKOu6GcZGLgwAUnnCvPoOQaAQeeqUjAXyPgiSADXiiCgoUjKLbGkIXSBobsNYYsMSAIxQjPcs8g-BoBgshlJMDXCDARCJBcEiykJyjUGoEAKfNIIF4jEJGgOZ0BFSeIOSCXX5j7LGECDGbQYN1oPvXSWDB3e3csRST2betzVyjYDjBcTrUe7TtUtbk4GP7791e-zKm9k6WuskTTtkW12bTVXqdZY5ZSRjMbbZMkEydTRiYkkwBGRfh5Z8G6yk97yShmm5OZnvm2ozmVjHD2Myow2LkndiZhSDKaW0oV5Ynd50gFi7CbtzhUuJCBCt47Kq4EDJwplSQMdGV12Q3m4pI7X3P_5aG_Z95RFQD5ffxvpzxELdZcpgwKyr3HTR6eyMQ193WZ6CuGjPInGpBRGb2KV1SIdcCdjsb0Zgwc6CWk6fj9rW2LVoqlavxGrz8f8rs6-MuMbcLlnyrNLUFFpSVY2OUajY3C40fEj9zeRBchfyioXM2H9F6-tigpvlaVVcCTusiYQknVMyUyNBBmr7WxWAesVUYCZl7CSmXEjWIVFau75kOeXzVz7xckvDh6uA54kr04ffh4_NLRBGDu67xyNHkTrvDBiof833cNFtT78TBMVxYk_sFkj7o7dqudw-VC_OiSMDkk9AsJtSLh9LBlBAkngkiSEbWNpLGZWTgqR88ZzP5y5xhs_ibe2OoHeKefNqD36yLmZgODv9prcxktgWrYh90L3FGfoGv9N25l_lXpbFrU6DYE9kWH7d9eiRk0hY-jjg7WpXcF6sBq4XIGZ0I0PewTHPmCjjL0PsT53hK1tYtrpPrTL5Hh5AftLNij3zQXNWHU_zJpd_Si39MqmhxCSmD7oYfrAwetGePmmt5BCh9z1-igNJlIehpbcxnBdSdtw6-zGT994PYrlBCavms-YTJ9yWgWzL6oD8yhzI_svvCP7PJxeFyhjf1mL02jrd38Dw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-orange-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jZbNjvI2FIb3XMURs3Vdn2PHJCOli0rdVl3MDYTgDNGEGMUGpr2sXkKvrPJP-PgEQaxA5rx-Xvv8mMmYAbQS31ILoI2D7Wf9JgxuSMPROm-mGhW407a-2GnnVitvvj343g8GJAlWEKx_P223gwFnJ78G1_9jatJwMf3n3tcbIaDrh6F-M6Ux3Sbp3WWAQie1uzRHl3WooRnbvZ1qM-6yruwaue1mHRQbijIxS8pbVFY730w-67tuh1on_bFxDjI3fsc78K00oyfTejgrQF0y1ASq_EYqYar1HEdN02WLowKsiFGJsFYPPSZNvuN-rM8qEwhIEiPSgaDVEoCACp0A9BqAMqAAqjRDKeIRtFgiFDG1kVC8RigyAUFqwagoA0HSEgBBlioB8DUAZoAERYphpQKg0ksACUqVCSBfA8gEaA9HQE0MsQQk9Y1luCXMgtGOBpyf7JeZCwsu_c7va5nAoWzD3VUa1iOMp8PWTO4dmq09eRj_-_dXgtYejs1k3J0tfbUl266rmtWqa3Ym95pwnAteuLR2VuxM7FywM7KzBMFl_HnjwPnm89NMteBYrA72_Cy2m-yhFozEz6pIcJeBuQuLTVLw0nGuOWV6uCMdV6RbvaWmwhkGOkZvuLwCBHhba8UEmMaZuh_tyedwWgr_5WF8IG-4joLyfv8fQWXctVoKORdQcQoRN_fwxCYuhS_bxJAxFJyeeEDBVYqqXnEhlwV3Plo72CkyMFjI3fHbW9c1hRBz1ujGbzgf0l0ewjATqzj8c6bJMdRcOYaVm8doKhRKHzJ9qPXN7jLeH0quFu9DhaiQW1QcX8vKouBJXlS6QsX1MycqFhAWr5WxXBYsZUYBFsHCQmbkjWOdHOu74kMqr54pxEULL7YeLgue3F7qPnzcfvloErAMeV44mrrZrgqbVQ_5P2YNVjzEUWymKwVZeDDFo-pO1eoucbiw0Losdg6L9cJirlg8PawFQ0ZMMsUKptcJmopZxKMSBmZcDsOdMK6FSbxyzd8Qgn76B_Q-D3jwFwtjGO1be5ocg2bcQfizA35vDtB34RMG03kIr0rvYNuHIczXceOQdFj_FZzY0XD42JsU4Hx-V2AbqQ5OR_A27mbGXZYjzepkw-ziPldzg3FuDk2oP5p2n07-abwDt7eTv7qJrf6njf5dNP0eT2tmXrwSWH-Y8frAQWcn6Pqzmd9BDh-XvjXRaV5i-Wns7GkC3x-Mi79e7PQVNu6-YwqhHfr2C852qAUv4nJI6oPlmOZH6yHxj9bV4-1xAZvqzZ3a1ji3-h8"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-orange-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −5 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZNbvM2EN37FANny7IckqKlFOqiQLdFF7mAJFO2EFk0RFrK12P1CD1ZwR85_mDL8ErJeN68x_kh5w3-uNR1r8Ga0b1D200a6mq04X-9h3NlLdQ_wvc30FVzhMacztWooe8OR2ehgnPVjQQqqLvDQY_Q69b5GGDn6mxh9G50M2rdg5LsSygGfGehPpRvTOOOKzgb6_RYogR7qcvZjHu72Tj95cB1rtcgOCMZh-2N1C3Y7h9dcgWz9gTljjFou74v33SudbuLeDv3kKmIDnISDhVUQ3M0Y6mHfcLlbSXqdsFBtuMBxhZIfkuV0NZVo0v4tt2jUhEf0pZ4w994R3wLTdSjbhxMElDlBBUHmX8hz2Es1eLHq6pNEgcJWHDCc4StfKgxYlKOu6GcZGLgwAUnnCvPoOQaAQeeqUjAXyPgiSADXiiCgoUjKLbGkIXSBobsNYYsMSAIxQjPcs8g-BoBgshlJMDXCDARCJBcEiykJyjUGoEAKfNIIF4jEJGgOZ0BFSeIOSCXX5j7LGECDGbQYN1oPvXSWDB3e3csRST2betzVyjYDjBcTrUe7TtUtbk4GP7791e-zKm9k6WuskTTtkW12bTVXqdZY5ZSRjMbbZMkEydTRiYkkwBGRfh5Z8G6yk97yShmm5OZnvm2ozmVjHD2Myow2LkndiZhSDKaW0oV5Ynd50gFi7CbtzhUuJCBCt47Kq4EDJwplSQMdGV12Q3m4pI7X3P_5aG_Z95RFQD5ffxvpzxELdZcpgwKyr3HTR6eyMQ193WZ6CuGjPInGpBRGb2KV1SIdcCdjsb0Zgwc6CWk6fj9rW3zhrGlavxGrz8f8rs6-MuMbcLlnyrNLUFFpSVY2OUajY3C40fEj9zeRBchfyioXM2H9F6-tigpvlaVVcCTusiYQknVMyUyNBBmr7WxWAesVUYCZl7CSmXEjWIVFau75kOeXzVz7xckvDh6uA54kr04ffh4_NLRBGDu67xyNHkTrvDBiof833cNFtT78TBMVxYk_sFkj7o7dqudw-VC_OiSMDkk9AsJtSLh9LBlBAkngkiSEbWNpLGZWTgqR88ZzP5y5xhs_ibe2OoHeKefNqD36yLmZgODv9prcxktgWrYh90L3FGfoGv9N25l_lXpbFrU6DYE9kWH7d9eiRk0hY-jjg7WpXcF6sBq4XIGZ0I0PewTHPmCjjL0PsT53hK1tYtrpPrTL5Hh5AftLNij3zQXNWHU_zJpd_Si39MqmhxCSmD7oYfrAwetGePmmt5BCh9z1-igNJlIehpbcxnBdSdtw6-zGT994PYrlBCavms-YTJ9yWgWzL6oD8yhzI_svvCP7PJxeFyhjf1mL02jrd38Dw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-orange-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZNbvM2EN37FANny7IckqKlFOqiQLdFF7mAJFO2EFk0RFrK12P1CD1ZwR85_mDL8ErJeN68x_kh5w3-uNR1r8Ga0b1D200a6mq04X-9h3NlLdQ_wvc30FVzhMacztWooe8OR2ehgnPVjQQqqLvDQY_Q69b5GGDn6mxh9G50M2rdg5LsSygGfGehPpRvTOOOKzgb6_RYogR7qcvZjHu72Tj95cB1rtcgOCMZh-2N1C3Y7h9dcgWz9gTljjFou74v33SudbuLeDv3kKmIDnISDhVUQ3M0Y6mHfcLlbSXqdsFBtuMBxhZIfkuV0NZVo0v4tt2jUhEf0pZ4w994R3wLTdSjbhxMElDlBBUHmX8hz2Es1eLHq6pNEgcJWHDCc4StfKgxYlKOu6GcZGLgwAUnnCvPoOQaAQeeqUjAXyPgiSADXiiCgoUjKLbGkIXSBobsNYYsMSAIxQjPcs8g-BoBgshlJMDXCDARCJBcEiykJyjUGoEAKfNIIF4jEJGgOZ0BFSeIOSCXX5j7LGECDGbQYN1oPvXSWDB3e3csRST2betzVyjYDjBcTrUe7TtUtbk4GP7791e-zKm9k6WuskTTtkW12bTVXqdZY5ZSRjMbbZMkEydTRiYkkwBGRfh5Z8G6yk97yShmm5OZnvm2ozmVjHD2Myow2LkndiZhSDKaW0oV5Ynd50gFi7CbtzhUuJCBCt47Kq4EDJwplSQMdGV12Q3m4pI7X3P_5aG_Z95RFQD5ffxvpzxELdZcpgwKyr3HTR6eyMQ193WZ6CuGjPInGpBRGb2KV1SIdcCdjsb0Zgwc6CWk6fj9rW2LVoqlavxGrz8f8rs6-MuMbcLlnyrNLUFFpSVY2OUajY3C40fEj9zeRBchfyioXM2H9F6-tigpvlaVVcCTusiYQknVMyUyNBBmr7WxWAesVUYCZl7CSmXEjWIVFau75kOeXzVz7xckvDh6uA54kr04ffh4_NLRBGDu67xyNHkTrvDBiof833cNFtT78TBMVxYk_sFkj7o7dqudw-VC_OiSMDkk9AsJtSLh9LBlBAkngkiSEbWNpLGZWTgqR88ZzP5y5xhs_ibe2OoHeKefNqD36yLmZgODv9prcxktgWrYh90L3FGfoGv9N25l_lXpbFrU6DYE9kWH7d9eiRk0hY-jjg7WpXcF6sBq4XIGZ0I0PewTHPmCjjL0PsT53hK1tYtrpPrTL5Hh5AftLNij3zQXNWHU_zJpd_Si39MqmhxCSmD7oYfrAwetGePmmt5BCh9z1-igNJlIehpbcxnBdSdtw6-zGT994PYrlBCavms-YTJ9yWgWzL6oD8yhzI_svvCP7PJxeFyhjf1mL02jrd38Dw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-orange-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- color v5 11.2s #82aaff>#3cff9a
- color v4 15.6s #82aaff>#3cff9a
- color v3 18.4s #82aaff>#3cff9a
- color v1,v2 20.2s #82aaff>#3cff9a
+ color v5 11.2s #82aaff>#ff9f43
+ color v4 15.6s #82aaff>#ff9f43
+ color v3 18.4s #82aaff>#ff9f43
+ color v1,v2 20.2s #82aaff>#ff9f43

GPT-6.2 Sol
- # Bubble sort: five bars sorted pass by pass; each compare lights a pair, a bigger left bar swaps right.
- color v5 11.2s #82aaff>#3cff9a
- color v4 15.6s #82aaff>#3cff9a
- color v3 18.4s #82aaff>#3cff9a
- color v1,v2 20.2s #82aaff>#3cff9a
+ color v5 11.2s #82aaff>#ffa500
+ color v4 15.6s #82aaff>#ffa500
+ color v3 18.4s #82aaff>#ffa500
+ color v1,v2 20.2s #82aaff>#ffa500

Gemini 3.8 Flash
- color v5 11.2s #82aaff>#3cff9a
- color v4 15.6s #82aaff>#3cff9a
- color v3 18.4s #82aaff>#3cff9a
- color v1,v2 20.2s #82aaff>#3cff9a
+ color v5 11.2s #82aaff>#ff8c00
+ color v4 15.6s #82aaff>#ff8c00
+ color v3 18.4s #82aaff>#ff8c00
+ color v1,v2 20.2s #82aaff>#ff8c00

Qwen 3.8 Flash
- color v5 11.2s #82aaff>#3cff9a
- color v4 15.6s #82aaff>#3cff9a
- color v3 18.4s #82aaff>#3cff9a
- color v1,v2 20.2s #82aaff>#3cff9a
+ color v5 11.2s #82aaff>#ff9f43
+ color v4 15.6s #82aaff>#ff9f43
+ color v3 18.4s #82aaff>#ff9f43
+ color v1,v2 20.2s #82aaff>#ff9f43
```

</details>

### bubble-slow-swaps

> Make every swap take 0.8 seconds instead of 0.5.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZNbvM2EN37FANny7IckqKlFOqiQLdFF7mAJFO2EFk0RFrK12P1CD1ZwR85_mDL8ErJeN68x_kh5w3-uNR1r8Ga0b1D200a6mq04X-9h3NlLdQ_wvc30FVzhMacztWooe8OR2ehgnPVjQQqqLvDQY_Q69b5GGDn6mxh9G50M2rdg5LsSygGfGehPpRvTOOOKzgb6_RYogR7qcvZjHu72Tj95cB1rtcgOCMZh-2N1C3Y7h9dcgWz9gTljjFou74v33SudbuLeDv3kKmIDnISDhVUQ3M0Y6mHfcLlbSXqdsFBtuMBxhZIfkuV0NZVo0v4tt2jUhEf0pZ4w994R3wLTdSjbhxMElDlBBUHmX8hz2Es1eLHq6pNEgcJWHDCc4StfKgxYlKOu6GcZGLgwAUnnCvPoOQaAQeeqUjAXyPgiSADXiiCgoUjKLbGkIXSBobsNYYsMSAIxQjPcs8g-BoBgshlJMDXCDARCJBcEiykJyjUGoEAKfNIIF4jEJGgOZ0BFSeIOSCXX5j7LGECDGbQYN1oPvXSWDB3e3csRST2betzVyjYDjBcTrUe7TtUtbk4GP7791e-zKm9k6WuskTTtkW12bTVXqdZY5ZSRjMbbZMkEydTRiYkkwBGRfh5Z8G6yk97yShmm5OZnvm2ozmVjHD2Myow2LkndiZhSDKaW0oV5Ynd50gFi7CbtzhUuJCBCt47Kq4EDJwplSQMdGV12Q3m4pI7X3P_5aG_Z95RFQD5ffxvpzxELdZcpgwKyr3HTR6eyMQ193WZ6CuGjPInGpBRGb2KV1SIdcCdjsb0Zgwc6CWk6fh9aa1UNX6j158P-V0d_GXGNuHyT5XmlqCi0hIs7HKNxkbh8SPiR25voouQPxRUruZDei9fW5QUX6vKKuBJXWRMoaTqmRIZGgiz19pYrAPWKiMBMy9hpTLiRrGKitVd8yHPr5q59wsSXhw9XAc8yV6cPnw8fuloAjD3dV45mrwJV_hgxUP-77sGC-r9eBimKwsS_2CyR90du9XO4XIhfnRJmBwS-oWEWpFwetgygoQTQSTJiNpG0tjMLByVo-cMZn-5cww2fxNvbPUDvNNPG9D7dRFzs4HBX-21uYyWQDXsw-4F7qhP0LX-G7cy_6p0Ni1qdBsC-6LD9m-vxAyawsdRRwfr0rsCdWC1cDmDMyGaHvYJjnxBRxl6H-J8b4na2sU1Uv3pl8hw8oN2FuzRb5qLmjDqf5m0O3rR72kVTQ4hJbD90MP1gYPWjHFzTe8ghY-5a3RQmkwkPY2tuYzgupO24dfZjJ8-cPsVSghN3zWfMJm-ZDQLZl_UB-ZQ5kd2X_hHdvk4PK7Qxn6zl6bR1m7-Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-slow-swaps-before.jpg" width="200" alt="bubble-slow-swaps: before"></a><br>[`bubble-sort.reel`](../evals/edit-bases/bubble-sort.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZLjuM2EN37FAX3lmH4Ey11oCwCZBtk0ReQZKottCwaIi315Fg5Qk4WsEh5PGOp4ZW66ffqPbKqyHqBP6513RtwdvSv0HaTgboaHf5vjnCpnIP6G35_A1M1J2js-VKNBvru_eQdVHCpupFABXX3_m5G6E3rQwxwc3VxMAYY3Y3G9KAV-5SagTg4qN_LF2b4QWi4WOfNWHIF7lqXsx2Pbrfz5tOD73xvQApGMgH7O6t7cN0_phQaZhMEygNj0HZ9X76Y3Jj2EPlu7iHTkY12Eo9rqIbmZMfSDMfEy9tK1u3Cg-wgkMYWSn4vldjOV6NP_LY9cq0jH48t6eLf_EH4npqkR9N4mBRwnROuBaj8k4scxlIvOFFVbbI4KOCFICLnsFerHiMnnXE3lJNKCgKEFEQIHRS02hIQIDIdBcRzAiIJZCAKTbhkuAXNthQyTC0qZM8pZEmBg9SMiCwPClJsCXCQuYoC_DkBngQkKKEIL1QQKPSWgASl8iggnxOQUaA5X4BrQTjPgQv1yfNwSjwRBjsYcH60H2YpLJi7oz-VMgqHsg1nV2jYDzBcz7UZ3StUtb16GP7791ex9Kl7sKVvtmTTtkW127XV0aReY45SRjMX1yZFJkGmjEycTBIYlfjzwYHzVej2klGe7c52-grbjvZcMiLYjyxUcHNP3EywSTKaO0o1FUk9nJHGFel2L7Gp-CIGGtEHqm8CDLwttSIMTOVM2Q326hNcbMF_WcUH5QANhPwx_ndQjlGLLciUQUGFo5SzZ1zyDfS2Sc4QTsUXDjijKqD4GurRhNwmPPhobG9H1EBs6o3fl8JKORN3fnF7gsqfAoerjO3w6k95Fo5wTZUjvHDLJRrLRMSPjB-1v4su4_FJqjbPQwVUyCxXa6i1pGwSvsiLikeo1srzuxOF5cOz54pYbhO2MqMgYjcyI-8c6-hY33Vsyo3Ib55FwKGFJxuPbxO-OL3Ye3y9-dLWJPA8JGRja-ouXBGCFQ9Fh9FuNw0vaMAJbKabCifhuWRr1R2r1c14tZDQuQQ7h2C9EMwVwd3DnhFOBJFEkYzofRSNxcxwq4IHTVwOV7vguBbu4Z2rvkEA_TD_vN7GMD9bGMLFXtvr6AhUwxEnL_Anc4auDd84k4U3pXNpTKN7DBySDvu_gxM7GApvJxMBzqdXBWpUdXC9gLcYzQzHROdiYUcb5ohxvs-IxrkFGqX-DCMk7vzdeAfuFObMxQ22-l82TY7B9GsaRBMAjwT2b2a4PW_Q2jHOrekVpPA2d41Bp2mJpIextdcRfHc2Dn-d7fgRArefmEJo-q75gMn2JaMZLoekrixjmtfWQ-LX1tV6eL4hG-vNXZvGOLf7Hw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-slow-swaps-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +12 −12 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZLjuM2EN37FAX3lmH4Ey11oCwCZBtk0ReQZKottCwaIi315Fg5Qk4WsEh5PGOp4ZW66ffqPbKqyHqBP6513RtwdvSv0HaTgboaHf5vjnCpnIP6G35_A1M1J2js-VKNBvru_eQdVHCpupFABXX3_m5G6E3rQwxwc3VxMAYY3Y3G9KAV-5SagTg4qN_LF2b4QWi4WOfNWHIF7lqXsx2Pbrfz5tOD73xvQApGMgH7O6t7cN0_phQaZhMEygNj0HZ9X76Y3Jj2EPlu7iHTkY12Eo9rqIbmZMfSDMfEy9tK1u3Cg-wgkMYWSn4vldjOV6NP_LY9cq0jH48t6eLf_EH4npqkR9N4mBRwnROuBaj8k4scxlIvOFFVbbI4KOCFICLnsFerHiMnnXE3lJNKCgKEFEQIHRS02hIQIDIdBcRzAiIJZCAKTbhkuAXNthQyTC0qZM8pZEmBg9SMiCwPClJsCXCQuYoC_DkBngQkKKEIL1QQKPSWgASl8iggnxOQUaA5X4BrQTjPgQv1yfNwSjwRBjsYcH60H2YpLJi7oz-VMgqHsg1nV2jYDzBcz7UZ3StUtb16GP7791ex9Kl7sKVvtmTTtkW127XV0aReY45SRjMX1yZFJkGmjEycTBIYlfjzwYHzVej2klGe7c52-grbjvZcMiLYjyxUcHNP3EywSTKaO0o1FUk9nJHGFel2L7Gp-CIGGtEHqm8CDLwttSIMTOVM2Q326hNcbMF_WcUH5QANhPwx_ndQjlGLLciUQUGFo5SzZ1zyDfS2Sc4QTsUXDjijKqD4GurRhNwmPPhobG9H1EBs6o3fl8JKORN3fnF7gsqfAoerjO3w6k95Fo5wTZUjvHDLJRrLRMSPjB-1v4su4_FJqjbPQwVUyCxXa6i1pGwSvsiLikeo1srzuxOF5cOz54pYbhO2MqMgYjcyI-8c6-hY33Vsyo3Ib55FwKGFJxuPbxO-OL3Ye3y9-dLWJPA8JGRja-ouXBGCFQ9Fh9FuNw0vaMAJbKabCifhuWRr1R2r1c14tZDQuQQ7h2C9EMwVwd3DnhFOBJFEkYzofRSNxcxwq4IHTVwOV7vguBbu4Z2rvkEA_TD_vN7GMD9bGMLFXtvr6AhUwxEnL_Anc4auDd84k4U3pXNpTKN7DBySDvu_gxM7GApvJxMBzqdXBWpUdXC9gLcYzQzHROdiYUcb5ohxvs-IxrkFGqX-DCMk7vzdeAfuFObMxQ22-l82TY7B9GsaRBMAjwT2b2a4PW_Q2jHOrekVpPA2d41Bp2mJpIextdcRfHc2Dn-d7fgRArefmEJo-q75gMn2JaMZLoekrixjmtfWQ-LX1tV6eL4hG-vNXZvGOLf7Hw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-slow-swaps-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +12 −12 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZLjuM2EN37FAX3lmH4Ey11oCwCZBtk0ReQZKottCwaIi315Fg5Qk4WsEh5PGOp4ZW66ffqPbKqyHqBP6513RtwdvSv0HaTgboaHf5vjnCpnIP6G35_A1M1J2js-VKNBvru_eQdVHCpupFABXX3_m5G6E3rQwxwc3VxMAYY3Y3G9KAV-5SagTg4qN_LF2b4QWi4WOfNWHIF7lqXsx2Pbrfz5tOD73xvQApGMgH7O6t7cN0_phQaZhMEygNj0HZ9X76Y3Jj2EPlu7iHTkY12Eo9rqIbmZMfSDMfEy9tK1u3Cg-wgkMYWSn4vldjOV6NP_LY9cq0jH48t6eLf_EH4npqkR9N4mBRwnROuBaj8k4scxlIvOFFVbbI4KOCFICLnsFerHiMnnXE3lJNKCgKEFEQIHRS02hIQIDIdBcRzAiIJZCAKTbhkuAXNthQyTC0qZM8pZEmBg9SMiCwPClJsCXCQuYoC_DkBngQkKKEIL1QQKPSWgASl8iggnxOQUaA5X4BrQTjPgQv1yfNwSjwRBjsYcH60H2YpLJi7oz-VMgqHsg1nV2jYDzBcz7UZ3StUtb16GP7791ex9Kl7sKVvtmTTtkW127XV0aReY45SRjMX1yZFJkGmjEycTBIYlfjzwYHzVej2klGe7c52-grbjvZcMiLYjyxUcHNP3EywSTKaO0o1FUk9nJHGFel2L7Gp-CIGGtEHqm8CDLwttSIMTOVM2Q326hNcbMF_WcUH5QANhPwx_ndQjlGLLciUQUGFo5SzZ1zyDfS2Sc4QTsUXDjijKqD4GurRhNwmPPhobG9H1EBs6o3fl8JKORN3fnF7gsqfAoerjO3w6k95Fo5wTZUjvHDLJRrLRMSPjB-1v4su4_FJqjbPQwVUyCxXa6i1pGwSvsiLikeo1srzuxOF5cOz54pYbhO2MqMgYjcyI-8c6-hY33Vsyo3Ib55FwKGFJxuPbxO-OL3Ye3y9-dLWJPA8JGRja-ouXBGCFQ9Fh9FuNw0vaMAJbKabCifhuWRr1R2r1c14tZDQuQQ7h2C9EMwVwd3DnhFOBJFEkYzofRSNxcxwq4IHTVwOV7vguBbu4Z2rvkEA_TD_vN7GMD9bGMLFXtvr6AhUwxEnL_Anc4auDd84k4U3pXNpTKN7DBySDvu_gxM7GApvJxMBzqdXBWpUdXC9gLcYzQzHROdiYUcb5ohxvs-IxrkFGqX-DCMk7vzdeAfuFObMxQ22-l82TY7B9GsaRBMAjwT2b2a4PW_Q2jHOrekVpPA2d41Bp2mJpIextdcRfHc2Dn-d7fgRArefmEJo-q75gMn2JaMZLoekrixjmtfWQ-LX1tV6eL4hG-vNXZvGOLf7Hw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-slow-swaps-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +12 −12 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZLjuM2EN37FAX3lmH4Ey11oCwCZBtk0ReQZKottCwaIi315Fg5Qk4WsEh5PGOp4ZW66ffqPbKqyHqBP6513RtwdvSv0HaTgboaHf5vjnCpnIP6G35_A1M1J2js-VKNBvru_eQdVHCpupFABXX3_m5G6E3rQwxwc3VxMAYY3Y3G9KAV-5SagTg4qN_LF2b4QWi4WOfNWHIF7lqXsx2Pbrfz5tOD73xvQApGMgH7O6t7cN0_phQaZhMEygNj0HZ9X76Y3Jj2EPlu7iHTkY12Eo9rqIbmZMfSDMfEy9tK1u3Cg-wgkMYWSn4vldjOV6NP_LY9cq0jH48t6eLf_EH4npqkR9N4mBRwnROuBaj8k4scxlIvOFFVbbI4KOCFICLnsFerHiMnnXE3lJNKCgKEFEQIHRS02hIQIDIdBcRzAiIJZCAKTbhkuAXNthQyTC0qZM8pZEmBg9SMiCwPClJsCXCQuYoC_DkBngQkKKEIL1QQKPSWgASl8iggnxOQUaA5X4BrQTjPgQv1yfNwSjwRBjsYcH60H2YpLJi7oz-VMgqHsg1nV2jYDzBcz7UZ3StUtb16GP7791ex9Kl7sKVvtmTTtkW127XV0aReY45SRjMX1yZFJkGmjEycTBIYlfjzwYHzVej2klGe7c52-grbjvZcMiLYjyxUcHNP3EywSTKaO0o1FUk9nJHGFel2L7Gp-CIGGtEHqm8CDLwttSIMTOVM2Q326hNcbMF_WcUH5QANhPwx_ndQjlGLLciUQUGFo5SzZ1zyDfS2Sc4QTsUXDjijKqD4GurRhNwmPPhobG9H1EBs6o3fl8JKORN3fnF7gsqfAoerjO3w6k95Fo5wTZUjvHDLJRrLRMSPjB-1v4su4_FJqjbPQwVUyCxXa6i1pGwSvsiLikeo1srzuxOF5cOz54pYbhO2MqMgYjcyI-8c6-hY33Vsyo3Ib55FwKGFJxuPbxO-OL3Ye3y9-dLWJPA8JGRja-ouXBGCFQ9Fh9FuNw0vaMAJbKabCifhuWRr1R2r1c14tZDQuQQ7h2C9EMwVwd3DnhFOBJFEkYzofRSNxcxwq4IHTVwOV7vguBbu4Z2rvkEA_TD_vN7GMD9bGMLFXtvr6AhUwxEnL_Anc4auDd84k4U3pXNpTKN7DBySDvu_gxM7GApvJxMBzqdXBWpUdXC9gLcYzQzHROdiYUcb5ohxvs-IxrkFGqX-DCMk7vzdeAfuFObMxQ22-l82TY7B9GsaRBMAjwT2b2a4PW_Q2jHOrekVpPA2d41Bp2mJpIextdcRfHc2Dn-d7fgRArefmEJo-q75gMn2JaMZLoekrixjmtfWQ-LX1tV6eL4hG-vNXZvGOLf7Hw"><img src="https://muskec06.github.io/tinyreel/media/edits/bubble-slow-swaps-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +12 −12 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- move v4 6.8s..7.3s from=0,0 to=64,0 ease=inout
- move v2 6.8s..7.3s from=0,0 to=-64,0 ease=inout
- move v5 9.2s..9.7s from=0,0 to=64,0 ease=inout
- move v1 9.2s..9.7s from=0,0 to=-64,0 ease=inout
- move v5 10.4s..10.9s from=0,0 to=64,0 ease=inout
- move v3 10.4s..10.9s from=0,0 to=-64,0 ease=inout
- move v4 13.6s..14.1s from=0,0 to=64,0 ease=inout
- move v1 13.6s..14.1s from=0,0 to=-64,0 ease=inout
- move v4 14.8s..15.3s from=0,0 to=64,0 ease=inout
- move v3 14.8s..15.3s from=0,0 to=-64,0 ease=inout
- move v2 16.8s..17.3s from=0,0 to=64,0 ease=inout
- move v1 16.8s..17.3s from=0,0 to=-64,0 ease=inout
+ move v4 6.8s..7.6s from=0,0 to=64,0 ease=inout
+ move v2 6.8s..7.6s from=0,0 to=-64,0 ease=inout
+ move v5 9.2s..10s from=0,0 to=64,0 ease=inout
+ move v1 9.2s..10s from=0,0 to=-64,0 ease=inout
+ move v5 10.4s..11.2s from=0,0 to=64,0 ease=inout
+ move v3 10.4s..11.2s from=0,0 to=-64,0 ease=inout
+ move v4 13.6s..14.4s from=0,0 to=64,0 ease=inout
+ move v1 13.6s..14.4s from=0,0 to=-64,0 ease=inout
+ move v4 14.8s..15.6s from=0,0 to=64,0 ease=inout
+ move v3 14.8s..15.6s from=0,0 to=-64,0 ease=inout
+ move v2 16.8s..17.6s from=0,0 to=64,0 ease=inout
+ move v1 16.8s..17.6s from=0,0 to=-64,0 ease=inout

GPT-6.2 Sol
- move v4 6.8s..7.3s from=0,0 to=64,0 ease=inout
- move v2 6.8s..7.3s from=0,0 to=-64,0 ease=inout
- move v5 9.2s..9.7s from=0,0 to=64,0 ease=inout
- move v1 9.2s..9.7s from=0,0 to=-64,0 ease=inout
- move v5 10.4s..10.9s from=0,0 to=64,0 ease=inout
- move v3 10.4s..10.9s from=0,0 to=-64,0 ease=inout
- move v4 13.6s..14.1s from=0,0 to=64,0 ease=inout
- move v1 13.6s..14.1s from=0,0 to=-64,0 ease=inout
- move v4 14.8s..15.3s from=0,0 to=64,0 ease=inout
- move v3 14.8s..15.3s from=0,0 to=-64,0 ease=inout
- move v2 16.8s..17.3s from=0,0 to=64,0 ease=inout
- move v1 16.8s..17.3s from=0,0 to=-64,0 ease=inout
+ move v4 6.8s..7.6s from=0,0 to=64,0 ease=inout
+ move v2 6.8s..7.6s from=0,0 to=-64,0 ease=inout
+ move v5 9.2s..10s from=0,0 to=64,0 ease=inout
+ move v1 9.2s..10s from=0,0 to=-64,0 ease=inout
+ move v5 10.4s..11.2s from=0,0 to=64,0 ease=inout
+ move v3 10.4s..11.2s from=0,0 to=-64,0 ease=inout
+ move v4 13.6s..14.4s from=0,0 to=64,0 ease=inout
+ move v1 13.6s..14.4s from=0,0 to=-64,0 ease=inout
+ move v4 14.8s..15.6s from=0,0 to=64,0 ease=inout
+ move v3 14.8s..15.6s from=0,0 to=-64,0 ease=inout
+ move v2 16.8s..17.6s from=0,0 to=64,0 ease=inout
+ move v1 16.8s..17.6s from=0,0 to=-64,0 ease=inout

Gemini 3.8 Flash
- move v4 6.8s..7.3s from=0,0 to=64,0 ease=inout
- move v2 6.8s..7.3s from=0,0 to=-64,0 ease=inout
- move v5 9.2s..9.7s from=0,0 to=64,0 ease=inout
- move v1 9.2s..9.7s from=0,0 to=-64,0 ease=inout
- move v5 10.4s..10.9s from=0,0 to=64,0 ease=inout
- move v3 10.4s..10.9s from=0,0 to=-64,0 ease=inout
- move v4 13.6s..14.1s from=0,0 to=64,0 ease=inout
- move v1 13.6s..14.1s from=0,0 to=-64,0 ease=inout
- move v4 14.8s..15.3s from=0,0 to=64,0 ease=inout
- move v3 14.8s..15.3s from=0,0 to=-64,0 ease=inout
- move v2 16.8s..17.3s from=0,0 to=64,0 ease=inout
- move v1 16.8s..17.3s from=0,0 to=-64,0 ease=inout
+ move v4 6.8s..7.6s from=0,0 to=64,0 ease=inout
+ move v2 6.8s..7.6s from=0,0 to=-64,0 ease=inout
+ move v5 9.2s..10s from=0,0 to=64,0 ease=inout
+ move v1 9.2s..10s from=0,0 to=-64,0 ease=inout
+ move v5 10.4s..11.2s from=0,0 to=64,0 ease=inout
+ move v3 10.4s..11.2s from=0,0 to=-64,0 ease=inout
+ move v4 13.6s..14.4s from=0,0 to=64,0 ease=inout
+ move v1 13.6s..14.4s from=0,0 to=-64,0 ease=inout
+ move v4 14.8s..15.6s from=0,0 to=64,0 ease=inout
+ move v3 14.8s..15.6s from=0,0 to=-64,0 ease=inout
+ move v2 16.8s..17.6s from=0,0 to=64,0 ease=inout
+ move v1 16.8s..17.6s from=0,0 to=-64,0 ease=inout

Qwen 3.8 Flash
- move v4 6.8s..7.3s from=0,0 to=64,0 ease=inout
- move v2 6.8s..7.3s from=0,0 to=-64,0 ease=inout
- move v5 9.2s..9.7s from=0,0 to=64,0 ease=inout
- move v1 9.2s..9.7s from=0,0 to=-64,0 ease=inout
- move v5 10.4s..10.9s from=0,0 to=64,0 ease=inout
- move v3 10.4s..10.9s from=0,0 to=-64,0 ease=inout
- move v4 13.6s..14.1s from=0,0 to=64,0 ease=inout
- move v1 13.6s..14.1s from=0,0 to=-64,0 ease=inout
- move v4 14.8s..15.3s from=0,0 to=64,0 ease=inout
- move v3 14.8s..15.3s from=0,0 to=-64,0 ease=inout
- move v2 16.8s..17.3s from=0,0 to=64,0 ease=inout
- move v1 16.8s..17.3s from=0,0 to=-64,0 ease=inout
+ move v4 6.8s..7.6s from=0,0 to=64,0 ease=inout
+ move v2 6.8s..7.6s from=0,0 to=-64,0 ease=inout
+ move v5 9.2s..10s from=0,0 to=64,0 ease=inout
+ move v1 9.2s..10s from=0,0 to=-64,0 ease=inout
+ move v5 10.4s..11.2s from=0,0 to=64,0 ease=inout
+ move v3 10.4s..11.2s from=0,0 to=-64,0 ease=inout
+ move v4 13.6s..14.4s from=0,0 to=64,0 ease=inout
+ move v1 13.6s..14.4s from=0,0 to=-64,0 ease=inout
+ move v4 14.8s..15.6s from=0,0 to=64,0 ease=inout
+ move v3 14.8s..15.6s from=0,0 to=-64,0 ease=inout
+ move v2 16.8s..17.6s from=0,0 to=64,0 ease=inout
+ move v1 16.8s..17.6s from=0,0 to=-64,0 ease=inout
```

</details>

### half-red

> Make the decayed atoms turn red instead of grey.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXdjrQ2DL2fp7DYy_pD-YHAbEWlVqrUB2gfwMOYASkDW5L52e_pqyQwu6vtcBVwjk-OHTt-gb_Idj_s0PEruOHumUe4jM7TwTKQn87uV2Bqe-hXXPyCqQPfT47BcufhyC29I9B4BN8ztJf5GnFXdnAbfB-s53w3M1swhbhrI0ALB4dT8yJYVsrA2-Q8z40swV0OzW2aj26383z34AdvGbQSWNSQPfRm4Iaf3CgDNx5OvW8qIaAbrG1euGbuquQd9cnKoBQCMmlSUIuzrD8709j209zweFx4uu4ojVl46ACyLhJNIF0pzOrnPM1-8aw70odu1w5zG_IoYS9Q6gJk8ZV6BSiQuthEaJBVvYkoQCm1iSijjKp-CjBJxgaiSjI2EHWSsYHYBxlKqacAKaKOTYiMQjYhKirZhOgoxZjniCJJ2YKUScoWxCQp_wfpQ9W0oLXAvQFVibusBdhhZJAGayxQoQzlx9Y1AiUq1LiS6Lbr9pQqtLdQmBK1MJAt3XrlR6Xrr5W56-jIS2sJl-ciL12ykURSSBqpQCqRDFKFVCPtkaRAkhJJKiSpkWSBJEsM8YlcRxrjwHk6nXhuRC7KxBn6BWMH5crlucyN28UWX9pTOJQ6Lx3KyqEKWj5aFetlLZZVLauMa5ZOaLG3YFyemxDIcaYbtD9iEoMhzxMpk-MmWGlObr0FpaImpQJA7NrJTjMsGShj4DFq_YhUhnxJkRcOlkv87UUXhShpdS5iymKiQvlEAVLn-6cOJqQUZBVw1QbxHmIcMZynbDGlKd4PQKqTnaN3iHeU_fPlkU8vOJCHmcbjdH6FcYJpZGhphOB064e2h9PEDka--zyLVL-EW4fsj4v_NBX4DGRv9O7gNMEwxong6Byq7cyv8fcxTBYeKRxkv3ee53joYxshvs5Ac6qhFa5jhSQHf5sQuukyr5vVx1Y_M2NALHtLaf3d8xgOWq3x6rM_v425OL568jCkQkVw06cB15G1DjpyHoN1BGenm13m4MhXnuHfy-AZ5jBB2cFPnqOS7h4jfpve4DrZRuRFssWwvlmr77YUx2frfw"><img src="https://muskec06.github.io/tinyreel/media/edits/half-red-before.jpg" width="200" alt="half-red: before"></a><br>[`half-life.reel`](../evals/edit-bases/half-life.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXbjuM2DH3PVxCex3INXWzZmcILtECBfkD7AYxNxwYUe9ZSLrNfX0hysjOYxk-yqcOjQ4oUX-Bvsv03O_b8Cm68eeYJzpPzdLAM5OeT-x2Y2gGGOy5-wdyDH2bHYLn30HFL7wg0deAHhva8XCLuwg6uox-C9ZTvFmYLphA3bQRo4eBwbF4Ey0oZeJud56WRJbjzobnOS-d2O883D370lkErgUUN2UNvBm78yY0ycOXxOPimEgL60drmhWvmvkreUZ-sDEohIJMmBbU6y_qjM03tMC8NT93K0_edNGbloQPIukg0gfROYe5-ztPiV8-6J33od-24tCGPEvYCpS5AFp-p7wAFUhebCA2yqjcRBSilNhFllFHVTwEmydhAVEnGBqJOMjYQ-yBDKfUUIEXUsQmRUcgmREUlmxAdpRjzHFEkKVuQMknZgpgk5f8gQ6iaFrQWuDegKnGTtQA7TgzSYI0FKpSh_Ni6RqBEhRrvJLrt-z2lCh0sFKZELQxka7de-FHp-nNl7nrqeG0t4fJc5KVLNpJICkkjFUglkkGqkGqkPZIUSFIiSYUkNZIskGSJIT6R60hjHDhPxyMvjchFmThDv2DsoFy5PJe5cbvY4mt7CodS56VDWTlUQcuvVsV6XYt1Vesq45qlE1ocLBiX5yYE0i10hfZbTGIw5HkiZXLcBCstyW2woFTUpFQAiF0723mBNQNlDDxGrR-RypAvKfLCwXqJ31_6vuiK7u5cxJTFRIXyiQKkzvdPHUxIKcgq4KoN4j3EOGI4T9liSlO8D8BaJztH7xDvKPv30yOfXnAgDwtN3Xx6hWmGeWJoaYLgdB3GdoDjzA4mvvk8i1S_hVuH7M-z_zAV-ARkr_Tu4DjDOMWJ4OgUqu3Er_H3MUxWHikcZH_0npd46GMbIb7OQEuqoTtcxwpJDv46I_TzeblvVr-2hoUZA2LdW0vrn4GncNDdGq8---vLmIvjayAPYypUBDd_GHA9WeugJ-cxWCdwdr7adQ5OfOEFfpxHz7CECcoOfvISlfS3GPHb_AaX2TYiL5IthvXFWn21pTg-Wv8D"><img src="https://muskec06.github.io/tinyreel/media/edits/half-red-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXbjuM2DH3PVxCex3IN3SI7U3iBFijQD2g_gHHo2IBiz1rKZfbrC0lOdgbT-Ek2dXh0SJHiC_xNrvvmho5fwQ-3wDzCefSB9o6BwnTyvwNT20N_x6UvmDoI_eQZHHcBDtzSOwKNBwg9Q3ueLwl3YQ_XIfTReio3M7MDa8RNWwFaeNgfmxfBslIW3iYfeG7kFvx531yn-eA3m8C3AGEIjkErgaaG4qG3AD_85EZZuPJw7ENTCQHd4FzzwjVzV2XvpE9WFqUQUEibg1qcZf3Rmca2n-aGx8PC03UHae3CQ3uQtck0kfROYe9-PtAcFs-6I73vNu0wtzGPEnYCpTYgzWfqO0CB1GYVoUFW9SrCgFJqFbFNMqr6KcBmGSuIKstYQdRZxgpiF2UopZ4CpEg6ViEyCVmFqKRkFaKTFGufI0yWsgbZZilrEJul_B-kj1XTgtYCdxZUJW6yFuCGkUFarNGgQhnLj51vBEpUqPFOotuu21Gu0N6BsVvUwkKxdOuFH5WuP1fmpqMDL60lfFmKcuuzjSSSQtJIBmmLZJEqpBpphyQFkpRIUiFJjSQNktxijE-UOtFYDz7Q8chzI0qxzZyxXzB1UKl8WcrS-k1q8aU9hUepy61HWXlUUcuvVsV6Wc2yqmWVaS3yCS32DqwvSxsDOcx0hfZbSmI0lGUmZfLcRCvN2a13oFTSpFQEiE07uWmGJQPbFHiKWj8ilTFfUpTGw3KJ31-4M8aYu7NJKUuJiuWTBEhd7p462JhSkFXEVSvEO0hxpHCesqWU5ngfgKVONp7eId1R8e-nRz6_4EABZhoP0-kVxgmmkaGlEaLTtR_aHo4Texj5FsoiUf0Wbx2KP8_hw1TgE5C70ruH4wTDmCaCp1OsthO_pt_HMFl4pPBQ_NEFntOhj22E9DoDzbmG7nCdKiQ7hOuE0E3n-b5Z_drqZ2aMiGVvKa1_eh7jQXdruvriry9jLo2vngIMuVAR_PRhwHXknIeOfMBoHcG76eqWOTjyhWf4cR4CwxwnKHv4yXNS0t1SxG_TG1wm14jSZFsK64u1-mrLcXy0_gc"><img src="https://muskec06.github.io/tinyreel/media/edits/half-red-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXbjuM2DH3PVxCex3IN3SI7U3iBFijQD2g_gHHo2IBiz1rKZfbrC0lOdgbT-Ek2dXh0SJHiC_xNrvvmho5fwQ-3wDzCefSB9o6BwnTyvwNT20N_x6UvmDoI_eQZHHcBDtzSOwKNBwg9Q3ueLwl3YQ_XIfTReio3M7MDa8RNWwFaeNgfmxfBslIW3iYfeG7kFvx531yn-eA3m8C3AGEIjkErgaaG4qG3AD_85EZZuPJw7ENTCQHd4FzzwjVzV2XvpE9WFqUQUEibg1qcZf3Rmca2n-aGx8PC03UHae3CQ3uQtck0kfROYe9-PtAcFs-6I73vNu0wtzGPEnYCpTYgzWfqO0CB1GYVoUFW9SrCgFJqFbFNMqr6KcBmGSuIKstYQdRZxgpiF2UopZ4CpEg6ViEyCVmFqKRkFaKTFGufI0yWsgbZZilrEJul_B-kj1XTgtYCdxZUJW6yFuCGkUFarNGgQhnLj51vBEpUqPFOotuu21Gu0N6BsVvUwkKxdOuFH5WuP1fmpqMDL60lfFmKcuuzjSSSQtJIBmmLZJEqpBpphyQFkpRIUiFJjSQNktxijE-UOtFYDz7Q8chzI0qxzZyxXzB1UKl8WcrS-k1q8aU9hUepy61HWXlUUcuvVsV6Wc2yqmWVaS3yCS32DqwvSxsDOcx0hfZbSmI0lGUmZfLcRCvN2a13oFTSpFQEiE07uWmGJQPbFHiKWj8ilTFfUpTGw3KJ31-4M8aYu7NJKUuJiuWTBEhd7p462JhSkFXEVSvEO0hxpHCesqWU5ngfgKVONp7eId1R8e-nRz6_4EABZhoP0-kVxgmmkaGlEaLTtR_aHo4Texj5FsoiUf0Wbx2KP8_hw1TgE5C70ruH4wTDmCaCp1OsthO_pt_HMFl4pPBQ_NEFntOhj22E9DoDzbmG7nCdKiQ7hOuE0E3n-b5Z_drqZ2aMiGVvKa1_eh7jQXdruvriry9jLo2vngIMuVAR_PRhwHXknIeOfMBoHcG76eqWOTjyhWf4cR4CwxwnKHv4yXNS0t1SxG_TG1wm14jSZFsK64u1-mrLcXy0_gc"><img src="https://muskec06.github.io/tinyreel/media/edits/half-red-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXbjuM2DH3PVxCex3INXWzZmcILtECBfkD7AYxNxwYUe9ZSLrNfX0hysjOYxk-yqcOjQ4oUX-Bvsv03O_b8Cm68eeYJzpPzdLAM5OeT-x2Y2gGGOy5-wdyDH2bHYLn30HFL7wg0deAHhva8XCLuwg6uox-C9ZTvFmYLphA3bQRo4eBwbF4Ey0oZeJud56WRJbjzobnOS-d2O883D370lkErgUUN2UNvBm78yY0ycOXxOPimEgL60drmhWvmvkreUZ-sDEohIJMmBbU6y_qjM03tMC8NT93K0_edNGbloQPIukg0gfROYe5-ztPiV8-6J33od-24tCGPEvYCpS5AFp-p7wAFUhebCA2yqjcRBSilNhFllFHVTwEmydhAVEnGBqJOMjYQ-yBDKfUUIEXUsQmRUcgmREUlmxAdpRjzHFEkKVuQMknZgpgk5f8gQ6iaFrQWuDegKnGTtQA7TgzSYI0FKpSh_Ni6RqBEhRrvJLrt-z2lCh0sFKZELQxka7de-FHp-nNl7nrqeG0t4fJc5KVLNpJICkkjFUglkkGqkGqkPZIUSFIiSYUkNZIskGSJIT6R60hjHDhPxyMvjchFmThDv2DsoFy5PJe5cbvY4mt7CodS56VDWTlUQcuvVsV6XYt1Vesq45qlE1ocLBiX5yYE0i10hfZbTGIw5HkiZXLcBCstyW2woFTUpFQAiF0723mBNQNlDDxGrR-RypAvKfLCwXqJ31_6vuiK7u5cxJTFRIXyiQKkzvdPHUxIKcgq4KoN4j3EOGI4T9liSlO8D8BaJztH7xDvKPv30yOfXnAgDwtN3Xx6hWmGeWJoaYLgdB3GdoDjzA4mvvk8i1S_hVuH7M-z_zAV-ARkr_Tu4DjDOMWJ4OgUqu3Er_H3MUxWHikcZH_0npd46GMbIb7OQEuqoTtcxwpJDv46I_TzeblvVr-2hoUZA2LdW0vrn4GncNDdGq8---vLmIvjayAPYypUBDd_GHA9WeugJ-cxWCdwdr7adQ5OfOEFfpxHz7CECcoOfvISlfS3GPHb_AaX2TYiL5IthvXFWn21pTg-Wv8D"><img src="https://muskec06.github.io/tinyreel/media/edits/half-red-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#34405a
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
+ color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#ff4d4d
+ color a4,a7,a11,a14 13.5s..13.9s #ffd166>#ff4d4d
+ color a6,a12 17s..17.4s #ffd166>#ff4d4d
+ color a9 20.5s..20.9s #ffd166>#ff4d4d

GPT-6.2 Sol
- color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#34405a
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
+ color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#ef4444
+ color a4,a7,a11,a14 13.5s..13.9s #ffd166>#ef4444
+ color a6,a12 17s..17.4s #ffd166>#ef4444
+ color a9 20.5s..20.9s #ffd166>#ef4444

Gemini 3.8 Flash
- color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#34405a
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
+ color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#ef4444
+ color a4,a7,a11,a14 13.5s..13.9s #ffd166>#ef4444
+ color a6,a12 17s..17.4s #ffd166>#ef4444
+ color a9 20.5s..20.9s #ffd166>#ef4444

Qwen 3.8 Flash
- color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#34405a
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
+ color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#ff4d4d
+ color a4,a7,a11,a14 13.5s..13.9s #ffd166>#ff4d4d
+ color a6,a12 17s..17.4s #ffd166>#ff4d4d
+ color a9 20.5s..20.9s #ffd166>#ff4d4d
```

</details>

### half-four-seconds

> Make each half-life 4 seconds instead of 3.5, keeping the first decay at 10 s.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXdjrQ2DL2fp7DYy_pD-YHAbEWlVqrUB2gfwMOYASkDW5L52e_pqyQwu6vtcBVwjk-OHTt-gb_Idj_s0PEruOHumUe4jM7TwTKQn87uV2Bqe-hXXPyCqQPfT47BcufhyC29I9B4BN8ztJf5GnFXdnAbfB-s53w3M1swhbhrI0ALB4dT8yJYVsrA2-Q8z40swV0OzW2aj26383z34AdvGbQSWNSQPfRm4Iaf3CgDNx5OvW8qIaAbrG1euGbuquQd9cnKoBQCMmlSUIuzrD8709j209zweFx4uu4ojVl46ACyLhJNIF0pzOrnPM1-8aw70odu1w5zG_IoYS9Q6gJk8ZV6BSiQuthEaJBVvYkoQCm1iSijjKp-CjBJxgaiSjI2EHWSsYHYBxlKqacAKaKOTYiMQjYhKirZhOgoxZjniCJJ2YKUScoWxCQp_wfpQ9W0oLXAvQFVibusBdhhZJAGayxQoQzlx9Y1AiUq1LiS6Lbr9pQqtLdQmBK1MJAt3XrlR6Xrr5W56-jIS2sJl-ciL12ykURSSBqpQCqRDFKFVCPtkaRAkhJJKiSpkWSBJEsM8YlcRxrjwHk6nXhuRC7KxBn6BWMH5crlucyN28UWX9pTOJQ6Lx3KyqEKWj5aFetlLZZVLauMa5ZOaLG3YFyemxDIcaYbtD9iEoMhzxMpk-MmWGlObr0FpaImpQJA7NrJTjMsGShj4DFq_YhUhnxJkRcOlkv87UUXhShpdS5iymKiQvlEAVLn-6cOJqQUZBVw1QbxHmIcMZynbDGlKd4PQKqTnaN3iHeU_fPlkU8vOJCHmcbjdH6FcYJpZGhphOB064e2h9PEDka--zyLVL-EW4fsj4v_NBX4DGRv9O7gNMEwxong6Byq7cyv8fcxTBYeKRxkv3ee53joYxshvs5Ac6qhFa5jhSQHf5sQuukyr5vVx1Y_M2NALHtLaf3d8xgOWq3x6rM_v425OL568jCkQkVw06cB15G1DjpyHoN1BGenm13m4MhXnuHfy-AZ5jBB2cFPnqOS7h4jfpve4DrZRuRFssWwvlmr77YUx2frfw"><img src="https://muskec06.github.io/tinyreel/media/edits/half-four-seconds-before.jpg" width="200" alt="half-four-seconds: before"></a><br>[`half-life.reel`](../evals/edit-bases/half-life.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXbjts4DH3PVxCZx2UN3Sw7U3iBLVBgP6D9AMahYwOKPSspl-nXLyQ7mRm04ycl5OHxIUWKT_Avue6LGzp-hjDcIvMI5zFE2jsGitMpfAWmtof-jsu_YOog9lNgcNxFOHBLrwg0HiD2DO3ZXzLuwgGuQ-yT9VRsPLMDa8RNWwFaBNgfmyfBslIWXqYQ2TeyhHDeN9fJH8JmE_kWIQ7RMWgl0NSwfejdQhh-caMsXHk49rGphIBucK554pq5q-borE9WFqUQsJV2TmoJlvX7YBrbfvINj4eFp-sO0tqFh_YgazPTJNI7hb3HhUg-LpF1R3rfbdrBt6mOEnYCpTYgzUfqO0CB1GYVoUFW9SrCgFJqFVFmGVX9KcDOMlYQ1SxjBVHPMlYQuyRDKfUpQIqsYxUis5BViMpKViE6S7H2c4SZpaxBylnKGsTOUv4E6VPXtKC1wJ0FVYmbrAW4YWSQFms0qFCm9mMXGoESFWq8k-i263Y0d2jvwNgStbCwXab1wo9O1x87c9PRgZfREqEoRFGG2UYSSSFpJINUIlmkCqlG2iFJgSQlklRIUiNJgyRLTPmJQmcaGyBEOh7ZN6IQ5cyZ5gXzBBUqFIUsbNjkEV_GUwSUJqCsAyoV3sYU6-U0y6mWU-ZzO7O32DuwoShsSuLg6Qrtl1zAZCiKRMkUuEk28nNQ70DpokpuE0Bs2slNHpbMy5xwzlY_MpSpTlIUJsByeX8_aWNESfdgk0uVC5SGMMHNCtymQoKsE65ewe1AqZzG55hcxpTnm3vujE2gV8i3sv354Vmf32ygCJ7Gw3R6hnGCaWRoaYQUdO2HtofjxAFGvsVim6n-SvcM22_n-G4P8AnIXek1wHGCYcw7INAp9deJn_Pfx_pYeKQIsP2ni-zzRx9uhPweA_m5a-5w84DH64TQTWd_d9Vvrt4zY0IsvtxMP3oe00futkT1_beVlldVTxGGuSkRwvRumXXkXICOQsRkHSG46eqWnTfyhT38dx4ig0_bkgP8Yp9VdLec68v0ApfJNaIws838wVb_bksZvLf9Dw"><img src="https://muskec06.github.io/tinyreel/media/edits/half-four-seconds-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +14 −14 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVTbjts4DH3PVxCex7KGbpadAi7QAgvsB-x-AOPQsQHFnkrKZfr1C8lOpsV2_KSEPDw6pA7tmR1YI-7aCtAiwOHUvgiWtbLwOofIvpUVhMuhvc3-GHa7yPcIcYyOQSuBpoHib3L9Zzf2XEAYf3KrLNx4PA2xrYWAfnSufeGGua-Xasd9BFlblEJAIS1QnM9hLZbNr8U0dcPsW56OK0_fH6W1Kw8dQDZmoUmkDwr7qAuRfFwrm570od91o-8cA0nYC5TagDS_Uz8ACqQ2mwgNsm42EQaUUpuIKsuomw8BdpGxgagXGRuIZpGxgdgnGUqpDwFSZB2bEJmFbEJUVrIJ0VmKtR8jzCJlC1ItUrYgdpHyJ8iQXNOB1gL3FlQt7rIR4MaJQVps0KBCmezHLrQCJSrU-CDRXd_vaXHo4MDYCrWwUAzLllz56XT9uzN3PR15XS0RylKUVVhiJJEUkkYySBWSRaqRGqQ9khRIUiJJhSQ1kjRIssLUnyh1prEBQqTTiX0rSlEtnGlfMG9QqUJZytKGXV7xdT1FQGkCyiagUuF9TbFZT7Oeaj1lPouFvcPBgQ1laVMTR0836D7nAaZAWSZKpsBtipFfigYHSmU1SpVVALHrZjd7WHuvcsu5X_3sUaZJSVGaAOvzfX3RxoiKHsUmDyuPKK1hgpsNuE2jBNkkXLOB24NalX6IyYNMnb6nF2_sAr1Bfpfi3ylEOiRDpiHCkTt6A4rgaTrO5y8wzTBPDB1NkIpuw9gNcJo5wMT3WBaZ6lN6aSi-XyIkl8HcQxz4DORu9BbgNMM4pQgEOieHnflL_js8PtwrjxQBim99ZJ8vfaYR8hcZyC--ecDNEx5vM0I_X_wj1bynBs-MCbHmsp3-GXhKlzxj6cGLv6gb3q9Nv64c4DZQhHExJkKYs_bu4q8MPTkXoKcQMUUnCG6-uTcEmo4w8ZU9_LiMkcEzdQMH-Mk-6-jvudvX-RWus2tFaZaY-UOs-X8s9fBr7D8"><img src="https://muskec06.github.io/tinyreel/media/edits/half-four-seconds-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +12 −13 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fZPRjtsgEEXf_RWj7Os0mgEM-MHv_Y2JA2tLNFkZ2o369ZWNU3Wlhld07tVBurOGkMAaemhLoCnD5X18o8BOWfi45xLWkXvIPy_j53295q4r4VGgLCUF0IrQeDh9lxS_pSWGE-TldxiVhc-wvM9ldEQQl5TGt-BDiK6mU4gF2FlkIjixBSn3H_kIs_83LLdpvq9juF2PnhivbO3RIxdgb2rNVvqssM9cLrKWI-mj6EvspmWdUgBhGAhZG2DztfoJKGBtmoQGdr5JGFBKNYl-13D-JWCrRoNwVaNB-KrRIIZNQyn1EmDaPZoI7yJNRO0mTUTvKta-JkxVaSF9VWkhtqr8D5m31UygNeFgQTl6sCdIyy0AW_RoUCFv8wspj4SMCjU-S_QU4yB1oXMCY3vUZOE01yv5Ff4uXX9dZhflGo7Tonw-07nP9U0YRaFoFIPSo1gUh-JRBhQmFGYUViisUdigcI_b_-jc_QE"><img src="https://muskec06.github.io/tinyreel/media/edits/half-four-seconds-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>not landed · +1 −23 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fZXbjts4DIbv8xSE53JZQycrzhReYAsU2AdoH4Bx6NiAYs9KymH69AvJTmYG7fhKCfWR_imR4hP8S6774oaOnyEMt8g8wnkMkfaOgeJ0Cl-Bqe2hv3P5F0wdxH4KDI67CAdu6RWBxgPEnqE9-0vmLhzgOsQ-WU_lxjM7sEbctBWgRYD9sXkSLLfKwssUIvtGVhDO--Y6-UPYbCLfIsQhOgatBJoaiofeAsLwixtl4crDsY_NVgjoBueaJ66Zu-3snfXJrUUpBBTSzkktzrJ-70xj20--4fGwxOm6g7R2iUN7kLWZw6Sg9xD27hci-bh41h3pfbdpB9-mc5SwEyi1AWk-hr4DCqQ2q4QGua1XCQNKqVWiyjK29aeAnWWsENtZxgpRzzJWiF2SoZT6FJAi61hFZBayiqisZBXRWYq1nxNmlrKGVLOUNcTOUv6E9KlqWtBa4M6C2oqbrAW4YWSQFms0qFCm8mMXGoESFWq8B9Ft1-1ortDegbEVamGhWLr1wo9K1x8rc9PRgZfWEqEsRVmF2UYSSSFpJINUIVmkLVKNtEOSAklKJKmQpEaSBklWmPITpc5hbIAQ6Xhk34hSVHPM1C-YO6hUoSxlacMmt_jSniKgNAFlHVCp8NamWC-rWVa1rDKvxRy9xd6BDWVpUxIHT1dov-QDTIayTCGZAjfJRn526h0oldUoVVYBxKad3ORhyb3KKed89SNHmU5KitIEWK7v7ydtjKjo7mzyYeUjSm2YcLOC23SUIOvE1SvcDtSi9FMmH2TK9G17ro1NoFfI91L8_PCwz682UARP42E6PcM4wTQytDRCcrr2Q9vDceIAI99iWeRQf6WbhuLbOb6bBHwCcld6DXCcYBjzFAh0ShV24uf89zFAljhSBCj-6SL7_NHHNkJ-kYH8XDd33DzweJ0Quuns71v121bvmTERy14upx89j-kjD1u68OL7b2Mtj6ueIgxzYSKE6d1A68i5AB2FiMk6QnDT1S1zb-QLe_jvPEQGnyYmB_jFPuvobjnbl-kFLpNrRGlmm_mDrf7dlnJ4b_sf"><img src="https://muskec06.github.io/tinyreel/media/edits/half-four-seconds-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +12 −12 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- words left 10s,13.5s,17s,20.5s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
- draw c-line 6.5s..20.5s ease=linear
- fade hl 22.2s..22.5s 0
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
- color left 20.5s #ffd166>#3cff9a
- say 13.5s "After two, four."
- say 17s "After three, two."
- say 20.5s "Then one."
- say 22.5s "Each half-life halves what is left, so the curve falls fast, then slowly, and never quite reaches zero."
- sfx 13.5s pop vol=0.4
- sfx 17s pop vol=0.4
- sfx 20.5s pop vol=0.4
+ words left 10s,14s,18s,22s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
+ draw c-line 6.5s..22s ease=linear
+ fade hl 23.7s..24s 0
+ color a4,a7,a11,a14 14s..14.4s #ffd166>#34405a
+ color a6,a12 18s..18.4s #ffd166>#34405a
+ color a9 22s..22.4s #ffd166>#34405a
+ color left 22s #ffd166>#3cff9a
+ say 14s "After two, four."
+ say 18s "After three, two."
+ say 22s "Then one."
+ say 24s "Each half-life halves what is left, so the curve falls fast, then slowly, and never quite reaches zero."
+ sfx 14s pop vol=0.4
+ sfx 18s pop vol=0.4
+ sfx 22s pop vol=0.4

GPT-6.2 Sol
- # Half-life: sixteen unstable atoms; each half-life half of those left decay, and the curve halves with them.
- words left 10s,13.5s,17s,20.5s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
- draw c-line 6.5s..20.5s ease=linear
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
- color left 20.5s #ffd166>#3cff9a
- say 13.5s "After two, four."
- say 17s "After three, two."
- say 20.5s "Then one."
- sfx 13.5s pop vol=0.4
- sfx 17s pop vol=0.4
- sfx 20.5s pop vol=0.4
+ words left 10s,14s,18s,22s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
+ draw c-line 6.5s..22s ease=linear
+ color a4,a7,a11,a14 14s..14.4s #ffd166>#34405a
+ color a6,a12 18s..18.4s #ffd166>#34405a
+ color a9 22s..22.4s #ffd166>#34405a
+ color left 22s #ffd166>#3cff9a
+ say 14s "After two, four."
+ say 18s "After three, two."
+ say 22s "Then one."
+ sfx 14s pop vol=0.4
+ sfx 18s pop vol=0.4
+ sfx 22s pop vol=0.4

Gemini 3.8 Flash
- # Half-life: sixteen unstable atoms; each half-life half of those left decay, and the curve halves with them.
- fade a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16 0.3s..0.6s stagger=0.05
- fade left,lab 1.2s..1.6s
- words left 10s,13.5s,17s,20.5s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
- fade c,hl 6s..6.5s
- draw c-line 6.5s..20.5s ease=linear
- fade hl 22.2s..22.5s 0
- color a2,a3,a5,a8,a10,a13,a15,a16 10s..10.4s #ffd166>#34405a
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
- color left 20.5s #ffd166>#3cff9a
- say 0.6s "Unstable atoms decay at random: no one can say which goes next."
- say +0.3s "But half of them always go in the same time: the half-life."
- say 10s "After one half-life, eight are left."
- say 13.5s "After two, four."
- say 17s "After three, two."
- say 20.5s "Then one."
- say 22.5s "Each half-life halves what is left, so the curve falls fast, then slowly, and never quite reaches zero."
- sfx 10s pop vol=0.4
- sfx 13.5s pop vol=0.4
- sfx 17s pop vol=0.4
- sfx 20.5s pop vol=0.4
+ fade a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16 0.

Qwen 3.8 Flash
- words left 10s,13.5s,17s,20.5s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
- draw c-line 6.5s..20.5s ease=linear
- color a4,a7,a11,a14 13.5s..13.9s #ffd166>#34405a
- color a6,a12 17s..17.4s #ffd166>#34405a
- color a9 20.5s..20.9s #ffd166>#34405a
- color left 20.5s #ffd166>#3cff9a
- say 13.5s "After two, four."
- say 17s "After three, two."
- say 20.5s "Then one."
- sfx 13.5s pop vol=0.4
- sfx 17s pop vol=0.4
- sfx 20.5s pop vol=0.4
+ words left 10s,14s,18s,22s "16 atoms,8 atoms,4 atoms,2 atoms,1 atom"
+ draw c-line 6.5s..22s ease=linear
+ color a4,a7,a11,a14 14s..14.4s #ffd166>#34405a
+ color a6,a12 18s..18.4s #ffd166>#34405a
+ color a9 22s..22.4s #ffd166>#34405a
+ color left 22s #ffd166>#3cff9a
+ say 14s "After two, four."
+ say 18s "After three, two."
+ say 22s "Then one."
+ sfx 14s pop vol=0.4
+ sfx 18s pop vol=0.4
+ sfx 22s pop vol=0.4
```

</details>

### nn-dog

> Make the network pick dog instead of cat.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBkqM2EL37K7o8lcohWopuAcaTYqv2kGsuyQ_IIGzFskQhEe_k61MC2TMMztrOjVK_9_TUdLfgBX6XQy80GOnPtj--ggD-JftClwXQ1h4dCA8COlX7oZc_O2ilCE8OhGnC8tFBLTwDLd5kD7u36SFZ9VJqKLL0Oy9SoI2D3b56SSVuqIDOOi_7ilJww646275xq5WX3z145bUETinLSlh_AzOzuAan_pEVFXCWan_w1SZNoVVaVy-ylLLdrLQyEjQiYJYyzNJRCjEH53t7lNULCS7yGs6q8YeKLnia44t7eD7D0139bI6_p0_R__ZB_0Rz_F19PsPf9U_ZHH9Pn0_-6dH8c5rj7-rzGf6uf57N8Xf0T4hX33ka_KR38DTDE93BE17P-ZA-0Qx_V5_jNS8P6XOa4e_qZ3jN40P6Gc3wP9CvVV9rCeq9gbGIHR5nx4VYkhBtuyS2S2bbNlgUV8h7szypTe2S-Un7vTCf1ObtkjnXPrwX5XPaB2yXzE_a7wX2pDa1S-YnbX4trie1ebtkftLOroX1pHbWLplzbYvX4qb0GW2L7ZL5SZuujfCkNrVLZtSeLlAExIJhlsNait7FKxMzEKY-2L6Spom0shV810YaTbRtDuvzQbmjfJzKRyqFHXeiPz7Kq4WHnBPDooB1LfyFVn683KOC86L3NzQaux81iApYN3b_fzS6GvIym2xs6aeF-488XrftVkReM_LGrcsf0z5up5WZOn1bwFqZbrgenCI6r4tdGTfRB9WMhcrTAtYH1TTS_BBvBz8VSF7A2g7-v_VXrWhk_OBKXZKkSe6mNYVMEVOcHZAdiB04O2TMIrMEaZKN0NKB82K_l32VJkgTTyMyjcQ0cqYxY5qQaSKmiTNNGdMcmebENOdM84ydENkJiZ0I2YmInTiyEyd2ypCFOwOTwiUJJVn0pZVhISFsPCWNsYtnj8wT8xzypHRJUiT8epgWioTGtY2DNLjfxhCFUDaGtjFUxhAPobD9JsEYwlVtte3jMXk8Xqh-lySIISfxOvsaWxK63nbV1NFXMsXchLxkN8m8yfMyvUWeJxAwSzaBnif5BzoKyng5o49nCvcA0pgKpGsu4oHDIF8GeQzyW8GYxTBKl0HMo-fxJYcPwnLMNG4TeiRPY02E2gjfhjepN7I0-gnjF7dT6aTXl7eNNRoG6DKalnHbMJSm9di0Xy89P7K7mnXNBBj5uVt1g3bjZUHpmAMKqYBO9so2VZoUcFKmSpNstXLiDdKkcMv_mtfpp8mBbcGpU6clDEZ5x-Avq4xswm_VNNBkE7pAumQ9yoViD3Lx9wxqe5IOlAHhwAynnezdK3RWGf8G4TZgcBnubPx_MxbCyFZmHwURHax_E_VhNACiaRwMHSgfVLshWPIq7OEPUvXR1MXNL2nCHaz_8L01e3Bqb4R20AnnwJpf4SzFEayRDkIuLxuGdwvrbz4ogjQNCxCYJheclXGv4aXMd_izF8ooswdr9Bv4wUyGLnYYDMYrPS4J484hsyEzQRX6AAly7fdxLkBnO_jb6ipUe1hEurkaamaxOpWKG-paOhcjxepf"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-dog-before.jpg" width="200" alt="nn-dog: before"></a><br>[`neural-net.reel`](../evals/edit-bases/neural-net.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBkqM2EL37K7o8lcohWopuAcaT8lbtIddckh-QQRjFskQhOd7J16cEMrMM3rW9N0r93tNT092CF_hTnnuhwUh_sf3xFQTwT9knui6AtvboQHgQ0KnKn3v5q4NGivDkQJg6LB8d1PbAQIs32cP-bXxIVr2UGoos_cqLFGjjYH_YvaQSN1RAZ52X_Y5ScOf97mL72q1WXn714JXXEjilLCth_QXMzOIanPpP7qiAi1SH1u82aQqN0nr3Ikspm81KKyNBIwJmKcMsHaQQc3C-t0e5eyHBRV7BRdW-3dEVT3N8cQ_PZ3i6q5_N8ff0KfrfPuifaI6_q89n-Lv-KZvj7-nz0T89mn9Oc_xdfT7D3_XPszn-jv4JcfKdp8FPegdPMzzRHTzhdM6H9Ilm-Lv6HKe8PKTPaYa_q5_hlMeH9DOa4X-gX6m-0hLUewNjETs8zo4rsSQhmmZJbJbMpqmxKCbIe7M8qU3NkvlB-70wn9TmzZI5127fi_I57RabJfOD9nuBPalNzZL5QZtPxfWkNm-WzA_a2VRYT2pnzZI517Y4FTelz2hbbJbMD9o0NcKT2tQsmVF7vEAREAuGWQ5rKXoXr0zMQJiqtf1OmjrSykbwfRNpNNK2OawvrXJH-TiVD1QKO-5Ff3yUVwkPOSeGRQHrSvgrrfz2co8Kzove39Co7WHQICpgXdvDz2h0FeRlNtoof1mY_y6tHmjDzlv6MY9XTbMVI08rM3b6toC1Mt15OjhFdF4V-_KKblU9FCpPC1i3qq6l-SHenv1YIHkBa3v239dfNaKW8YMrdUmSJrkb1xQyRUxx1iJribWctRmzyCxBmmQDtHTgvDgcZL9LE6SRpxGZRmIaOdOYMU3INBHTxJmmjGmOTHNimnOmecZOiOyExE6E7ETEThzZiRM7ZcjCnYFJ4ZKEkiz60sqwkBA2nJKG2NWzR-aJeQ55UrokKRI-HaaBIqFhbeMgDe63MUQhlA2hbQyVMcRDKGy_STCGcFVZbft4TB6PF6rfJQliyEm8zj7HloSut91u7OiJTDE3IS_ZTTKv87xMb5HnCQTMkk2g50n-DR0FZbyc0YczhXsAaUgF0pSLeOAwyJdBHoP8VjBmMYzSZRDz6Hl4yeGDsBwyjduEHsnTUBOhNsK34U3qjSwNfsL4xe1YOun08tJ4zjBAl9EtxW3DQBnXY7N_vjbvwO4q1tUjYODnbtWdtRsGOqVDDiikAjrZK1vv0qSAkzK7NMlWKyfeIE0Kt_yveR1_mhzYBpw6dVrC2SjvGPxjlZF1-K0aB5qsQxdIl6wHuVDsQS7-nkFlT9KBMiAcmPNpL3v3Cp1Vxr9BuA0YXIc7G_7fjIUwspU5REFEB-s_RNUOBkDUtYNzB8oH1e4cLHkV9vCtVH00dXXzW5pwB-u_fG_NAZw6GKEddMI5sOZ3uEhxBGukg5DL64bh3cL6iw-KIE3NAgTGyQUXZdxreCnzHf7uhTLKHMAa_Qb-bEZDVzsMzsYrPSwJ4y4hsyEzQRX6AAlyzddhLkBnO_jX6l2o9rCIdHM11MxidSwVd64q6VyMFKv_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-dog-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZfBkqM2EIbvfooub-UUFUW3AONNsVV7yBMkL6ABYZSRJQqJeCdPnxLIzDJ41_Ze1f__qdW0WvYgpYYiS7_xIgU6OHg5VZ9SiQcqoLfOy6GiFNz4Ul3s0LjdzstvHrzyWgKnlGUl7L-CkeMgNBjpL3Z43YNT_8mKCrhIdep8dUhTaJXW1SdZStkedloZCRoRMEsZZumEQszB-cG-yuoTCS7yGi6q8V1FVz2t9cU9PV_p6S4_W-vv8Snmf3wwf6K1_i6fr_R386dsrb_H53P-9Gj9Oa31d_l8pb-bP8_W-jv8M-KSd56GfNI7elrpie7oCZdzPsQnWunv8jkudXmIz2mlv8vPcKnjQ_yMVvqf8Gs11FqCer_AWMQbHmfH1ViSEG27NbZbZ9s2WBSL5P2yPMmmduv8wH5vzCfZvN061-zuvSmfY3fYbp0f2O8N9iSb2q3zA5svzfUkm7db5wd2tjTWk-ys3TrXbItLc1P6DNtiu3V-YNNyEZ5kU7t1Rvb8gCIgFgyzHPZSDC4-mZiBMHVnh0qaJtrKVvCXNtpoth1z2F865V7l41Y-WSns-CKG10d9tfCQc2JYFLCvhb_ayu8f90hwXgz-BqOxp4lBVMC-sadfYfQ15GU2p1H-tkn-h7Zmsk07H-nnPl637VHMPq3MfNOPBeyV6cfl4BTVeV28lFd1p5qpUXlawL5TTSPNT_V29HOD5AXs7eh_zN-1opHxB1fqkiRNcjevKWSKmOKsQ9YR6zjrMmaRWYI0ySZp6cB5cTrJoUoTpNmnEZlGYho505gxTcg0EdPEmaaMaY5Mc2Kac6Z5xs6I7IzEzoTsTMTOHNmZEztnyMKbgUnhkoSSLOallWGhIGw6JU2xa84emSfmOeRJ6ZKkSPhymBaKhKa1g4M0ZH-MIQqhbAodY6iMIR5CYftDgjGEu9pqO8Rj8ni80P0uSRBDTeJz9iVeSegH21fzjV7MFGsT6pLdNPMmz8v0lnldQMAsOQR7nuTf2VFQxsuVfTpTeAeQplIgLbWIBw6DfBvkMchvBWMVwyjdBjGPOU8fOPzAK6dK4zGhR-o09UPoj_Bb8qb1RpWmfML4xePcOuny8dJ4zjBAt9EjxW3DQJnX42X_cr28k7uvWd_Mgsmfu10_ajcNdEqnGlAoBfRyULap0qSAszJVmmS7nRNvkCaF2_6v-QxavMnBgW3BqXOvJYxGecfgH6uMbODlLQ402YRbIF2yn3Ch2QOuV7UfBwm1PUsHyoBwYMbzixzcZ-itMv4NwmvA4DrcGQjTgLEQRrYypwhEdLD_U9TdlACIpnEw9qB8oPZjSMmrsIfvpBpiUtdsfk8T7mD_lx-sOYFTJyO0g144B9b8ARcpXsEa6SDU8rph-Law_-oDEaRpWJDAPLngooz7HD7Keoe_B6GMMiewRr-BH82c0DUdBqPxSk9LwrhLqGyoTKDCECQB136b5gL0tod_ra5Ct4dFpJuroWc2q3OruLGupXMxUuz-Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-dog-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +9 −10 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZfBkuMmEIbvfoouT6VyCKtSN0iWJ6Wt2kOuuSQvgCVkE2NQCRTv5OlTSLJmNfau7b256P__aFoNmBf4U_WdNGBVOLvu-AoS-CfxiS4DYJw7epABJLS6Cn2nfvXQKBl_eZC2jsNHD7XbMzDyTXWwext_JKtOKQO5SL_yPAXaeNjty5dU4YZyaJ0PqispBd_vyrPrar9aBfU1QNDBKOCUMlHA-gvYRYpr8Po_VVIOZ6X3h1Bu0hQabUz5ogqlms3KaKvAIAKKlKFIBxRiBj507qjKF5JcZhWcdR0OJV30tNTn9_R8oae7fLHU3-PTlP_2wfyJlvq7fL7Q382fxFJ_j8_H_OnR-nNa6u_y-UJ_N38ulvo7_BPinHeWxnzSO3pa6Inu6AnndT7EJ1ro7_I5znV5iM9pob_LFzjX8SG-oIX-B_xKd5VRoN83MObTDp_OjouxICmb5trYXDubpsY8nyXvm-VJNjXXzg_s98Z8ks2ba-eSfXhvyufYB2yunR_Y7w32JJuaa-cHNp-b60k2b66dH9hibqwn2aK5di7ZDufmpvQZtsPm2vmBTfNGeJJNzbVzYo8XKAJizlBksFay89OViQKkrQ6uK5WtJ1vRSL5rJhuNtm0G6_NB-6N63MoHK8UZd7I7PuqrZICME8M8h3Ulw8VWfHu5TwQfZBduMGq3HxhEOaxrt_8ZRltBVogxjeKXq-S_a6sH2zDzln7s41XTbOXoM9qOO32bw1rbtp8XTpM6q_JdcVEfdD00Kk9zWB90XSv7Q73rw9ggWQ5r14fv81eNrNX0hyv1SZImmR_HNDJNTHN2QHYgduDsIJhD5gjSRAzSwoMPcr9XXZkmSKPPIDKDxAxyZlAwQ8gMETPEmSHBDEdmODHDOTNcsBMiOyGxEyE7EbETR3bixE4CWbwzMMl9klAipryMtiwWhA2rpCF2yTkgC8QChywpfJLkCZ8X00Ce0DC28ZDG7LdTiGJIDKHtFMIpxGMoTr9JcHZVzrgOxiWKaSkCEH2SIMaaTNfZ52lLQtu5thx39GzGsT5DLfhNM6-zrEhvmZcFBRTJJtqzJPvGjpIELxb2YU3xHkAaSoE01wKzKUq3osUU5LeCfAqKW8FLtYYPGz9mMVQatwk9Uqe5LwR-x3qjSkM68fjF7dg66fzx0mkl8QC9jm5pmjYeKOP4tNk_Xzbv4G4r1tajYPBnftX2xg8HOqVDCShWAlrVaVeXaZLDSdsyTcRq5eUbpEnur981r-OjyYNrwOtTaxT0VgfP4B-nrarjs2o80FQdd4HyyXrAxWaPuOl5BpU7KQ_agvRg-9NOdf4VGuPa9g3ibcDAOric72x4whnX1xDPbW33ExXRw_oPWR2GLEDWtYe-BR0iuu1jXkHHicJB6W7K7JLSb2nCPaz_Cp2ze_B6b6Xx0Ervwdnf4azkEZxVHmJBLxPGDwzrLyESQdmaRQmMxxectfWv8cssZ_i7k9pquwdnzRuE3o4JXdJh0NugzTAkrT_H8sbyRCp0URJxzdfhcIDWtfCvM2Vs6jiIdHM0Ns7V6Ngvvq8q5f0UyVf_Aw"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-dog-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +20 −20 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBjuM2DL3nK4gMih6qNUzKdpIpvMAeeu2l_QGNLcdqFMmw5GanX1_IVjz1eHaS9GaI7z2RFElZT_C7HHqhwUh_sf3pGQTwL9kXui6AtvbkQHgQ0KnKD7382UEjRfhyIEwdlk8OantkoMWr7OHldfpINr2UGoos_c6LFGjn4OVYPqUSd1RAZ52XfUkpuOGlvNi-dpuNl989eOW1BE4py_aw_QZm4eIWnPpHllTARapj68tdmkKjtC6f5F7KZrfRykjQiIBZyjBLRynEHJzv7UmWTyS4yCu4qNq3JV3xtMQXt_B8gaeb-tkSf0ufov-HO_0nWuJv6vMF_qb_lC3xt_T55D_dm39OS_xNfb7A3_SfZ0v8Df0z4ux3ngZ_0ht4WuCJbuAJ5zjv0ida4G_qc5zzcpc-pwX-pn6Gcx7v0s9ogf9Ev1J9pSWotwbGInZ4nB1X4p6EaJo1sVkzm6bGopghb83yoDY1a-Y77bfCfFCbN2vmUrt9K8rHtFts1sx32m8F9qA2NWvmO20-F9eD2rxZM99pZ3NhPaidNWvmUtviXNyUPqJtsVkz32nT3AgPalOzZkbt6QJFQCwYZjlspehdvDIxA2Gq1valNHWk7RvBX5pIo4l2yGF7aZU7yfupfKRS2PFF9Kd7eZXwkHNiWBSwrYS_0vb_vdyjgvOi9x9o1PY4ahAVsK3t8f9odBXk-2xyY__Tyvkf0uqRNu58oM95vGqag5h4Wpmp0w8FbJXphjlwiui8Kl72V3Sr6rFQeVrAtlV1Lc2neDv4qUDyArZ28D_W3zSilvGHK3VJkia5m9YUMkVMcdYia4m1nLUZs8gsQZpkI3TvwHlxPMq-TBOkiacRmUZiGjnTmDFNyDQR08SZpoxpjkxzYppzpnnGzojsjMTOhOxMxM4c2ZkTO2fIwp2BSeGShJIs-qWVYSEhbIySRtvVZ4_ME_Mc8mTvkqRI-BxMA0VC49rOQRq8P0QTBVM2mg7RtI8mHkxh-12CM6uy2vYxTB7DC9XvkgQx5CReZ19jS0LX266cOnomU8xNyEv2IZnXeb5PPyIvEwiYJbtAz5P8c_oYU7gHkMZUIM25iAGHQb428mjkHxljFsMoXRsxjz6PBxx-8PZjpvGQ0D15Gmsj1EX4l_yQ-qMww_jFw1Q66Xx4aYwzDNC19UBx2zBQpvXY7F-vzTuyu4p19QQY-bnbdIN240CndMwBhVRAJ3tl6zJNCjgrU6ZJttk48QppUrj1u-Z5ejQ5sA04de60hMEo7xj8ZZWRdXhWTQNN1qELpEu2o1wo9iAXn2dQ2bN0oAwIB2Y4v8jePUOjbde9QrgNGFyHOxvfb2FeK3OMaogOtr-Jqh13B1HXDoYOlA-S3RD88Sps4Fup-ujR1ZVf0oQ72P7he2uO4NTRCO2gE86BNb_CRYoTWCMdhEReNwwHC9tvPiiCNDULEJjGFlyUcc_hRJY7_NkLZZQ5gjX6FfxgJoeu7jAYjFd6XBLGXUJaQ1qCKvQBEuSa7-NQgM528LfVZSj1sIj04WoomNXqVCduqCrpXLQUm38B"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-dog-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +13 −13 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- text pc 584,166 "92%" size=14 anchor=start fill=#3cff9a
- text pd 584,226 "8%" size=14 anchor=start fill=#8fa3bf
- fade o1f 19.6s..20.1s 0..0.92
- fade o2f 19.6s..20.1s 0..0.08
- color cat 20.1s #8fa3bf>#3cff9a
- pulse o1 20.2s..22.2s period=0.6 min=0.4
- say 18.4s "At the end, one output wins: cat."
+ # Neural network: a 3-4-2 network looks at a picture's features and picks dog, layer by layer.
+ text pc 584,166 "8%" size=14 anchor=start fill=#8fa3bf
+ text pd 584,226 "92%" size=14 anchor=start fill=#3cff9a
+ fade o1f 19.6s..20.1s 0..0.08
+ fade o2f 19.6s..20.1s 0..0.92
+ color dog 20.1s #8fa3bf>#3cff9a
+ pulse o2 20.2s..22.2s period=0.6 min=0.4
+ say 18.4s "At the end, one output wins: dog."

GPT-6.2 Sol
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- text pc 584,166 "92%" size=14 anchor=start fill=#3cff9a
- text pd 584,226 "8%" size=14 anchor=start fill=#8fa3bf
- color m11,m31 18.4s..19.2s #2a3a5c>#ffd166 prop=stroke
- color m21,m12,m32 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
- fade o1f 19.6s..20.1s 0..0.92
- fade o2f 19.6s..20.1s 0..0.08
- color cat 20.1s #8fa3bf>#3cff9a
- pulse o1 20.2s..22.2s period=0.6 min=0.4
- say 18.4s "At the end, one output wins: cat."
+ text pc 584,166 "8%" size=14 anchor=start fill=#8fa3bf
+ text pd 584,226 "92%" size=14 anchor=start fill=#3cff9a
+ color m12,m32 18.4s..19.2s #2a3a5c>#ffd166 prop=stroke
+ color m22,m11,m31 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
+ fade o1f 19.6s..20.1s 0..0.08
+ fade o2f 19.6s..20.1s 0..0.92
+ color dog 20.1s #8fa3bf>#3cff9a
+ pulse o2 20.2s..22.2s period=0.6 min=0.4
+ say 18.4s "At the end, one output wins: dog."

Gemini 3.8 Flash
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- text pc 584,166 "92%" size=14 anchor=start fill=#3cff9a
- text pd 584,226 "8%" size=14 anchor=start fill=#8fa3bf
- fade i2f 6.4s..6.9s 0..0.8
- fade i3f 6.6s..7.1s 0..0.1
- color l11,l13,l21,l23 11s..11.8s #2a3a5c>#ffd166 prop=stroke
- color l12,l14,l22,l24 11s..11.8s #2a3a5c>#3d5580 prop=stroke
- color l31,l32,l33,l34 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
- fade h1f 12.2s..12.7s 0..0.8
- fade h2f 12.2s..12.7s 0..0.3
- fade h3f 12.2s..12.7s 0..0.9
- fade h4f 12.2s..12.7s 0..0.15
- color m11,m31 18.4s..19.2s #2a3a5c>#ffd166 prop=stroke
- color m21,m12,m32 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
- fade o1f 19.6s..20.1s 0..0.92
- fade o2f 19.6s..20.1s 0..0.08
- color cat 20.1s #8fa3bf>#3cff9a
- pulse o1 20.2s..22.2s period=0.6 min=0.4
- say 5.8s "A picture comes in as numbers: pointy ears, whiskers, and no barking."
- say 18.4s "At the end, one output wins: cat."
+ # Neural network: a 3-4-2 network looks at a picture's features and picks dog, layer by layer.
+ text pc 584,166 "8%" size=14 anchor=start fill=#8fa3bf
+ text pd 584,226 "92%" size=14 anchor=start fill=#3cff9a
+ fade i2f 6.4s..6.9s 0..0.1
+ fade i3f 6.6s..7.1s 0..0.9
+ color l12,l14,l32,l34 11s..11.8s #2a3a5c>#ffd166 prop=stroke
+ color l11,l13,l31,l33 11s..11.8s #2a3a5c>#3d5580 prop=stroke
+ color l21,l22,l23,l24 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
+ fade h1f 12.2s..12.7s 0..0.15
+ fade h2f 12.2s..12.7s 0..0.8
+ fade h3f 12.2s..12.7s 0..0.3
+ fade h4f 12.2s..12.7s 0..0.9
+ color m22,m42 18.4s..19.2s #2a3a5c>#ffd166 prop=stroke
+ color m12,m21,m41 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
+ fade o1f 19.6s..20.1s 0..0.08
+ fade o2f 19.6s..20.1s 0..0.92
+ color dog 20.1s #8fa3bf>#3cff9a
+ pulse o2 20.2s..22.2s period=0.6 min=0.4
+ say 5.8s "A picture comes in as numbers: floppy ears, no whiskers, and loud barking."
+ say 18.4s "At the end, one output wins: dog."

Qwen 3.8 Flash
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- text pc 584,166 "92%" size=14 anchor=start fill=#3cff9a
- text pd 584,226 "8%" size=14 anchor=start fill=#8fa3bf
- fade i3f 6.6s..7.1s 0..0.1
- color l31,l32,l33,l34 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
- color m11,m31 18.4s..19.2s #2a3a5c>#ffd166 prop=stroke
- color m21,m12,m32 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
- fade o1f 19.6s..20.1s 0..0.92
- fade o2f 19.6s..20.1s 0..0.08
- color cat 20.1s #8fa3bf>#3cff9a
- pulse o1 20.2s..22.2s period=0.6 min=0.4
- say 5.8s "A picture comes in as numbers: pointy ears, whiskers, and no barking."
- say 18.4s "At the end, one output wins: cat."
+ # Neural network: a 3-4-2 network looks at a picture's features and picks dog, layer by layer.
+ text pc 584,166 "8%" size=14 anchor=start fill=#8fa3bf
+ text pd 584,226 "92%" size=14 anchor=start fill=#3cff9a
+ fade i3f 6.6s..7.1s 0..0.9
+ color l31,l32,l33,l34 14.7s..15.5s #2a3a5c>#3d5580 prop=stroke
+ color m12,m32 18.4s..19.2s #2a3a5c>#ffd166 prop=stroke
+ color m11,m21,m31 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
+ fade o1f 19.6s..20.1s 0..0.08
+ fade o2f 19.6s..20.1s 0..0.92
+ color dog 20.1s #8fa3bf>#3cff9a
+ pulse o2 20.2s..22.2s period=0.6 min=0.4
+ say 5.8s "A picture comes in as numbers: floppy ears, whiskers, and barking."
+ say 18.4s "At the end, one output wins: dog."
```

</details>

### nn-fifth-hidden

> Add a fifth hidden unit.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBkqM2EL37K7o8lcohWopuAcaTYqv2kGsuyQ_IIGzFskQhEe_k61MC2TMMztrOjVK_9_TUdLfgBX6XQy80GOnPtj--ggD-JftClwXQ1h4dCA8COlX7oZc_O2ilCE8OhGnC8tFBLTwDLd5kD7u36SFZ9VJqKLL0Oy9SoI2D3b56SSVuqIDOOi_7ilJww646275xq5WX3z145bUETinLSlh_AzOzuAan_pEVFXCWan_w1SZNoVVaVy-ylLLdrLQyEjQiYJYyzNJRCjEH53t7lNULCS7yGs6q8YeKLnia44t7eD7D0139bI6_p0_R__ZB_0Rz_F19PsPf9U_ZHH9Pn0_-6dH8c5rj7-rzGf6uf57N8Xf0T4hX33ka_KR38DTDE93BE17P-ZA-0Qx_V5_jNS8P6XOa4e_qZ3jN40P6Gc3wP9CvVV9rCeq9gbGIHR5nx4VYkhBtuyS2S2bbNlgUV8h7szypTe2S-Un7vTCf1ObtkjnXPrwX5XPaB2yXzE_a7wX2pDa1S-YnbX4trie1ebtkftLOroX1pHbWLplzbYvX4qb0GW2L7ZL5SZuujfCkNrVLZtSeLlAExIJhlsNait7FKxMzEKY-2L6Spom0shV810YaTbRtDuvzQbmjfJzKRyqFHXeiPz7Kq4WHnBPDooB1LfyFVn683KOC86L3NzQaux81iApYN3b_fzS6GvIym2xs6aeF-488XrftVkReM_LGrcsf0z5up5WZOn1bwFqZbrgenCI6r4tdGTfRB9WMhcrTAtYH1TTS_BBvBz8VSF7A2g7-v_VXrWhk_OBKXZKkSe6mNYVMEVOcHZAdiB04O2TMIrMEaZKN0NKB82K_l32VJkgTTyMyjcQ0cqYxY5qQaSKmiTNNGdMcmebENOdM84ydENkJiZ0I2YmInTiyEyd2ypCFOwOTwiUJJVn0pZVhISFsPCWNsYtnj8wT8xzypHRJUiT8epgWioTGtY2DNLjfxhCFUDaGtjFUxhAPobD9JsEYwlVtte3jMXk8Xqh-lySIISfxOvsaWxK63nbV1NFXMsXchLxkN8m8yfMyvUWeJxAwSzaBnif5BzoKyng5o49nCvcA0pgKpGsu4oHDIF8GeQzyW8GYxTBKl0HMo-fxJYcPwnLMNG4TeiRPY02E2gjfhjepN7I0-gnjF7dT6aTXl7eNNRoG6DKalnHbMJSm9di0Xy89P7K7mnXNBBj5uVt1g3bjZUHpmAMKqYBO9so2VZoUcFKmSpNstXLiDdKkcMv_mtfpp8mBbcGpU6clDEZ5x-Avq4xswm_VNNBkE7pAumQ9yoViD3Lx9wxqe5IOlAHhwAynnezdK3RWGf8G4TZgcBnubPx_MxbCyFZmHwURHax_E_VhNACiaRwMHSgfVLshWPIq7OEPUvXR1MXNL2nCHaz_8L01e3Bqb4R20AnnwJpf4SzFEayRDkIuLxuGdwvrbz4ogjQNCxCYJheclXGv4aXMd_izF8ooswdr9Bv4wUyGLnYYDMYrPS4J484hsyEzQRX6AAly7fdxLkBnO_jb6ipUe1hEurkaamaxOpWKG-paOhcjxepf"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-fifth-hidden-before.jpg" width="200" alt="nn-fifth-hidden: before"></a><br>[`neural-net.reel`](../evals/edit-bases/neural-net.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBjuM2DL3nK4gMih6qNUzKcpwpssAeeu2l_QGNLcfqKLJhKc1Ov76QrXjG43Sd9GaI7z2RFEnJT_C7OvfSgFX-0vavzyCBfxFf6LoApm1fHUgPEjpd-nOvfnZQKxm-HEhbheVXB6X0DIx8Uz28vI0fyaZXykCepd95ngLtHLwcD0-pwh3l0LXOq_5AKbjzy-HS9pXbbLz67sFrbxRwSllWwPYb2JmLW3D6H3WgHC5KHxt_2KUp1NqYw5MqlKp3G6OtAoMImKUMs3SQ2qfgfN--qsMTSS5FCRdd-eZAVzjN4MjX8HyO363hsxmecA0v5nixgqcY7v6-cIlm8NVwic_xa-FSNsOvhktijl8Ll4_h0p2ny2kGXw2X8zl-LVyezfCr4XIxx6-Ee0K8hinSlGG-BqePcKIVOOGUlbvkiWb4VX2OUxbv0uc0w6_qZzhl_S79jGb4VX2B0yndpS9ohv-Bfqn70ijQ77MK8zjM4pi8EguSsq6XxHrJrOsK83yCvHf6g9pUL5mftN_b5EFtXi-Zc-1mKvnHpBusF8RPyu_l-6A01UvmJ20-le6D2rxeMj9pZ1PZPqid1UvmJ20xleyD2qJeMufaLU5tQ-kj2i3WS-YnbZpa7EFtqpfMqD2-QhAQc4aZgK2SvYvvDsxA2rJp-4OyVaQVteQvdaTRSNsL2F4a7V7V_VQ-UCns-CL713t5pfQgODHMc9iW0l9pxccXUlRwXvb-hkbVHgcNohy2VXv8PxpdCaLIRjf29NPC-488Xtb1XkZeNfCGrYsf0z5uZ7QdZ8g-h6223XkKnCJalPlLETcxja7GQg3wRleVsj_Et2c_FojIYdue_X_rb2pZqfhqTV2SpIlw45pGpolpzhpkDbGGsyZjjWAtspYgTbIBXThwXh6Pqj-kCdJINYjMIDGDnBnMmEHBDCEzRMwQZ4YyZkgww5EZTsxwzgzPmOGCnRDZCYmdCNmJiJ04shMndsqQnTJiJ4EsXFKY5C5JKMmiu0ZbFvLEhuBpsF1D8cg8Mc9BJIVLkjzhU4w15AkNazsHaYhoH00UTNlg2kdTEU08mML2uwSjCTdla9o-hs5juKEpXJIghjzF-_Nr7FTo-rY7jI0-kelDvuiap5sivBKiSG-JLJMKmCW7ICES8UECJWW8mEkM8YVbCGlIC9KUlxh8uEeWRh6N_JYxZjRM8qURRbSKW1YRgxqqIrybi-FIcJ_QPQkdiigUU3hD36TeSOPgThjfuB9rLJ1OeR8LPAzgpTUt4rZhqI3rsem_XmfGwO5K1lUjYOALt-nOxg2XDaVDCihkAjrV67Y6pEkOJ20PaZJtNk6-QZrkbvlz-Tz-uTpoa3D61BkFZ6u9Y_BXq62qwr_tOBBVFdpFuWQ7yIWuCHLxHxnK9qQcaAvSgT2fXlTvnqFrtfVvEG4TBtfLgQ0_0baFMPK1PUZBRAfb32TZDA6ArCoH5w60D6rdObjkddjDN0r30amrN7-kCXew_cP3rT2C00crjYNOOget_RUuSr5Ca5WDkMvrhuFsYfvNB0VQtmIBAuPkg4u27jkcynyHP3uprbZHaK15A3-2o0NXdxicrddmWJLWXUJmQ2aCKvQBEuTq78MAga7t4O_WHEIrhEWkm6uhZharY6m4c1kq56Il3_wL"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-fifth-hidden-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +42 −34 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBjuM2DL3nK4gMih6qNUzKcpwpskAPvfbS_oDGlmN1FMuwlGanX1_IVjzjcXad9GaI7z2RFEnJT_CHOvfSQKv8xfavzyCBfxFf6LoAxtpXB9KDhE6X_tyrnx3USoYvB7KtwvKrg1J6Bka-qR5e3saPZNMrZSDP0m88T4F2Dl6Oh6dU4Y5y6Kzzqj9QCu78crjYvnKbjVffPHjtjQJOKcsK2P4G7czFLTj9rzpQDhelj40_7NIUam3M4UkVStW7jdGtAoMImKUMs3SQQkzB-d6-qsMTSS5FCRdd-eZAVzzN8WINz-f4_Ro-m-GJr-HFHL9bwVOMd39nvERz_Fq8xOf4tXgpm-FX4yUxx6_Fy8d46d7z5TTHr8XL-Ry_Fi_PZvjVeLmY41fiPSFOcYo0ZZiv4WmGJ1rBE055uUufaIZf1ec45fEufU4z_Kp-hlPe79LPaIZf1Rc4ndNd-oJm-B_ol7ovjQL9PrAwjxMtzsorsSAp63pJrJfMuq4wzyfIe7M_qE31kvlJ-71RHtTm9ZI5127ei_4x7QbrJfOT9nsBP6hN9ZL5SZtPxfugNq-XzE_a2VS4D2pn9ZL5SVtMRfugtqiXzLm2xalxKH1E22K9ZH7SpqnJHtSmesmM2uNjBAExZ5gJ2CrZu_j8wAxkWza2P6i2irSilvyljjQaaXsB20uj3au6n8oHKoUdX2T_ei-vlB4EJ4Z5DttS-iut-PhQigrOy97f0KjscdAgymFb2eP_0ehKEEU2urGnnxbef-Txsq73MvKqgTdsXfyY9nE7o9txiuxz2Oq2O0-BU0SLMn8p4iam0dVQqDzNYdvoqlLtD_H27McCETls7dl_X39Ty0rFx2vqkiRNhBvXNDJNTHPWIGuINZw1GWsEs8gsQZpkA7pw4Lw8HlV_SBOkkWoQmUFiBjkzmDGDghlCZoiYIc4MZcyQYIYjM5yY4ZwZnjHDBTshshMSOxGyExE7cWQnTuyUITtlxE4CWbimMMldklCSRXeNblnIExuCp8F2DcUj88Q8B5EULknyhE8x1pAnNKztHKQhon00UTBlg2kfTUU08WAK2-8SjCbclNbYPobOY7ihKVySIIY8xRv0a-xU6HrbHcZGn8j0IV90zdNNEV4JUaS3RJZJBcySXZAQifgggZIyXswkhvjCNYQ0pAVpyksMPtwjSyOPRn7LGDMaJvnSiCJaxS1rFoMaqiI8novhSHCf0D0JHYooFBMfCuc79BupHFwKIxz3Y52l00nvY5GHIby0pkXcOgy2cT02_tfr3BjYXcm6agQMfOE23dm44cKhdEgDhWxAp3ptq0Oa5HDS7SGkZOPkG6RJ7pb_mc_jT6wDW4PTp84oOLfaOwZ_W92qKvzmjkNRVaFllEu2g1zojCAXf5ehtCflQLcgHbTn04vq3TN0Vrf-DcKNwuB6QbDhf7q1EMa-bo9RENHB9ndZNoMDIKvKwbkD7YNqdw4ueR328I3SfXTq6s0vacIdbP_0vW2P4PSxlcZBJ50D2_4KFyVfwbbKQcjldcNwtrD9zQdFUG3FAgTG6QcX3brncCjzHf7qpW51ewTbmjfw53Z06OoOg3PrtRmWZOsuIbMhM0EV-gAJcvW3YYhAZzv4x5pDaIewiHRzNdTMYnUsFXcuS-VctOSb_wA"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-fifth-hidden-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +42 −34 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVfBjuM2DL3nK4gMih6qNUzKcpwpssAeeu2l_QGNLcfqKLJhKc1Ov76QrXjG43Sd9GaI7z2RFEnJT_C7OvfSgFX-0vavzyCBfxFf6LoApm1fHUgPEjpd-nOvfnZQKxm-HEhbheVXB6X0DIx8Uz28vI0fyaZXykCepd95ngLtHLwcD0-pwh3l0LXOq_5AKbjzy-HS9pXbbLz67sFrbxRwSllWwPYb2JmLW3D6H3WgHC5KHxt_2KUp1NqYw5MqlKp3G6OtAoMImKUMs3SQQkzB-b59VYcnklyKEi668s2Brnia48Uans_x-zV8NsMTX8OLOX63gqcY7_7OeInm-LV4ic_xa_FSNsOvxktijl-Ll4_x0r3ny2mOX4uX8zl-LV6ezfCr8XIxx6_Ee0Kc4hRpyjBfw9MMT7SCJ5zycpc-0Qy_qs9xyuNd-pxm-FX9DKe836Wf0Qy_qi9wOqe79AXN8D_QL3VfGgX6fWBhHidanJVXYkFS1vWSWC-ZdV1hnk-Q92Z_UJvqJfOT9nujPKjN6yVzrt28F_1j2g3WS-Yn7fcCflCb6iXzkzafivdBbV4vmZ-0s6lwH9TO6iXzk7aYivZBbVEvmXPtFqfGofQR7RbrJfOTNk1N9qA21Utm1B4fIwiIOcNMwFbJ3sXnB2Ygbdm0_UHZKtKKWvKXOtJopO0FbC-Ndq_qfiofqBR2fJH96728UnoQnBjmOWxL6a-04uNDKSo4L3t_Q6Nqj4MGUQ7bqj3-H42uBFFkoxt7-mnh_UceL-t6LyOvGnjD1sWPaR-3M9qOU2Sfw1bb7jwFThEtyvyliJuYRldDofI0h22jq0rZH-Lbsx8LROSwbc_-v_U3taxUfLymLknSRLhxTSPTxDRnDbKGWMNZk7FGsBZZS5Am2YAuHDgvj0fVH9IEaaQaRGaQmEHODGbMoGCGkBkiZogzQxkzJJjhyAwnZjhnhmfMcMFOiOyExE6E7ETEThzZiRM7ZchOGbGTQBauKUxylySUZNFdoy0LeWJD8DTYrqF4ZJ6Y5yCSwiVJnvApxhryhIa1nYM0RLSPJgqmbDDto6mIJh5MYftdgtGEm7I1bR9D5zHc0BQuSRBDnuIN-jV2KnR92x3GRp_I9CFfdM3TTRFeCVGkt0SWSQXMkl2QEIn4IIGSMl7MJIb4wjWENKQFacpLDD7cI0sjj0Z-yxgzGib50ogiWsUtK8WghqoIj-diOBLcJ3RPQociCsUU3tE3qTfSOLgTxjfuxxpLp1PexwIPA3hpTYu4bRhq43ps-q_XmTGwu5J11QgY-MJturNxw2VD6ZACCpmATvW6rQ5pksNJ20OaZJuNk2-QJrlb_mM-jz-wDtoanD51RsHZau8Y_NVqq6rwizsORFWFdlEu2Q5yoSuCXPxVhrI9KQfagnRgz6cX1btn6Fpt_RuE24TB9XJgw7-0bSGMfG2PURDRwfY3WTaDAyCrysG5A-2DancOLnkd9vCN0n106urNL2nCHWz_8H1rj-D00UrjoJPOQWt_hYuSr9Ba5SDk8rphOFvYfvNBEZStWIDAOPngoq17Docy3-HPXmqr7RFaa97An-3o0NUdBmfrtRmWpHWXkNmQmaAKfYAEufr7MECgazv4uzWH0AphEenmaqiZxepYKu5clsq5aMk3_wI"><img src="https://muskec06.github.io/tinyreel/media/edits/nn-fifth-hidden-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +41 −33 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- line l11 140,140 320,115 stroke=#2a3a5c width=2
- line l12 140,140 320,165 stroke=#2a3a5c width=2
- line l13 140,140 320,215 stroke=#2a3a5c width=2
- line l14 140,140 320,265 stroke=#2a3a5c width=2
- line l21 140,190 320,115 stroke=#2a3a5c width=2
- line l22 140,190 320,165 stroke=#2a3a5c width=2
- line l23 140,190 320,215 stroke=#2a3a5c width=2
- line l24 140,190 320,265 stroke=#2a3a5c width=2
- line l31 140,240 320,115 stroke=#2a3a5c width=2
- line l32 140,240 320,165 stroke=#2a3a5c width=2
- line l33 140,240 320,215 stroke=#2a3a5c width=2
- line l34 140,240 320,265 stroke=#2a3a5c width=2
- line m11 320,115 500,160 stroke=#2a3a5c width=2
- line m12 320,115 500,220 stroke=#2a3a5c width=2
- line m21 320,165 500,160 stroke=#2a3a5c width=2
- line m22 320,165 500,220 stroke=#2a3a5c width=2
- line m31 320,215 500,160 stroke=#2a3a5c width=2
- line m32 320,215 500,220 stroke=#2a3a5c width=2
- line m41 320,265 500,160 stroke=#2a3a5c width=2
- line m42 320,265 500,220 stroke=#2a3a5c width=2
- circle h1 320,115 16 fill=#0e1726 stroke=#82aaff width=2
- circle h1f 320,115 16 fill=#ffd166
- circle h2 320,165 16 fill=#0e1726 stroke=#82aaff width=2
- circle h2f 320,165 16 fill=#ffd166
- circle h3 320,215 16 fill=#0e1726 stroke=#82aaff width=2
- circle h3f 320,215 16 fill=#ffd166
- circle h4 320,265 16 fill=#0e1726 stroke=#82aaff width=2
- circle h4f 320,265 16 fill=#ffd166
- text lhid 320,306 "hidden" size=12 fill=#5c6b8a
- fade i1,i2,i3,h1,h2,h3,h4,o1,o2 0.4s..0.8s stagger=0.12
- fade l11,l12,l13,l14,l21,l22,l23,l24,l31,l32,l33,l34,m11,m12,m21,m22,m31,m32,m41,m42 1.6s..2.4s
- color l12,l14,l22,l24 11s..11.8s #2a3a5c>#3d5580 prop=stroke
- color l31,l32,l33,l34 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
+ # Neural network: a 3-5-2 network looks at a picture's features and picks cat, layer by layer.
+ line l11 140,140 320,90 stroke=#2a3a5c width=2
+ line l12 140,140 320,130 stroke=#2a3a5c width=2
+ line l13 140,140 320,170 stroke=#2a3a5c width=2
+ line l14 140,140 320,210 stroke=#2a3a5c width=2
+ line l15 140,140 320,250 stroke=#2a3a5c width=2
+ line l21 140,190 320,90 stroke=#2a3a5c width=2
+ line l22 140,190 320,130 stroke=#2a3a5c width=2
+ line l23 140,190 320,170 stroke=#2a3a5c width=2
+ line l24 140,190 320,210 stroke=#2a3a5c width=2
+ line l25 140,190 320,250 stroke=#2a3a5c width=2
+ line l31 140,240 320,90 stroke=#2a3a5c width=2
+ line l32 140,240 320,130 stroke=#2a3a5c width=2
+ line l33 140,240 320,170 stroke=#2a3a5c width=2
+ line l34 140,240 320,210 stroke=#2a3a5c width=2
+ line l35 140,240 320,250 stroke=#2a3a5c width=2
+ line m11 320,90 500,160 stroke=#2a3a5c width=2
+ line m12 320,90 500,220 stroke=#2a3a5c width=2
+ line m21 320,130 500,160 stroke=#2a3a5c width=2
+ line m22 320,130 500,220 stroke=#2a3a5c width=2
+ line m31 320,170 500,160 stroke=#2a3a5c width=2
+ line m32 320,170 500,220 stroke=#2a3a5c width=2
+ line m41 320,210 500,160 stroke=#2a3a5c width=2
+ line m42 320,210 500,220 stroke=#2a3a5c width=2
+ line m51 320,250 500,160 stroke=#2a3a5c width=2
+ line m52 320,250 500,220 stroke=#2a3a5c width=2
+ circle h1 320,90 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h1f 320,90 16 fill=#ffd166
+ circle h2 320,130 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h2f 320,130 16 fill=#ffd166
+ circle h3 320,170 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h3f 320,170 16 fill=#ffd166
+ circle h4 320,210 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h4f 320,210 16 fill=#ffd166
+ circle h5 320,250 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h5f 320,250 16 fill=#ffd166
+ text lhid 320,296 "hidden" size=12 fill=#5c6b8a
+ fade i1,i2,i3,h1,h2,h3,h4,h5,o1,o2 0.4s..0.8s stagger=0.12
+ fade l11,l12,l13,l14,l15,l21,l22,l23,l24,l25,l31,l32,l33,l34,l35,m11,m12,m21,m22,m31,m32,m41,m42,m51,m52 1.6s..2.4s
+ color l12,l14,l15,l22,l24,l25 11s..11.8s #2a3a5c>#3d5580 prop=stroke
+ color l31,l32,l33,l34,l35 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
+ fade h5f 12.2s..12.7s 0..0.5

GPT-6.2 Sol
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- line l11 140,140 320,115 stroke=#2a3a5c width=2
- line l12 140,140 320,165 stroke=#2a3a5c width=2
- line l13 140,140 320,215 stroke=#2a3a5c width=2
- line l14 140,140 320,265 stroke=#2a3a5c width=2
- line l21 140,190 320,115 stroke=#2a3a5c width=2
- line l22 140,190 320,165 stroke=#2a3a5c width=2
- line l23 140,190 320,215 stroke=#2a3a5c width=2
- line l24 140,190 320,265 stroke=#2a3a5c width=2
- line l31 140,240 320,115 stroke=#2a3a5c width=2
- line l32 140,240 320,165 stroke=#2a3a5c width=2
- line l33 140,240 320,215 stroke=#2a3a5c width=2
- line l34 140,240 320,265 stroke=#2a3a5c width=2
- line m11 320,115 500,160 stroke=#2a3a5c width=2
- line m12 320,115 500,220 stroke=#2a3a5c width=2
- line m21 320,165 500,160 stroke=#2a3a5c width=2
- line m22 320,165 500,220 stroke=#2a3a5c width=2
- line m31 320,215 500,160 stroke=#2a3a5c width=2
- line m32 320,215 500,220 stroke=#2a3a5c width=2
- line m41 320,265 500,160 stroke=#2a3a5c width=2
- line m42 320,265 500,220 stroke=#2a3a5c width=2
- circle h1 320,115 16 fill=#0e1726 stroke=#82aaff width=2
- circle h1f 320,115 16 fill=#ffd166
- circle h2 320,165 16 fill=#0e1726 stroke=#82aaff width=2
- circle h2f 320,165 16 fill=#ffd166
- circle h3 320,215 16 fill=#0e1726 stroke=#82aaff width=2
- circle h3f 320,215 16 fill=#ffd166
- circle h4 320,265 16 fill=#0e1726 stroke=#82aaff width=2
- circle h4f 320,265 16 fill=#ffd166
- fade i1,i2,i3,h1,h2,h3,h4,o1,o2 0.4s..0.8s stagger=0.12
- fade l11,l12,l13,l14,l21,l22,l23,l24,l31,l32,l33,l34,m11,m12,m21,m22,m31,m32,m41,m42 1.6s..2.4s
- color l12,l14,l22,l24 11s..11.8s #2a3a5c>#3d5580 prop=stroke
- color l31,l32,l33,l34 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
- color m21,m12,m32 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke
+ # Neural network: a 3-5-2 network looks at a picture's features and picks cat, layer by layer.
+ line l11 140,140 320,110 stroke=#2a3a5c width=2
+ line l12 140,140 320,150 stroke=#2a3a5c width=2
+ line l13 140,140 320,190 stroke=#2a3a5c width=2
+ line l14 140,140 320,230 stroke=#2a3a5c width=2
+ line l15 140,140 320,270 stroke=#2a3a5c width=2
+ line l21 140,190 320,110 stroke=#2a3a5c width=2
+ line l22 140,190 320,150 stroke=#2a3a5c width=2
+ line l23 140,190 320,190 stroke=#2a3a5c width=2
+ line l24 140,190 320,230 stroke=#2a3a5c width=2
+ line l25 140,190 320,270 stroke=#2a3a5c width=2
+ line l31 140,240 320,110 stroke=#2a3a5c width=2
+ line l32 140,240 320,150 stroke=#2a3a5c width=2
+ line l33 140,240 320,190 stroke=#2a3a5c width=2
+ line l34 140,240 320,230 stroke=#2a3a5c width=2
+ line l35 140,240 320,270 stroke=#2a3a5c width=2
+ line m11 320,110 500,160 stroke=#2a3a5c width=2
+ line m12 320,110 500,220 stroke=#2a3a5c width=2
+ line m21 320,150 500,160 stroke=#2a3a5c width=2
+ line m22 320,150 500,220 stroke=#2a3a5c width=2
+ line m31 320,190 500,160 stroke=#2a3a5c width=2
+ line m32 320,190 500,220 stroke=#2a3a5c width=2
+ line m41 320,230 500,160 stroke=#2a3a5c width=2
+ line m42 320,230 500,220 stroke=#2a3a5c width=2
+ line m51 320,270 500,160 stroke=#2a3a5c width=2
+ line m52 320,270 500,220 stroke=#2a3a5c width=2
+ circle h1 320,110 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h1f 320,110 16 fill=#ffd166
+ circle h2 320,150 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h2f 320,150 16 fill=#ffd166
+ circle h3 320,190 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h3f 320,190 16 fill=#ffd166
+ circle h4 320,230 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h4f 320,230 16 fill=#ffd166
+ circle h5 320,270 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h5f 320,270 16 fill=#ffd166
+ fade i1,i2,i3,h1,h2,h3,h4,h5,o1,o2 0.4s..0.8s stagger=0.12
+ fade l11,l12,l13,l14,l15,l21,l22,l23,l24,l25,l31,l32,l33,l34,l35,m11,m12,m21,m22,m31,m32,m41,m42,m51,m52 1.6s..2.4s
+ color l12,l14,l15,l22,l24,l25 11s..11.8s #2a3a5c>#3d5580 prop=stroke
+ color l31,l32,l33,l34,l35 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
+ fade h5f 12.2s..12.7s 0..0.4
+ color m21,m12,m32,m51 18.4s..19.2s #2a3a5c>#3d5580 prop=stroke

Gemini 3.8 Flash
- # Neural network: a 3-4-2 network looks at a picture's features and picks cat, layer by layer.
- line l11 140,140 320,115 stroke=#2a3a5c width=2
- line l12 140,140 320,165 stroke=#2a3a5c width=2
- line l13 140,140 320,215 stroke=#2a3a5c width=2
- line l14 140,140 320,265 stroke=#2a3a5c width=2
- line l21 140,190 320,115 stroke=#2a3a5c width=2
- line l22 140,190 320,165 stroke=#2a3a5c width=2
- line l23 140,190 320,215 stroke=#2a3a5c width=2
- line l24 140,190 320,265 stroke=#2a3a5c width=2
- line l31 140,240 320,115 stroke=#2a3a5c width=2
- line l32 140,240 320,165 stroke=#2a3a5c width=2
- line l33 140,240 320,215 stroke=#2a3a5c width=2
- line l34 140,240 320,265 stroke=#2a3a5c width=2
- line m11 320,115 500,160 stroke=#2a3a5c width=2
- line m12 320,115 500,220 stroke=#2a3a5c width=2
- line m21 320,165 500,160 stroke=#2a3a5c width=2
- line m22 320,165 500,220 stroke=#2a3a5c width=2
- line m31 320,215 500,160 stroke=#2a3a5c width=2
- line m32 320,215 500,220 stroke=#2a3a5c width=2
- line m41 320,265 500,160 stroke=#2a3a5c width=2
- line m42 320,265 500,220 stroke=#2a3a5c width=2
- circle h1 320,115 16 fill=#0e1726 stroke=#82aaff width=2
- circle h1f 320,115 16 fill=#ffd166
- circle h2 320,165 16 fill=#0e1726 stroke=#82aaff width=2
- circle h2f 320,165 16 fill=#ffd166
- circle h3 320,215 16 fill=#0e1726 stroke=#82aaff width=2
- circle h3f 320,215 16 fill=#ffd166
- circle h4 320,265 16 fill=#0e1726 stroke=#82aaff width=2
- circle h4f 320,265 16 fill=#ffd166
- fade i1,i2,i3,h1,h2,h3,h4,o1,o2 0.4s..0.8s stagger=0.12
- fade l11,l12,l13,l14,l21,l22,l23,l24,l31,l32,l33,l34,m11,m12,m21,m22,m31,m32,m41,m42 1.6s..2.4s
- color l12,l14,l22,l24 11s..11.8s #2a3a5c>#3d5580 prop=stroke
- color l31,l32,l33,l34 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
+ # Neural network: a 3-5-2 network looks at a picture's features and picks cat, layer by layer.
+ line l11 140,140 320,110 stroke=#2a3a5c width=2
+ line l12 140,140 320,150 stroke=#2a3a5c width=2
+ line l13 140,140 320,190 stroke=#2a3a5c width=2
+ line l14 140,140 320,230 stroke=#2a3a5c width=2
+ line l15 140,140 320,270 stroke=#2a3a5c width=2
+ line l21 140,190 320,110 stroke=#2a3a5c width=2
+ line l22 140,190 320,150 stroke=#2a3a5c width=2
+ line l23 140,190 320,190 stroke=#2a3a5c width=2
+ line l24 140,190 320,230 stroke=#2a3a5c width=2
+ line l25 140,190 320,270 stroke=#2a3a5c width=2
+ line l31 140,240 320,110 stroke=#2a3a5c width=2
+ line l32 140,240 320,150 stroke=#2a3a5c width=2
+ line l33 140,240 320,190 stroke=#2a3a5c width=2
+ line l34 140,240 320,230 stroke=#2a3a5c width=2
+ line l35 140,240 320,270 stroke=#2a3a5c width=2
+ line m11 320,110 500,160 stroke=#2a3a5c width=2
+ line m12 320,110 500,220 stroke=#2a3a5c width=2
+ line m21 320,150 500,160 stroke=#2a3a5c width=2
+ line m22 320,150 500,220 stroke=#2a3a5c width=2
+ line m31 320,190 500,160 stroke=#2a3a5c width=2
+ line m32 320,190 500,220 stroke=#2a3a5c width=2
+ line m41 320,230 500,160 stroke=#2a3a5c width=2
+ line m42 320,230 500,220 stroke=#2a3a5c width=2
+ line m51 320,270 500,160 stroke=#2a3a5c width=2
+ line m52 320,270 500,220 stroke=#2a3a5c width=2
+ circle h1 320,110 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h1f 320,110 16 fill=#ffd166
+ circle h2 320,150 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h2f 320,150 16 fill=#ffd166
+ circle h3 320,190 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h3f 320,190 16 fill=#ffd166
+ circle h4 320,230 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h4f 320,230 16 fill=#ffd166
+ circle h5 320,270 16 fill=#0e1726 stroke=#82aaff width=2
+ circle h5f 320,270 16 fill=#ffd166
+ fade i1,i2,i3,h1,h2,h3,h4,h5,o1,o2 0.4s..0.8s stagger=0.12
+ fade l11,l12,l13,l14,l15,l21,l22,l23,l24,l25,l31,l32,l33,l34,l35,m11,m12,m21,m22,m31,m32,m41,m42,m51,m52 1.6s..2.4s
+ color l12,l14,l15,l22,l24,l25 11s..11.8s #2a3a5c>#3d5580 prop=stroke
+ color l31,l32,l33,l34,l35 14.7s..15.5s #2a3a5c>#1a2438 prop=stroke
+ fade h5f 12.2s..12.7s 0..0.2
```

</details>

### gd-loss-04

> Make the final loss 0.4 instead of 0.5.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVNj-M2DL3nVxAe9FSNIMmOYu_Cpx7aS09doGclpsdqFCsQNUmmv76Q7GTjTAY92SD5yMcv8QV-D6azOEbokHY4xm9gYGucA4p4JOj8eQQDzhPByTiHH2BHoCHYcW_Ht8nqOxgg3PmxAz8ig7ONA0TvYWvfkirikcE_74cjgdmF5MqMHYx4wgCEMTokvgqIDnQlLqUWoDTB9q19ESg3SsPRU8TQSgX0vm3PPnS0WkW8RIg2OoRSCVZVUDwmUwDZf7FVGs5o34bYboSA3jrXvmCN2G9WRxOHKbviTy1ACgG_KSWgrARU83ddZ0UBFIPfY_tSK2P6Hs62i0NbTg5HP-JE6cNBJZhsBBTJ8cxBlmDG3eBDe7Bd53Cmsd7pbW0m4MWBFoKpRkMx8f0MxrFbInc27BzCVoIWLNGX1wz7vpNa3wwUSNEwud7cW-it3k7B3SkHr2fW0HBxDb6-Vk8L8ZnHHCY72UuoBdtUUNDhNkNXN9UVS9GE-Aytrujl7PyPg5zDqjcdztMgiHPB17TqgjlPzRW8Is4Vr2gy_HDs4kBynaSzbCvZXrJUh2yseU2r3jvnz6m6G74mzmsuCNLMtNlt9K2sfwE0hK0d_Xu8A9R8Q5w3XD0ASvEFoOENcS4T1QfEVyGk5DJBUh5LSFV-BVG8TBDF60eI_gpS5tRl9Sn3akks72UapFQrlvJnKSeWabIcmWVnP0eM5Z81V9OP4s30I7lmc-Oa689Nsi6uDQOZusS53KQyC16uJ83Ux6Vyxii2V5BFWaNpdfCnaT3qKc-GS4I--EMrmMhpSsWkvM_0Bmlyk5Xg5RLyWpWKvZbrZyAlcqOVTJVYxNlo9qrEPWZF5iOlTlD8CMaO6ck1cPAdOjigGQl6O3ZJGgec15Tm93dAcP6MFPMKfMuCrY_RH8D3EAd7fdF5kcOkan1-QqFHdJTB5PwR89MdzR5p3s58Igbr3Ozm11yM4u8BA4KNYCmZpQuQfeSrYgKm_f4OI5pwRyzbfMznZenvjzSMtychOZ5I2ImbQxNydYKJuET-8B6cCW_IMncbl6cooefL9vkq3RxVBMVfP980CGh2wx3zZNlf8uTDztndHk7etYKXWZx24Yk4bccTcd6XZ_K0Qc_k5fOoeaDhPHhPw1KRxvaZIo_mo-I_"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-loss-04-before.jpg" width="200" alt="gd-loss-04: before"></a><br>[`gradient-descent.reel`](../evals/edit-bases/gradient-descent.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVNj-M2DL3nVxAe9FSNIMmOYu_Cpx7aS09doGclpsdqFCsQNUmmv76Q7GTjTAY92SD5yMcv8QV-D6azOEbokHY4xm9gYGucA4p4JOj8eQQDzhPByTiHH2BHoCHYcW_Ht8nqOxgg3PmxAz8ig7ONA0TvYWvfkirikcE_74cjgdmF5MqMHYx4wgCEMTokvgqIDnQlLqUWoDTB9q19ESg3SsPRU8TQSgX0vm3PPnS0WkW8RIg2OoRSCVZVUDwmUwDZf7FVGs5o34bYboSA3jrXvmCN2G9WRxOHKbviTy1ACgG_KSWgrARU83ddZ0UBFIPfY_tSK2P6Hs62i0NbTg5HP-JE6cNBJZhsBBTJ8cxBlmDG3eBDe7Bd53Cmsd7pbW0m4MWBFoKpRkMx8f0MxrFbInc27BzCVoIWLNGX1wz7vpNa3wwUSNEwud7cW-it3k7B3SkHr2fW0HBxDb6-Vk8L8ZnHHCY72UuoBdtUUNDhNkNXN9UVS9GE-Aytrujl7PyPg5zDqjcdztMgiHPB17TqgjlPzRW8Is4Vr2gy_HDs4kBynaSzbCvZXrJUh2yseU2r3jvnz6m6G74mzmsuCNLMtNlt9K2sfwE0hK0d_Xu8A9R8Q5w3XD0ASvEFoOENcS4T1QfEVyGk5DJBUh5LSFV-BVG8TBDF60eI_gpS5tRl9Sn3akks72UapFQrlvJnKSeWabIcmWVnP0eM5Z81V9OP4s30I7lmc-Oa689NUhXXhoFMXeJcblKZBS_Xk2bq41I5YxTbK8iirNG0OvjTtB71lGfDJUEf_KEVTOQ0pWJS3md6gzS5yUrwcgl5rUrFXsv1M5ASudFKpkos4mw0e1XiHrMi85FSJyh-BGPH9OQaOPgOHRzQjAS9HbskjQPOa0rz-zsgOH9GinkFvmXB1sfoD-B7iIO9vui8yGFStT4_odAjOspgcv6I-emOZo80b2c-EYN1bnbzay5G8feAAcFGsJTM0gXIPvJVMQHTfn-HEU24I5ZtPubzsvT3RxrG25OQHE8k7MTNoQm5OsFEXCJ_eA_OhDdkmbuNy1OU0PNl-3yVbo4qguKvn28aBDS74Y55suwvefJh5-xuDyfvWsHLLE678ESctuOJOO_LM3naoGfy8nnUPNBwHrynYalIY_tMkUfzUfEf"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-loss-04-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVS7jus2EO39FQMtUoVLkJRMSwlUpUiaVLlAatoarRjTosHh-pGvD0jJXmvXi1QiZuacOfNSQHSgK3EptQClCbZv7YtAuVEajp4ihlYqoPdte_aho9Uq4iVCtNEhlEqwqoLi92A6i2OEDmmHYyyA7L_YKg1ntG9DbDdCQG-da1-wRuw3q6OJAzhPBMWfWoAUAn5TSkBZCajm77rOjgIoBr_H9qVWxvQ9nG0Xh7acCEc_4iTp6qASTDYCikQ8a5AlmHE3-NAebNc5nGWsd3pbmwl4caCFYKrRUEx6v4Jx7JbInQ07h7CVoAVL8uWtwr7vpNb3AAVSNEyuN48Requ3U3J3ysnrWTU0XNySr2_d00J81TGnySR7CbVgmwoKOhjngCIe7zVUNyxFE-IztLqho_ewtW9gMsP_EOQaVr3pcN4GQZwLvqZVF8x5Gq7gFXGueEVT4NWxiwPJdbLOtq1ke8lSH3Kw5jWteu-cP6fubviaOK-5IEg702ba6FtZ_wRoCFs7-vf4AKj5hjhvuPoEKMU3gIY3xLlMUj8hvkshJZcJkupYQqryO4jiZYIoXn-G6O8gZS5dVl9qr5bC8l2mRUq9Yql-lmpiWSbLmVkm-1gxlh9rrqaH4s30kFyzeXDN7XG3VMVtYCDTlDiXm9Rmwcv15JnmuHTOGMX2CrIpezStDv40nUc91dlwSdAHf2gFE7lMqZiUj5XeIU0eshK8XEJeq1Kx13L9DKREHrSSqROLPBvNXpV4xKzIXFPpBMWPYOxox3QUB9-hgwOakaC3Y5esccD5TAnONg7Z4PwZKeYT-CUbtj5GfwDfQxwswck4h1de5DSpW19_odAjOspgcv6IYMYOotkjzdcJnT-Pg3Vupvk5N6P4e8CAYCNYSmF4ZBNH-iOACZju-1cY0YQHYTnmCjQEO-6XfH-kZbz_EhLxJMJO2hyakLsTTMQl8of34Ex4Q5a12wj_vB-SiF3Iezzg3IfsHvGEAQhjdEgfRBVB8dfHPw0Cmt3woDxF9pe8-bBzdreHk3et4GU2p1t4Yk7X8cSc7-WZPV3QM3v5PGteaDgP3tOwdKS1febIq_nZ8R8"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-loss-04-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVNj-M2DL3nVxAe9FSNIMmOYu_Cpx7aS09doGclpsdqFCsQNUmmv76Q7GTjTAY92SD5yMcv8QV-D6azOEbokHY4xm9gYGucA4p4JOj8eQQDzhPByTiHH2BHoCHYcW_Ht8nqOxgg3PmxAz8ig7ONA0TvYWvfkirikcE_74cjgdmF5MqMHYx4wgCEMTokvgqIDnQlLqUWoDTB9q19ESg3SsPRU8TQSgX0vm3PPnS0WkW8RIg2OoRSCVZVUDwmUwDZf7FVGs5o34bYboSA3jrXvmCN2G9WRxOHKbviTy1ACgG_KSWgrARU83ddZ0UBFIPfY_tSK2P6Hs62i0NbTg5HP-JE6cNBJZhsBBTJ8cxBlmDG3eBDe7Bd53Cmsd7pbW0m4MWBFoKpRkMx8f0MxrFbInc27BzCVoIWLNGX1wz7vpNa3wwUSNEwud7cW-it3k7B3SkHr2fW0HBxDb6-Vk8L8ZnHHCY72UuoBdtUUNDhNkNXN9UVS9GE-Aytrujl7PyPg5zDqjcdztMgiHPB17TqgjlPzRW8Is4Vr2gy_HDs4kBynaSzbCvZXrJUh2yseU2r3jvnz6m6G74mzmsuCNLMtNlt9K2sfwE0hK0d_Xu8A9R8Q5w3XD0ASvEFoOENcS4T1QfEVyGk5DJBUh5LSFV-BVG8TBDF60eI_gpS5tRl9Sn3akks72UapFQrlvJnKSeWabIcmWVnP0eM5Z81V9OP4s30I7lmc-Oa689NUhXXhoFMXeJcblKZBS_Xk2bq41I5YxTbK8iirNG0OvjTtB71lGfDJUEf_KEVTOQ0pWJS3md6gzS5yUrwcgl5rUrFXsv1M5ASudFKpkos4mw0e1XiHrMi85FSJyh-BGPH9OQaOPgOHRzQjAS9HbskjQPOa0rz-zsgOH9GinkFvmXB1sfoD-B7iIO9vui8yGFStT4_odAjOspgcv6I-emOZo80b2c-EYN1bnbzay5G8feAAcFGsJTM0gXIPvJVMQHTfn-HEU24I5ZtPubzsvT3RxrG25OQHE8k7MTNoQm5OsFEXCJ_eA_OhDdkmbuNy1OU0PNl-3yVbo4qguKvn28aBDS74Y55suwvefJh5-xuDyfvWsHLLE678ESctuOJOO_LM3naoGfy8nnUPNBwHrynYalIY_tMkUfzUfEf"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-loss-04-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVNj-M2DL3nVxAe9FSNIMmOYu_Cpx7aS09doGclpsdqFCsQNUmmv76Q7GTjTAY92SD5yMcv8QV-D6azOEbokHY4xm9gYGucA4p4JOj8eQQDzhPByTiHH2BHoCHYcW_Ht8nqOxgg3PmxAz8ig7ONA0TvYWvfkirikcE_74cjgdmF5MqMHYx4wgCEMTokvgqIDnQlLqUWoDTB9q19ESg3SsPRU8TQSgX0vm3PPnS0WkW8RIg2OoRSCVZVUDwmUwDZf7FVGs5o34bYboSA3jrXvmCN2G9WRxOHKbviTy1ACgG_KSWgrARU83ddZ0UBFIPfY_tSK2P6Hs62i0NbTg5HP-JE6cNBJZhsBBTJ8cxBlmDG3eBDe7Bd53Cmsd7pbW0m4MWBFoKpRkMx8f0MxrFbInc27BzCVoIWLNGX1wz7vpNa3wwUSNEwud7cW-it3k7B3SkHr2fW0HBxDb6-Vk8L8ZnHHCY72UuoBdtUUNDhNkNXN9UVS9GE-Aytrujl7PyPg5zDqjcdztMgiHPB17TqgjlPzRW8Is4Vr2gy_HDs4kBynaSzbCvZXrJUh2yseU2r3jvnz6m6G74mzmsuCNLMtNlt9K2sfwE0hK0d_Xu8A9R8Q5w3XD0ASvEFoOENcS4T1QfEVyGk5DJBUh5LSFV-BVG8TBDF60eI_gpS5tRl9Sn3akks72UapFQrlvJnKSeWabIcmWVnP0eM5Z81V9OP4s30I7lmc-Oa689NUhXXhoFMXeJcblKZBS_Xk2bq41I5YxTbK8iirNG0OvjTtB71lGfDJUEf_KEVTOQ0pWJS3md6gzS5yUrwcgl5rUrFXsv1M5ASudFKpkos4mw0e1XiHrMi85FSJyh-BGPH9OQaOPgOHRzQjAS9HbskjQPOa0rz-zsgOH9GinkFvmXB1sfoD-B7iIO9vui8yGFStT4_odAjOspgcv6I-emOZo80b2c-EYN1bnbzay5G8feAAcFGsJTM0gXIPvJVMQHTfn-HEU24I5ZtPubzsvT3RxrG25OQHE8k7MTNoQm5OsFEXCJ_eA_OhDdkmbuNy1OU0PNl-3yVbo4qguKvn28aBDS74Y55suwvefJh5-xuDyfvWsHLLE678ESctuOJOO_LM3naoGfy8nnUPNBwHrynYalIY_tMkUfzUfEf"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-loss-04-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.4"

GPT-6.2 Sol
- # Gradient descent: a ball steps down a loss valley in shrinking steps; a second one, with too big a step, jumps across and never settles.
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.4"

Gemini 3.8 Flash
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.4"

Qwen 3.8 Flash
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.4"
```

</details>

### gd-two-more-steps

> Add two more small steps so the yellow ball stops at 50%.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVNj-M2DL3nVxAe9FSNIMmOYu_Cpx7aS09doGclpsdqFCsQNUmmv76Q7GTjTAY92SD5yMcv8QV-D6azOEbokHY4xm9gYGucA4p4JOj8eQQDzhPByTiHH2BHoCHYcW_Ht8nqOxgg3PmxAz8ig7ONA0TvYWvfkirikcE_74cjgdmF5MqMHYx4wgCEMTokvgqIDnQlLqUWoDTB9q19ESg3SsPRU8TQSgX0vm3PPnS0WkW8RIg2OoRSCVZVUDwmUwDZf7FVGs5o34bYboSA3jrXvmCN2G9WRxOHKbviTy1ACgG_KSWgrARU83ddZ0UBFIPfY_tSK2P6Hs62i0NbTg5HP-JE6cNBJZhsBBTJ8cxBlmDG3eBDe7Bd53Cmsd7pbW0m4MWBFoKpRkMx8f0MxrFbInc27BzCVoIWLNGX1wz7vpNa3wwUSNEwud7cW-it3k7B3SkHr2fW0HBxDb6-Vk8L8ZnHHCY72UuoBdtUUNDhNkNXN9UVS9GE-Aytrujl7PyPg5zDqjcdztMgiHPB17TqgjlPzRW8Is4Vr2gy_HDs4kBynaSzbCvZXrJUh2yseU2r3jvnz6m6G74mzmsuCNLMtNlt9K2sfwE0hK0d_Xu8A9R8Q5w3XD0ASvEFoOENcS4T1QfEVyGk5DJBUh5LSFV-BVG8TBDF60eI_gpS5tRl9Sn3akks72UapFQrlvJnKSeWabIcmWVnP0eM5Z81V9OP4s30I7lmc-Oa689Nsi6uDQOZusS53KQyC16uJ83Ux6Vyxii2V5BFWaNpdfCnaT3qKc-GS4I--EMrmMhpSsWkvM_0Bmlyk5Xg5RLyWpWKvZbrZyAlcqOVTJVYxNlo9qrEPWZF5iOlTlD8CMaO6ck1cPAdOjigGQl6O3ZJGgec15Tm93dAcP6MFPMKfMuCrY_RH8D3EAd7fdF5kcOkan1-QqFHdJTB5PwR89MdzR5p3s58Igbr3Ozm11yM4u8BA4KNYCmZpQuQfeSrYgKm_f4OI5pwRyzbfMznZenvjzSMtychOZ5I2ImbQxNydYKJuET-8B6cCW_IMncbl6cooefL9vkq3RxVBMVfP980CGh2wx3zZNlf8uTDztndHk7etYKXWZx24Yk4bccTcd6XZ_K0Qc_k5fOoeaDhPHhPw1KRxvaZIo_mo-I_"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-two-more-steps-before.jpg" width="200" alt="gd-two-more-steps: before"></a><br>[`gradient-descent.reel`](../evals/edit-bases/gradient-descent.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVLj-M2DL7nVxAe7KkaQZJtxd6FT3toLz11gZ6VmI7VKFYgaZJMf30h2c7EeaAnCyQ_8iPNxxv87lSrcQjQot_iEL6Dgo0yBnzAo4fWngdQYKz3cFLG4CfoAXzv9LDXw260-gEKPG7t0IIdkMBZhx6CtbDRu6gKeCTwz8fh6EFtXXSlhhYGPKEDjyEY9HTlEA3Igl1yyUBID5td88aQr4WEo_UBXcMF-I9Nc7au9atVwEuAoINByAUjRQHZfTIZeP0vNkLCGfWuD82aMei0Mc0bVojdenVUoR-zy_6UDDhj8FMIBnnBoJi-ZZUUGfjg7B6bt0oo1XVw1m3om3x0ONgBR0qfBgpGeM0gi44nDjwHNWx765qDbluDE41yKzeVGoEXA5IxImoJ2cj3EYxDu0RutdsahA0HyUikz-cMu67lUl4NBHBWE16uby3kRm7G4OaUglcTa6gpm4OXc_UkY488pjDJyZ5Dxci6gMwfrj00uylmrA_KhWdoMaOXvfM_DlIOq061OHUD85QyWvpV69R5_LmMFp5SQQs_Gn4acjHAqYzSSbbhZM9JrEMylrTyq84aY8-xumtaekoryjzEnmmS22AbXn0DVB4bPdiPcAOo6NpTWlNxB8jZC0BNa08pj1TvEK9CcE55hMQ8lpAifwURNI8QQat7iHwFyVPqvHjIvXhJrKTxJ_CSlveQ-hVEUhEhkq7vIOWyYGn6Y7vGP0JilUmsHEnFICk_kiiTxIIkx19NTdKjpGJ8CFqPD04lmVqlnh9XSTk_iq-XyOa2idyryH0dIzGal6Nm7KalcsIIsheQREkj_epgT-OQVmO1a8o9dM4eGkZYqhwXhPPbSlwhdWo1wWi-hLwXuSDvefkMJFhqN8HjL1rEWUvyLtgtZuXVZyyHh-yXU3qIi1_BwbZo4IBq8NDpoY3S0OO0LPx0BXoEY8_oQxrE70mwsSHYA9gOQq_nu0KzFCZW63GRQ4dofAJ7Y4-YDkhQe_TTjkiHqtfGTG5-S8XI_u7RIegA2kezeIeSj3TblMO4ZX7AgMrdEEs2n9ORW_r7IzbrdTFFxyMJPXIzqFyqjlMBl8hf1oJRbockcddheRAjerqvj7fx6qjwkP31tVnBodr2N8yjZXdJkwFbo7d7OFnTMJoncZyVJ-I4PU_EaZ6eyeOEPZPnz6OmKXwmT3P5RB4HAM69tb5fKmKbP1OkVr5X_Ac"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-two-more-steps-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +5 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVQ_j_s2DN3zKQgfOlUnSLKt2C08dWiXTv0BnZWYPqtRrEDUJXf99IVk5y5_0ckCyUc-PpMMiA50JT5KLUBpgs1b9yJQrpWGg6eIoZMK6H3TnXzoabWK-BEh2ugQSiVYVUHxezC9xSlCj7TFKRZA9l_slIYT2rcxdmshYLDOdS_YIA7r1cHEEZwnguJPLUAKAb8pJaCsBFTLt26yowCKwe-we2mUMcMAJ9vHsSvnhJOfcKb06aASTLYCipR44SBLMNN29KHb2753uNCot3rTmBn44UALwVSroZj53oNx6q-RWxu2DmEjQQuW6Mtzh8PQS62_AhRI0TJZry8j9EZv5uLumIs3C2touTgXr8_qaSHueSxlcpKdhEawdQUF7Y1zQBEPXz1UZyxFE-IjtDqjo_ewsW9gcob_SZB7WA2mx2UaBHEueE2rPpjT_HMFr4hzxSuaAz8d-3AguU7WxbaRbCdZ0iEHa97QavDO-VNSd81r4rzhgiDNTJfTRt_J5idAQ9jZyb_HC0DD18R5y9UNoBRPAC1viXOZqN4gnpWQkssESX1cQ6ryGUTxMkEUb24h-hmkzK3L6q736imxKjcv67vuq5bXz0D1LIC-E6C-lizvfxrY9E9Y0pkl7ViWg-UOWSbNMg-WE3-PNcuPmqv5oXg7PyTXbBmW9vz4stTnR3V-lMV5bECmWeFcrlO7gpf17Jmn6dq5YBTbKcim7NG02vvjvKTNrHbLJcEQ_L4TTGTlpGJSXurwBWmz2krw8hryWpWKvZb1I5ASWW0leX1TZ63ZqxKXmBWZzyQGQfEjGDvZKa3m3vfoYI9mIhjs1CdrHHE5FgQnG8dscP6EFPMi_pINGx-j34MfII6W4Gicw09e5DJJrftDDgOiowwm5w8IZuohmh3SciOg96dptM4taX7OYhR_jxgQbARLKQwPbM6R7hKYgOnK_AoTmnBBLMd8Ao3BTrvrfH-kUf06TCnxTMLO3ByakNUJJuI18of34Ex4Q5a52wj_vO8TiW3IUz7iokN2T3jEAIQxOqTvRBVB8df3ZYWAZjteME-Rw0feC9g6u93B0btO8DKb06Y8MKfdeWDO2_TInvbrkb18XDXv4CN7_aRuWgA4jd7TeO1IY_7IkUf51vEf"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-two-more-steps-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +5 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVVNj-M2DL3nVxAe9FSNIMm2Yu_Cpx7aS09doGclpsdqFCsQNZOZ_vpCspPNJ3qyQOqRj8-k-AK_B9NbnCL0SFuc4jcwsDHOAUU8EPT-OIEB54ngwziHX2AnoDHYaWent_nWdzBAuPVTD35CBkcbR4jew8a-JVfEA4N_3vcHArMNKZSZepjwAwMQxuiQ-CogOtCV-Cy1AKUJNm_di0C5VhoOniKGTiqg90139KGn1SriZ4Roo0MolWBVBcVtMQWQ_Rc7peGI9m2M3VoIGKxz3Qs2iMN6dTBxnKsr_tQCpBDwm1ICykpAtXzrJjsKoBj8DruXRhkzDHC0fRy7cg44-QlnSl8OKsFkK6BIgRcOsgQzbUcfur3te4cLjXqrN42ZgZ8OtBBMtRqKme89GKf-Grm1YesQNhK0YIm-PFU4DL3U-nxBgRQtk_X68obe6M2c3H3k5M3CGlouTsnrk3paiHseS5ocZCehEWxdQUH7cw-dwlQnLEUT4iO0OqGve-d_AuQaVoPpcekGQZwLXtOqD-Y4_1zBK-Jc8Yrmi1-OfTqQXCfrYttItpMs6ZAva97QavDO-WNSd81r4rzhgiD1TJfDRt_J5hdAQ9jZyb_HC0DD18R5y9UNoBRPAC1viXOZqN4gnqWQkssESXVcQ6ryGUTxMkEUb24h-hmkzKXL6q726imxKhcv67vqq5Y_pVbPAug7AepryfL8p4ZN_4QlnVnSjmU5WK6QZdIs82A58M-2ZvlQczUfFG_ng-SaLc3Sng5nS306VD9Pqjg1DsjULZzLdSpY8LKePXM_XTsXjGI7BdmUPZpWe_8xj2kz691ySTAEv-8EE1k7qZiUl0qcIW3WWwleXkNeq1Kx17J-BFIi660kr2_yrDV7VeISsyLzleQgKH4EY6f09BvY-x4d7NFMBIOd-mSNIy7PBS17YERw_ogU8yh-y4aNj9HvwQ8QR3vaLLzIaZJa9085DIiOMpicP2BeIdHskJZXIq-q0Tq3hPk1i1H8PWJAsBEspWtpE-UYebuZgOmd-Q4TmnBBLN_5Wtbcdbw_UrOen6YUeCZhZ24OTcjqBBPxGvnDe3AmvCHL3G28XokJvWzY--14DlQRFH_9fFshoNmOF8zTzeEzTwZsnd3u4MO7TvAym9OsPDCn6XlgzvP0yJ4m7JG9fJw1T-Eje_0kbxoAOI7e03jtSG3-yJFb-dbxHw"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-two-more-steps-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +5 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=hVXLruM2DN3nKwhfdFVdQZJtxZ6BV120m646QNeKTcdqFCuQdPPo1xeS7Uye6MoCqUMeHpPiB_zuVKdxDNChb3EM30DBRhkDPuDBQ2dPIygw1ns4KmPwAnoEPzg97vS4nW59BwUeWzt2YEckcNJhgGAtbPQ2ugIeCPzztT94UK2LodTYwYhHdOAxBIOerhyiAVmwcy4ZCOlhs20-GPK1kHCwPqBruAD_tWlO1nV-tQp4DhB0MAi5YKQoIHssJgOv_8VGSDih3g6hWTMGvTam-cAKsV-vDioMU3XZn5IBZwx-E4JBXjAo5m9ZJUcGPji7w-ajEkr1PZx0F4YmnwKOdsSJ0sVAwQivGWQx8MyB56DGdrCu2euuMzjTKFu5qdQEPBuQjBFRS8gmvs9gHLt7ZKtdaxA2HCQjkT5fKuz7jkt5vSCAs5rwcn17Q27kZkpujil5NbOGmrIlebmoJxl75jGnSUF2HCpG1gVkfn_toSVMsWB9UC68QosFfd87_xMg1bDqVYdzNzBPKaOlX3VOnaafy2jhKRW08NPFiyFnA5zKaJ1tG052nEQd0mVJK7_qrTH2FNVd09JTWlHmIfZMk8IG2_DqF0DlsdGj_Qo3gIquPaU1FQ-AnL0B1LT2lPJI9QHxLgXnlEdIrOMeUuTvIILmESJo9QiR7yB5Kp0XT7UXb4kVqXhePlVf1O8g5VS-fCq_vBcsTX9s1_hHSFSZROVIEoOk-kiiTBILkgL_bGqSDiUV00HQejpwKsncKvVyuFrK5VAshzxbmgZ47BRK-ToWy2heTp6pl-6dM0aQnYBkSh7pV3t7nEa0mrSuKffQO7tvGGFJNy4I57c6XCF10lowmt9DPotckM-8fAUSLKktOC0f8qwl-RTsFrPy6hLF8JD9cEqP8dlXsLcdGtijGj30euyiNQw4PxV-3gEDgrEn9CGN4bdk2NgQ7B5sD2HQy1ahWUoT1Xp-xqFHND6BvbEHTOsjqB36-YVIa2rQxsxhfk1iZH8P6BB0AO3jtbiFUoy02ZTD-MZ8hxGVuyGW7lzmFXcf74_YqtdnKQaeSOiJm0HlkjpOBbxH_rAWjHJbJIm7DvfrMKLn7fq8Ga-BCg_ZXz_fVXCo2uGGebzZn9NcQGt0u4OjNQ2jeTLHSXlhjrPzwpym6ZU9ztcre_46a5rBV_byTd44AHAarPXDvSO2-StHauVHx38"><img src="https://muskec06.github.io/tinyreel/media/edits/gd-two-more-steps-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +5 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ follow b1 15.0s..15.5s path=loss to=49% ease=inout
+ follow b1 16.2s..16.7s path=loss to=50% ease=inout
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s,15.0s,16.2s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5,loss 0.45,loss 0.42"
+ sfx 15.0s click vol=0.3
+ sfx 16.2s click vol=0.3

GPT-6.2 Sol
- # Gradient descent: a ball steps down a loss valley in shrinking steps; a second one, with too big a step, jumps across and never settles.
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ follow b1 14.7s..15.2s path=loss to=49.5% ease=inout
+ follow b1 15.9s..16.4s path=loss to=50% ease=inout
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s,14.7s,15.9s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5,loss 0.4,loss 0.3"
+ sfx 14.7s click vol=0.3
+ sfx 15.9s click vol=0.3

Gemini 3.8 Flash
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ follow b1 14.7s..15.2s path=loss to=49.3% ease=inout
+ follow b1 15.9s..16.4s path=loss to=50% ease=inout
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s,14.7s,15.9s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5,loss 0.45,loss 0.42"
+ sfx 14.7s click vol=0.3
+ sfx 15.9s click vol=0.3

Qwen 3.8 Flash
- words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5"
+ follow b1 14.7s..15.2s path=loss to=49% ease=inout
+ follow b1 15.9s..16.4s path=loss to=50% ease=inout
+ words lv 7.5s,8.7s,9.9s,11.1s,12.3s,13.5s,14.7s,15.9s "loss 9.0,loss 5.2,loss 2.9,loss 1.6,loss 0.9,loss 0.6,loss 0.5,loss 0.4,loss 0.3"
+ sfx 14.7s click vol=0.3
+ sfx 15.9s click vol=0.3
```

</details>

### bin-green

> Make the lit bits green instead of yellow.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=tVbLbus4DN37K4h0OYQhyvKjHXgxuJjZzjc4tpwIdaxUUur0fv1AsuKmE9-gaHG3pM7hORQl8AF-6NPo1LgDNcJWjY15e4JenwxslbMwaeP2UCEIBA7N2AFB6xHQG30ABk4D5X-C20toG2Pe5njp4xUoC3bQk-yg09OYJkbKAQrBzlnBIMssbHf1A5NU8gKO2jppak5gT9t60qazSeLk2YFTbpCQcYaigs2t3g1Y9VPWvIBJqt3e1SVj0KthqB9kJWVfzjTHCjjLkVgFmypiqIgHq77Jtn1iZOtgqIBKhsQZlOxcMjA18XiOOr4VDVhn9LOsH3ibbfMGJtW5fc1n-O4OPG9EQWKB931HRRHh2SyzizKLCjYsyszEB2t6dPVBj3rNpAD-GE2KuyYF8OIbJu_AP2MyyvyiSQ5ZFU3yuyY5ZPk3TN6Bf8ZklPlFkwSijCbprkkCIb5h8g78MyajzK-ZlC_hXfOcvaOFuH3HWdv3j02sOMyYisNGjdDJVh2a4dKh7CK9LbZVkyR908n4gzCbpizN7RwbKhwEDhwHwq7CTmDHsSNgqQjnKgvWNbudNDVLic8g-YLdAGTTlFJhk73qJOwq3AnccdwRsEh-JDxyPAo8VlAGwvIjYZ7YvZ78X8F9wST8d_PbT4WFDUPaxCMCKPOq52IiAi45XqR8gcejGI5gSAUqvKLjQJSWFzoeyZdcnmbvuetSHLhIi6tcKLzkvL-LjFgCZzGB8iLJU8zCMEAWefg_mQTk7yCWoyh6yfF3KfTBAgGJ96uhaGjJBdGX3LU9Ap5d15vNLrn8mvPaOnnr7CoXGrHkKs8S2xItYWyOt3BpkZccG0Vzc-Z2eUmXpuXLnWIoOTcQQ4mbNuJNW2cR8uV3i-CYocAcCyyxwkckhkRIHClDEkj5Jkls8wYsIH7ow_HkpLFxq5iU24fN4wkG5fyrtZNy7V5acPvGQWMk6BG0Ad336SYw_cHSzMLm76YNUL91zGuLm1Qrw2qixwDzG43xX8uTjyC4SWNYdhDCjxMJQ4fipgGnI4a9x9MEbKjRD-poQb5K8wZOHeQFWVrY_OXAylc5YsC4vZFXSBstREB87v-OEg7ayKXUGzTDEDcqNTodqK418sfwuP9ZNrVD8yzBqrOTcoTxdNhKY3Hexn5Ko_1C1qveZz1Df44u20G1z_Cqh5ql2Rz3k7EW97OyFvfTsxb387QW9xO2Fg_f1W18btFKPFvXHyZ1LZ7_gudXdf18r8fX61a3df8D"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-green-before.jpg" width="200" alt="bin-green: before"></a><br>[`binary-count.reel`](../evals/edit-bases/binary-count.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=tVbLbuM4ELzrKxrKcRsCSVGPZKHDYrB73W-QJcomIosOSUf2fP2CD8vOWmMECebazaquajaJfoIf6jhZOW1BTrCRU6vPLzCoo4aNtAZmpe0OagSOwKCdeqDQOQQMWu2BgFVAiz_B7gR0rdbnEK9cvAZpwIxqFj30ap6yRAsxQsnJKS8J5LmBzbZ5IoJWrISDMlbohlEwx00zK92bJLHiZMFKOwrIGUFeQ3qvNwUjf4qGlTALud3ZpiIEBjmOzZOohRiqQHOogZECKakhrSOGlvFgPbT5Zki06CyMNdCKIGUEKnKqCOiGsniO9mzDWzBWq1fRPLEu3xQtzLK3u4YF-PYRnBckv8LzbhieL_A8yOyjzLKGlESZOf9gTU222atJrZnkwJ6jSf7QJAdWfsPkI_gnTEaZXzTJIK-jSfbQJIO8-IbJR_BPmIwyv2iSAq-iSfrQJAXOv2HyEfwTJqPMr5kUb_5ds4Jc0Zzfv-NQOVYcA6ZmkMoJetHJfTteOpRHRNGVm7pNkqHtRfxBiMkykhUmxMYaR44jw5FiX2PPsWfYUyAZ9-dqA8a2263QDckoCyDxhv0I1GQZzbhJdrIXsK1xy3HLcEuBRPIDxQPDA8dDDZUnrD4SFonZqdn9FcwVTPx_F95-xg2kBGkaj3CguVMdivEIuORYmbEFHo-iP4I-5anwho4BpVl1oWORfMkVWX7N3ZZiwHhW3uR84SXn_F1kxBIYxHjKiyRHEYShhyzy8H8yKVB3B7EcjaKXHLtKoR8sUKD8ejU0GlpyXvQld2uPAstv6wWzS6645by1Tp11cpPzjVhytWOJbYmWMDbHWbi0yEmOjaKhOaFdTtKlacVyp-hLhgaiL3HXRrxraxAh3n63CIY5ciywxAprfEZKkFKkDGmOlCMt0iQx7RmIR_xQ-8PRCm3iVjFLu_ObxwuM0rpXa2Zpu50wYHethVYLUBMoDWoYstQz_UGy3ED6d9t5qNs6wtpiZ9kJv5qoycPcRqPd1_LiIgh2VuiXHQT_40RC36G4acDxgH7vcTQe62sMozwYEO9Cn8HKvbggKwPpXxaMeBcTeozdaXGDNNFCBMTn_u8kYK-0WEqdoR3HuFHJySpPdauRPfvH_c-yqe3bVwFGnqwQE0zH_UZog2Eb-ym0cgvZIAeXdQzDKbrsRtm9wrsaG5LlIe4mYy3uZmUt7qZnLe7maS3uJmwt7r-r-3ho0Uo8X9fvJ3UtXvyC51d13Xyvx9fr1vd1_wM"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-green-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=tVbRbqs4EH3nK0b0cUfINgbcrnhYXe2-7jcQMMQqwantlPR-_crGoemGG1Wt7uuMz5lzxmNrHuCHPk1OTQOoCXZqaszbE_T6ZGCnnIVZG7cHgcARGDRTBxRaj4De6AMQcBpo8Se4vYS2MeZtiVc-LkBZsKOeZQednqcsMVKOUHJyzksCeW5hN9QPRNKKlXDU1klTMwr2tKtnbTqbJE6eHTjlRgk5I8gFpLd6U7Dqp6xZCbNUw97VFSHQq3GsH6SQsq8WmqMARgqkREAqIoaW8aDom3zXJ0a2DkYBtCJIGYGKnCsCpqYsnqMd2_EGrDP6WdYPrM13RQOz6ty-Zgt8uAfnRZMXKzxv-_7xAs8XmV2UWQpISZSZ8w_W9OTqg570lkkO7DGa5HdNcmDlN0zeg3_CZJT5RZMMchFNsrsmGeTFN0zeg3_CZJT5RZMUeBVN0rsmKXD-DZP34J8wGWV-zaR8Ce-aFeQdzfntO14qx4rjghEMUjVBJ1t1aMZLh_KIKNpyJ5ok6ZtOxh-E2CwjWWGX2Chw5DgyHCl2AjuOHcOOAsl4OCcsWNcMgzQ1yShbQPIFuxGozTKacZvsVSdhEDhwHBgOFEgkP1I8MjxyPAqoAmH1kbBI7F7P_q9gvmAS_rvl7WfcQkqQpvEIB5p71UsxHgGXHCsztsLjUQxHMKQCFV7RMaA0qy50LJKvuSLL33PXpRgwnpVXuVB4zXl_FxmxBC5iAuVFkqdYhGGArPLwfzIpUH8HsRyNotcce5dCP1igQPn71dBoaM0F0ZfctT0KLL-ut5hdc8U157V16q2Tq1xoxJoTniW2JVrC2Bxv4dIiLzk2ii7NWdrlJV2aVqx3iqHk0kAMJW7aiDdtXUTIl98tgmGOHAsssUKBj0gJUoqUIc2RcqRFmiS2eQMSED_04Xhy0ti4VczK7cPm8QSjcv7V2lm5di8tuH3joDES9ATagO77LA1Mf5Ast5D-3bQB6reOZW1xs2plWE30FGB-ozH-a3nyEQQ3awzLDkL4cSJh6FDcNOB0xLD3eJqADTX6UR0tyFdp3sCpg7wgKwvpXw6sfJUTBozbG3mFtNFCBMTn_u8k4aCNXEu9QTOOcaNSk9OB6lojewyP-591Uzs0zxKsOjspJ5hOh500Fpdt7Kc02i9kvep91jP05-iyHVX7DK96rEmWL3E_GVtxPytbcT89W3E_T1txP2Fb8fBd3caXFm3E8239YVK34sUveH5V18_3dny7rrit-x8"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-green-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=tVbLbuM4ELzrKxrKcRsCX3okCx0Wg93rfoMsUTIRWXRIOnLm6xekaMVZa4wgwVy7WdVVzSbRD_BDnyanpgHUBDs1NebtCXp9MrBTzsKsjdtDhSAQGDRTBxRaj4De6AMQcBpo_ie4vYS2MeZtiZc-XoGyYEc9yw46PU9ZYqQcoRDkzAsCnFvYDfUDkbRkBRy1ddLUjII97epZm84miZNnB065UQJnBEUF6a3eFKz6KWtWwCzVsHd1SQj0ahzrB1lJ2ZcLzbECRnKkpIK0ihhaxINV3_BdnxjZOhgroCVBygiU5FwSMDVl8Rzt2E40YJ3Rz7J-YC3f5Q3MqnP7mi3w4R6cC8nZCudt3z9e4HyR2UWZRQUpiTK5-GBNT64-6ElvmRTAHqNJcdekAFZ8w-Q9-CdMRplfNMmAV9Eku2uSAc-_YfIe_BMmo8wvmqQgymiS3jVJQYhvmLwH_4TJKPNrJuVLeNcsJ-9oIW7f8VI5VhwXTMUgVRN0slWHZrx0iEdE3ha7qkmSvulk_EGIzTKS5XaJjRWOAkeGI8Wuwk5gx7CjQDIRzlUWrGuGQZqaZJQtIPmC3QjUZhnNhE32qpMwVDgIHBgOFEgkP1I8MjwKPFZQBsLyI2Ge2L2e_V_BfMEk_HfL28-EhZQgTeMRAZR71UsxEQGXHCsytsLjUQxHMKQCFV7RMaA0Ky90LJKvuTzj77nrUgyYyIqrXCi85ry_i4xYAhcxgfIiyVMswjBAVnn4P5kUqL-DWI5G0WuOvUuhHyxQoOL9amg0tOaC6Evu2h4Fxq_rLWbXXH7NeW2deuvkKhcaseYqzxLbEi1hbI63cGmRlxwbRZfmLO3yki5Ny9c7xVByaSCGEjdtxJu2LiLky-8WwZCjwBwLLLHCR6QEKUXKkHKkAmmeJolt3oAExA99OJ6cNDZuFbNy-7B5PMGonH-1dlau3UsLbt84aIwEPYE2oPs-SwPTHyTjFtK_mzZA_daxrC1uVq0Mq4meAsxvNMZ_LU8-guBmjWHZQQg_TiQMHYqbBpyOGPYeTxOwoUY_qqMF-SrNGzh1kBdkaSH9y4GVr3LCgHF7I6-QNlqIgPjc_50kHLSRa6k3aMYxblRqcjpQXWtkj-Fx_7NuaofmWYJVZyflBNPpsJPG4rKN_ZRG-4WsV73Peob-HF22o2qf4VWPNcn4EveTsRX3s7IV99OzFffztBX3E7YVD9_VbXxp0Uacb-sPk7oVz3_B86u6fr6349t1q9u6_wE"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-green-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=tVbLbuM4ELzrKxrKcRsCSVGPZKHDYrB73W-QJUomIosOSUfOfP2CDyvOWmMECebazaquajaJfoAf6jRbOY8gZ9jJudVvTzCok4adtAYWpe0eagSOwKCde6DQOQQMWh2AgFVAiz_B7gV0rdZvIV65eA3SgJnUInro1TJniRZigpKTc14SyHMDu7F5IIJWrISjMlbohlEwp12zKN2bJLHibMFKOwnIGUFeQ3qrNwUjf4qGlbAIOe5tUxECg5ym5kHUQgxVoDnWwEiBlNSQ1hFDy3iwHtp8NyRadBamGmhFkDICFTlXBHRDWTxHe7bjLRir1bNoHliX74oWFtnbfcMCfLwH57xnwwrPu2F4vMDzILOPMssaUhJl5vyDNTXb5qBmtWWSA3uMJvldkxxY-Q2T9-CfMBllftEkg7yOJtldkwzy4hsm78E_YTLK_KJJCryKJuldkxQ4_4bJe_BPmIwyv2ZSvPh3zQryjub89h2HyrHiFDA1g1TO0ItOHtrp0qE8Ioqu3NVtkgxtL-IPQkyWkawwITbVOHGcGE4U-xp7jj3DngLJuD9XGzC2HUehG5JRFkDiBfsJqMkymnGT7GUvYKxx5DgyHCmQSH6keGR45HisofKE1UfCIjF7tbi_grmCif_vwtvPuIGUIE3jEQ40d6pDMR4BlxwrM7bC41H0R9CnPBVe0TGgNKsudCySr7kiy99z16UYMJ6VVzlfeM05fxcZsQQGMZ7yIslRBGHoIas8_J9MCtTdQSxHo-g1x96l0A8WKFD-fjU0GlpzXvQld22PAsuv6wWza6645ry2Tp11cpXzjVhztWOJbYmWMDbHWbi0yEmOjaKhOaFdTtKlacV6p-hLhgaiL3HTRrxpaxAhXn63CIY5ciywxAprfERKkFKkDGmOlCMt0iQx7RsQj_ihDseTFdrErWKRdu83jyeYpHWv1izSdnthwO5bC60WoGZQGtQwZKln-oNkuYH077bzULd1hLXFLrITfjVRs4e5jUa7r-XJRRDsotAvOwj-x4mEvkNx04DTEf3e42g81tcYJnk0IF6FfgMrD-KCrAykf1kw4lXM6DF2r8UV0kQLERCf-7-zgIPSYi31Bu00xY1KzlZ5qmuN7NE_7n_WTe3QPgsw8myFmGE-HXZCGwzb2E-hlVvIBjm4rGMYztFlN8nuGV7V1JAsD3E3GVtxNytbcTc9W3E3T1txN2Fbcf9d3cZDizbi-bZ-P6lb8eIXPL-q6-Z7O75dt76t-x8"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-green-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- rect g8 170,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g4 260,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g2 350,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g1 440,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
+ rect g8 170,120 70x70 r=12 fill=#14503a stroke=#3cff9a width=3
+ rect g4 260,120 70x70 r=12 fill=#14503a stroke=#3cff9a width=3
+ rect g2 350,120 70x70 r=12 fill=#14503a stroke=#3cff9a width=3
+ rect g1 440,120 70x70 r=12 fill=#14503a stroke=#3cff9a width=3

GPT-6.2 Sol
- rect g8 170,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g4 260,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g2 350,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g1 440,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
+ rect g8 170,120 70x70 r=12 fill=#145a35 stroke=#3cff9a width=3
+ rect g4 260,120 70x70 r=12 fill=#145a35 stroke=#3cff9a width=3
+ rect g2 350,120 70x70 r=12 fill=#145a35 stroke=#3cff9a width=3
+ rect g1 440,120 70x70 r=12 fill=#145a35 stroke=#3cff9a width=3

Gemini 3.8 Flash
- rect g8 170,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g4 260,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g2 350,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g1 440,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
+ rect g8 170,120 70x70 r=12 fill=#134e32 stroke=#3cff9a width=3
+ rect g4 260,120 70x70 r=12 fill=#134e32 stroke=#3cff9a width=3
+ rect g2 350,120 70x70 r=12 fill=#134e32 stroke=#3cff9a width=3
+ rect g1 440,120 70x70 r=12 fill=#134e32 stroke=#3cff9a width=3

Qwen 3.8 Flash
- rect g8 170,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g4 260,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g2 350,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
- rect g1 440,120 70x70 r=12 fill=#5a4614 stroke=#ffd166 width=3
+ rect g8 170,120 70x70 r=12 fill=#144d2f stroke=#3cff9a width=3
+ rect g4 260,120 70x70 r=12 fill=#144d2f stroke=#3cff9a width=3
+ rect g2 350,120 70x70 r=12 fill=#144d2f stroke=#3cff9a width=3
+ rect g1 440,120 70x70 r=12 fill=#144d2f stroke=#3cff9a width=3
```

</details>

### bin-stop-12

> Stop counting at 12 instead of 15.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=tVbLbus4DN37K4h0OYQhyvKjHXgxuJjZzjc4tpwIdaxUUur0fv1AsuKmE9-gaHG3pM7hORQl8AF-6NPo1LgDNcJWjY15e4JenwxslbMwaeP2UCEIBA7N2AFB6xHQG30ABk4D5X-C20toG2Pe5njp4xUoC3bQk-yg09OYJkbKAQrBzlnBIMssbHf1A5NU8gKO2jppak5gT9t60qazSeLk2YFTbpCQcYaigs2t3g1Y9VPWvIBJqt3e1SVj0KthqB9kJWVfzjTHCjjLkVgFmypiqIgHq77Jtn1iZOtgqIBKhsQZlOxcMjA18XiOOr4VDVhn9LOsH3ibbfMGJtW5fc1n-O4OPG9EQWKB931HRRHh2SyzizKLCjYsyszEB2t6dPVBj3rNpAD-GE2KuyYF8OIbJu_AP2MyyvyiSQ5ZFU3yuyY5ZPk3TN6Bf8ZklPlFkwSijCbprkkCIb5h8g78MyajzK-ZlC_hXfOcvaOFuH3HWdv3j02sOMyYisNGjdDJVh2a4dKh7CK9LbZVkyR908n4gzCbpizN7RwbKhwEDhwHwq7CTmDHsSNgqQjnKgvWNbudNDVLic8g-YLdAGTTlFJhk73qJOwq3AnccdwRsEh-JDxyPAo8VlAGwvIjYZ7YvZ78X8F9wST8d_PbT4WFDUPaxCMCKPOq52IiAi45XqR8gcejGI5gSAUqvKLjQJSWFzoeyZdcnmbvuetSHLhIi6tcKLzkvL-LjFgCZzGB8iLJU8zCMEAWefg_mQTk7yCWoyh6yfF3KfTBAgGJ96uhaGjJBdGX3LU9Ap5d15vNLrn8mvPaOnnr7CoXGrHkKs8S2xItYWyOt3BpkZccG0Vzc-Z2eUmXpuXLnWIoOTcQQ4mbNuJNW2cR8uV3i-CYocAcCyyxwkckhkRIHClDEkj5Jkls8wYsIH7ow_HkpLFxq5iU24fN4wkG5fyrtZNy7V5acPvGQWMk6BG0Ad336SYw_cHSzMLm76YNUL91zGuLm1Qrw2qixwDzG43xX8uTjyC4SWNYdhDCjxMJQ4fipgGnI4a9x9MEbKjRD-poQb5K8wZOHeQFWVrY_OXAylc5YsC4vZFXSBstREB87v-OEg7ayKXUGzTDEDcqNTodqK418sfwuP9ZNrVD8yzBqrOTcoTxdNhKY3Hexn5Ko_1C1qveZz1Df44u20G1z_Cqh5ql2Rz3k7EW97OyFvfTsxb387QW9xO2Fg_f1W18btFKPFvXHyZ1LZ7_gudXdf18r8fX61a3df8D"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-stop-12-before.jpg" width="200" alt="bin-stop-12: before"></a><br>[`binary-count.reel`](../evals/edit-bases/binary-count.reel) | does not compile | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVbNbqs4FN7zFJ_ocixkG_PTjlhcXc1s5xkImMQqwantlOQ-_cjGpOk0N6raWbA5x9-fseE84Kc-Tk5NW6gJGzW15vyEQR8NNspZzNq4HWoCQcDRTj0YOo_AYPQeFE6D8T_hdhJda8x5qVe-XkNZ2FHPskev5ylLjJQjSkFPeUmR5xabbfNAJat4iYO2TpqGM9jjppm16W2SOHlycMqNEjmnRNRIP_pNYdUv2fASs1TbnWsqSjGocWweZC3lUC00hxqcFoTRGmkdMayMC-uhzTdDYmTnMNZgFSWMU1T0VFGYhvG4jvV8I1pYZ_SzbB54l2-KFrPq3a7hC3x7B160omTiAh-GnpVlhOeLzT7aLGukNNrMxbtoenLNXk_6VkgB_hhDirshBXj5jZB34J8JGW1-MSRHXseQ_G5Ijrz4Rsg78M-EjDa_GJJBVDEkuxuSQYhvhLwD_0zIaPNrIeVLuNe8oG9oIT7e47wbhsc2Ko4LpuZI1YRedmrfjusO5av1rtzUbZIMbS_jF4TaLKNZYZfaWJNRkJGTkZG-Jr0gPSc9A81EWFdbWNdut9I0NGN8AckX0o9gNstYJmyyU73EtiZbQbacbBloJD8wcuDkIMihRhUIq_eERWJ3evbfCu4Fk_C9W-5-JixSSlgalwiw3LtexEQErD1eZvwCj0tJWEJCK1CRKzoOxrJqpeOR_NIrsvytdy3FwUVWXvWuhSMpWeQDyWrCg_5jZXlWQwzM73YkZtHepcffRNk7swxMvL0EFq1fesHe2rsOwsDza70l1qVXXHO-CxmNkhjVG1sDeyMxdhBew3uhdQuKj-_k45NGMfny_4pxkhNBClKSitTkkTBKGCOMp0li2zNoVlr_a90fjk4aG3_xs3K7MAY8YVTOXyE7K9ftpIXbtQ6tkdATtIEehiwNTH_QLLdI_2q7APUjwDJDuFl1MswJegowP14Yf8-ffIXAzZqEyYMgXP9IGLYh_vZxPJAwhHiagA0aw6gOFvJVmjOc2ssVWVmkPxysfJUTCRi3M_IKaWOECIh3759JYq-NvEid0Y5jHG_U5HSguvbIH8NG_30Zm_bts4RVJyflhOm430hjyTIa_ZJG--loUIPveobhFFN2o-qe8arHhmb5Uvev_1bdH4hbdX9EbtX9oblV98foVj0cnY_1ZYtu1PPb_sNxvFUvfsNzQ_df"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-stop-12-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −11 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVbNbqs4FN7zFJ_ocixkG_PTjlhcXc1s5xkImMQqwantlOQ-_cjGpOk0N6raWbA5x9-fseE84Kc-Tk5NW6gJGzW15vyEQR8NNspZzNq4HWoCQcDRTj0YOo_AYPQeFE6DFX_C7SS61pjzUq98vYaysKOeZY9ez1OWGClHlIKe8pIizy022-aBSlbxEgdtnTQNZ7DHTTNr09skcfLk4JQbJXJOiaiRfvSbwqpfsuElZqm2O9dUlGJQ49g8yFrKoVpoDjU4LQijNdI6YlgZF9ZDm2-GxMjOYazBKkoYp6joqaIwDeNxHev5RrSwzuhn2TzwLt8ULWbVu13DF_j2DrxoRcnEBT4MPSvLCM8Xm320WdZIabSZi3fR9OSavZ70rZAC_DGGFHdDCvDyGyHvwD8TMtr8YkiOvI4h-d2QHHnxjZB34J8JGW1-MSSDqGJIdjckgxDfCHkH_pmQ0ebXQsqXcK95Qd_QQny8x3k3DI9tVBwXTM2Rqgm97NS-HdcdylfrXbmp2yQZ2l7GLwi1WUazwi61sSajICMnIyN9TXpBek56BpqJsK62sK7dbqVpaMb4ApIvpB_BbJaxTNhkp3qJbU22gmw52TLQSH5g5MDJQZBDjSoQVu8Ji8Tu9Oy_FdwLJuF7t9z9TFiklLA0LhFguXe9iIkIWHu8zPgFHpeSsISEVqAiV3QcjGXVSscj-aVXZPlb71qKg4usvOpdC0dSssgHktWEB_3HyvKshhiY3-1IzKK9S4-_ibJ3ZhmYeHsJLFq_9IK9tXcdhIHn13pLrEuvuOZ8FzIaJTGqN7YG9kZi7CC8hvdC6xYUH9_JxyeNYvLl_xXjJCeCFKQkFanJI2GUMEYYT5PEtmfQrLT-17o_HJ00Nv7iZ-V2YQx4wqicv0J2Vq7bSQu3ax1aI6EnaAM9DFkamP6gWW6R_tV2AepHgGWGcLPqZJgT9BRgfrww_p4_-QqBmzUJkwdBuP6RMGxD_O3jeCBhCPE0ARs0hlEdLOSrNGc4tZcrsrJIfzhY-SonEjBuZ-QV0sYIERDv3j-TxF4beZE6ox3HON6oyelAde2RP4aN_vsyNu3bZwmrTk7KCdNxv5HGkmU0-iWN9tPRoAbf9QzDKabsRtU941WPDc3ype5f_626PxC36v6I3Kr7Q3Or7o_RrXo4Oh_ryxbdqOe3_YfjeKte_Ibnhu6_"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-stop-12-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −10 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVbNbqs4FN7zFJ_ocixkG_PTXrEYXd3ZzjMQMIlVgqntlHaefmRj0nSaG1XtLNic4-_P2HDu8FOfJqemPdSEnZpa8_qAQZ8MdspZLNq4A2oCQcDRTj0YOo_AYPQRFE6D8R9wB4muNeZ1rVe-XkNZ2FEvskevlylLjJQjSkFf8pIizy12--aOSlbxErO2TpqGM9jTrlm06W2SOPni4JQbJXJOiaiRfvSbwqp_ZMNLLFLtD66pKMWgxrG5k7WUQ7XSzDU4LQijNdI6YlgZF9ZDm--GxMjOYazBKkoYp6joS0VhGsbjOtbznWhhndGPsrnjXb4rWiyqd4eGr_D9DXjRipKJM3wYelaWEZ6vNvtos6yR0mgzF--i6ck1Rz3payEF-H0MKW6GFODlN0LegH8mZLT5xZAceR1D8pshOfLiGyFvwD8TMtr8YkgGUcWQ7GZIBiG-EfIG_DMho82vhZRP4V7zgr6hhfh4j_NuGO7bqDiumJojVRN62aljO247lG_Wu3JXt0kytL2MXxBqs4xmhV1rY01GQUZORkb6mvSC9Jz0DDQTYV1tYV2730vT0IzxFSSfSD-C2SxjmbDJQfUS-5rsBdlzsmegkXxmZOZkFmSuUQXC6j1hkdiDXvy3gnvBJHzv1rufCYuUEpbGJQIs965XMREBW4-XGT_D41ISlpDQClTkgo6Dsaza6HgkP_eKLH_rXUpxcJGVF71L4UhKVvlAspnwoP9YWZ_NEAPzux2JWbR37vE3UfbOLAMTby-BRevnXrC39S6DMPD8Um-Nde4Vl5zvQkajJEb1xrbA3kiMHYS38F5o24Li4zv5-KRRTD79v2Kc5ESQgpSkIjW5J4wSxgjjaZLY9hU0K63_tR7nk5PGxl_8otwhjAEPGJXzV8guynUHaeEOrUNrJPQEbaCHIUsD0x80yy3SX20XoH4EWGcIt6hOhjlBTwHmxwvj7_mDrxC4RZMweRCE6x8JwzbE3z5OMwlDiKcJ2KAxjGq2kM_SvMKpo9yQlUX6p4OVz3IiAeMORl4gbYwQAfHu_T1JHLWRZ6lXtOMYxxs1OR2oLj3y-7DRf53HpmP7KGHVi5NywnQ67qSxP7BIWKfnWfZoHdwix-fgdXiJKbtRdY941mNDs3yt-9d_re4PxLW6PyLX6v7QXKv7Y3StHo7Ox_q6RVfq-XX_4Theqxe_4bmi-y8"><img src="https://muskec06.github.io/tinyreel/media/edits/bin-stop-12-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +5 −12 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Counting in binary: four bits worth 8, 4, 2 and 1 count from 0 to 15; the carry from 7 to 8 is slowed down.
- hide g1 27.8s
- show g1 28.6s
- words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1"
- words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15"
- say 29.2s "Four bits make sixteen numbers, from zero to fifteen."
- sfx 27.8s click vol=0.3
- sfx 28.6s click vol=0.3
+ # Counting in binary: four bits worth 8, 4, 2 and 1 count from 0 to 12; the carry from 7 to 8 is slowed down.
+ words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s "0,1,0,1,0,1,0,1,0,1,0,1,0"
+ words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s "0,1,2,3,4,5,6,7,8,9,10,11,12"
+ say 29.2s "Stop at twelve, and the bits read one, one, zero, zero."

GPT-6.2 Sol
- # Counting in binary: four bits worth 8, 4, 2 and 1 count from 0 to 15; the carry from 7 to 8 is slowed down.
- show g2 27.8s
- words d2 11.7s,13.5s,15.3s,20.4s,24.6s,26.2s,27.8s "0,1,0,1,0,1,0,1"
- show g1 27.0s
- hide g1 27.8s
- show g1 28.6s
- words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1"
- words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15"
- sfx 27.0s click vol=0.3
- sfx 27.8s click vol=0.3
- sfx 28.6s click vol=0.3
+ # Counting in binary: four bits worth 8, 4, 2 and 1 count from 0 to 12; the carry from 7 to 8 is slowed down.
+ words d2 11.7s,13.5s,15.3s,20.4s,24.6s,26.2s "0,1,0,1,0,1,0"
+ words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s "0,1,0,1,0,1,0,1,0,1,0,1,0"
+ words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s "0,1,2,3,4,5,6,7,8,9,10,11,12"

Gemini 3.8 Flash
- show g2 27.8s
- words d2 11.7s,13.5s,15.3s,20.4s,24.6s,26.2s,27.8s "0,1,0,1,0,1,0,1"
- show g1 27.0s
- hide g1 27.8s
- show g1 28.6s
- words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1"
- words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15"
- sfx 27.0s click vol=0.3
- sfx 27.8s click vol=0.3
- sfx 28.6s click vol=0.3
+ words d2 11.7s,13.5s,15.3s,20.4s,24.6s,26.2s "0,1,0,1,0,1,0"
+ words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s "0,1,0,1,0,1,0,1,0,1,0,1,0"
+ words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s "0,1,2,3,4,5,6,7,8,9,10,11,12"

Qwen 3.8 Flash
- # Counting in binary: four bits worth 8, 4, 2 and 1 count from 0 to 15; the carry from 7 to 8 is slowed down.
- show g2 27.8s
- words d2 11.7s,13.5s,15.3s,20.4s,24.6s,26.2s,27.8s "0,1,0,1,0,1,0,1"
- show g1 27.0s
- hide g1 27.8s
- show g1 28.6s
- words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1"
- words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s,27.0s,27.8s,28.6s "0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15"
- say 29.2s "Four bits make sixteen numbers, from zero to fifteen."
- sfx 27.0s click vol=0.3
- sfx 27.8s click vol=0.3
- sfx 28.6s click vol=0.3
+ # Counting in binary: four bits worth 8, 4, 2 and 1 count from 0 to 12; the carry from 7 to 8 is slowed down.
+ words d2 11.7s,13.5s,15.3s,20.4s,24.6s,26.2s "0,1,0,1,0,1,0"
+ words d1 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s "0,1,0,1,0,1,0,1,0,1,0,1,0"
+ words eq 10.8s,11.7s,12.6s,13.5s,14.4s,15.3s,16.2s,20.4s,23.8s,24.6s,25.4s,26.2s "0,1,2,3,4,5,6,7,8,9,10,11,12"
+ say 29.2s "Four bits make sixteen numbers; we stopped at twelve."
```

</details>
