# Edits, before and after

Every answer of the edit eval: a working scene from [examples/](../examples/), a one-sentence change request, four
models, one pass each, given only [ai/SYSTEM_PROMPT.md](../ai/SYSTEM_PROMPT.md) and the scene (temperature 0,
OpenRouter). None is picked or touched up: 56 of 56 changes landed (the case's own check passes).
Under each still: the lines the model took out (−) and put in (+); blank lines are not counted. Click a still to open
that scene in the playground. Scores: [bench/EDIT.md](../bench/EDIT.md). Regenerate: `node tools/edits-page.mjs --write`.

### hello-title

> Change the title text to "tinyreel demo".

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDshUI_pmiC6iA20WzaIACTbunJSoiIouCSMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozRU22HozVDiYexuw72G6CsE8BjS2bT3BB1fG_WAz7Hx0vssQ9tvoYmvDlPrgXWlfwXcWtWstSQZrWyhJj0JRaMIDtnfFFbUs5wq9D9EOBScySaI9RkwkAILTbKWRRtc9joQUwX2xhZA4WHfXxEJROhZoiyurra3zRW7uWtfZSa4V0n5uFj--L-2OT5eGx4PfdxV-fv12bnkpxeTC17UR2zoZbBmX2QCc0oxJCi7pkXGKoWCndphUShqEOPh7W1yxWhslcHBVbAqe9CY26F0Xbn2P9IYziZFzLblK4bpiLnASl2vDeb6IGUVlQlPITF8wb3xcMFy9HDN5KhvXY_SU04wpDS2PSmIo5AW0OCtZzeU86FH0fttCMJ5xukJ68_bT08rTBMUizCudr2VSuqFsLVo7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmL4bpfid05zt74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghAVCKNHh9GL54ilZBUIY4SHZ-QeL86dKp_x1QD34XUGznC7K5wkqJKVv_bBcD8CIDFhu4_XSaRIaf8D5WhhZhSchPoXypyExhdYh6fdtsM-EhEzLoLeD81UxNX5JOqH-mXSC_yEpCfVxdlA2bmeTYB5Bx2N6PW-x28YFtC6OUw2l7SxcgEFw3V1r8fHzu3l7pZNSEhqQ_n3xZZfNR7BpW_gaLo7E0lcj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-before.jpg" width="200" alt="hello-title: before"></a><br>[`hello.reel`](../evals/edit-bases/hello.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotHs_8Zr4ZZ66wxsbbvsTB3lPAvoNtSwT7GFBT03iGD64Y9j0l2PnB-TZB2G8GNzQUJtcH7wp6Bd8SKtcQi3qiBlrxY6o5DJMBm21-xUlkUqPzYaA-l0xF0UDHARMJQCp5cm0QD659nAgl7XyM4L5QniocyG3rIdecj1ma_IoMUZUtDLttXEsTw2jE3Vwxfnxfah6_LlWPB79vS_z8-u1c95JKqIVvKptuqqinYlgaBEjOE6E4pOJHITn6XJzKEUprZRGG3t9TfiUqY3WKgyuHOpdRZ4canWvDne8Q30qhMHJulNQxXJvPCU7BxcpKmS3BgqO0oc5VYi6YN35YMFK_HDNpKmrXYdSU8URoA6OOWqHP1QW0KCtEJdXc6DHo_aZBKmQi-TXi27efnmaeOpgugVlpspWKCtcXDaGhsYNKjNk0zO9ZUptWSs8KD_aBBID4VmkJYTTWwkAYcHAIjEYpVHwWmhZVtbKL0BSF7fJ-mu-Ebn1LF66cuZmCyDTWqUQqT9xMQcr_5KYz12iM8tZKQ-kT12jI9GXcqLIl4fxzcCYCY5yZcLpYXjxn14ExwWSIdv6BcH6qfPJfBVS93-U8yfgS-dxBh6jwje-X8QCCqYBlGq-XSqNQ-wPOYxHsOjwxycmUPTWlk2kVom7fBHoWyNi0ETrqnS_zqfCL0wn1T6cT_A9OUaiOs4KidjuKgn0EH4_xzbzK7moX0Lhh7GooqCW4AIvg2m1D-Pj53bzC4ilSMR4Q_337JZf1x7BuGvgKbhiJhS9HyC8"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotnsz3m_nGyfREDbTix1RzGCYDNtv8ipPIpEbnw0B9LpmKrrDGxtu-xMHeU8C-g21LBPsYUFPTeIYPrhj2PSXY-cH5NkHYbwY3NBSm1AfvCnoF3xIq1xCLooGOA6YMAKnkybVBPLj2sR-bKmnnYwT3hfJU4UBuWw-55nxUN_kVGaIqWxh227iWJobRiLu5E_z4vvQyPl26GQ9-35b4-fXbuZ-llFAL31Q23VRRT8WwGAck54lQHFLxo5AcfS5O7QiltbIIQ-_vKb8SlbE6xcGVQ53LqLNDjc614c53iG-lUBg5N0rqGK7N5wIncbGyUmaLWHCUNtS5SswF88YPC0bql2MmT0XtOoyeMp4IbWDUUSv0ubqAFmeFqKSaBz2K3m8apEImkl8jvn376WnlaYLpIsxKk61UVLi-aAgNjRNUYqymYX6vktq0Unp2eLAPJADEt0pLCKOxFgbCgINDYAxKoeKz0bSoqpVdjKYobJf30_1O6Na3dOHKmZspiExjnUqk8sTNFKT8T246c43GaG-tNJQ-cY2GTF_GjSpbEs4_B2ciMMaZCacXyxfP2XVgTDAZop1_IJw_VT7lrwKq3u9ynmR8UT5P0CEqfOP75XoAwVTAchuvl06jUPsDztci2HV4EpJTKHsaSqfQKkTdvgn0TMjYtGQ66p0v86nxS9IJ9c-kE_wPSVGojrODonY7ioJ9BB-P8c28ou5qF9C4YZxqKKgluACL4NptQ_j4-d28muJJqRgPiP--1ZLLWmNYNw18BTeMxMKXI-QX"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotHs_8Zr4ZZ66wxsbbvsTB3lPAvoNtSwT7GFBT03iGD64Y9j0l2PnB-TZB2G8GNzQUJtcH7wp6Bd8SKtcQi3qiBlrxY6o5DJMBm21-xUlkUqPzYaA-l0xF0UDHARMJQCp5cm0QD659nAgl7XyM4L5QniocyG3rIdecj1ma_IoMUZUtDLttXEsTw2jE3Vwxfnxfah6_LlWPB79vS_z8-u1c95JKqIVvKptuqqinYlgaBEjOE6E4pOJHITn6XJzKEUprZRGG3t9TfiUqY3WKgyuHOpdRZ4canWvDne8Q30qhMHJulNQxXJvPCU7BxcpKmS3BgqO0oc5VYi6YN35YMFK_HDNpKmrXYdSU8URoA6OOWqHP1QW0KCtEJdXc6DHo_aZBKmQi-TXi27efnmaeOpgugVlpspWKCtcXDaGhsYNKjNk0zO9ZUptWSs8KD_aBBID4VmkJYTTWwkAYcHAIjEYpVHwWmhZVtbKL0BSF7fJ-mu-Ebn1LF66cuZmCyDTWqUQqT9xMQcr_5KYz12iM8tZKQ-kT12jI9GXcqLIl4fxzcCYCY5yZcLpYXjxn14ExwWSIdv6BcH6qfPJfBVS93-U8yfgS-dxBh6jwje-X8QCCqYBlGq-XSqNQ-wPOYxHsOjwxycmUPTWlk2kVom7fBHoWyNi0ETrqnS_zqfCL0wn1T6cT_A9OUaiOs4KidjuKgn0EH4_xzbzK7moX0Lhh7GooqCW4AIvg2m1D-Pj53bzC4ilSMR4Q_337JZf1x7BuGvgKbhiJhS9HyC8"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZTPbtQwEMbveYpP6TWybMd1vEhBWjjQA5WQKNy9yWRjNRtHcba75cRD8C7ceRSeBOXP7rYIkMotHs_8Zr4ZZ66wxsbbvsTB3lPAvoNtSwT7GFBT03iGD64Y9j0l2PnB-TZB2G8GNzQUJtcH7wp6Bd8SKtcQi3qiBlrxY6o5DJMBm21-xUlkUqPzYaA-l0xF0UDHARMJQCp5cm0QD659nAgl7XyM4L5QniocyG3rIdecj1ma_IoMUZUtDLttXEsTw2jE3Vwxfnxfah6_LlWPB79vS_z8-u1c95JKqIVvKptuqqinYlgaBEjOE6E4pOJHITn6XJzKEUprZRGG3t9TfiUqY3WKgyuHOpdRZ4canWvDne8Q30qhMHJulNQxXJvPCU7BxcpKmS3BgqO0oc5VYi6YN35YMFK_HDNpKmrXYdSU8URoA6OOWqHP1QW0KCtEJdXc6DHo_aZBKmQi-TXi27efnmaeOpgugVlpspWKCtcXDaGhsYNKjNk0zO9ZUptWSs8KD_aBBID4VmkJYTTWwkAYcHAIjEYpVHwWmhZVtbKL0BSF7fJ-mu-Ebn1LF66cuZmCyDTWqUQqT9xMQcr_5KYz12iM8tZKQ-kT12jI9GXcqLIl4fxzcCYCY5yZcLpYXjxn14ExwWSIdv6BcH6qfPJfBVS93-U8yfgS-dxBh6jwje-X8QCCqYBlGq-XSqNQ-wPOYxHsOjwxycmUPTWlk2kVom7fBHoWyNi0ETrqnS_zqfCL0wn1T6cT_A9OUaiOs4KidjuKgn0EH4_xzbzK7moX0Lhh7GooqCW4AIvg2m1D-Pj53bzC4ilSMR4Q_337JZf1x7BuGvgKbhiJhS9HyC8"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-title-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text title   320,58 "tinyreel" size=34 weight=600 fill=#e8eef7
+ text title   320,58 "tinyreel demo" size=34 weight=600 fill=#e8eef7

GPT-6.2 Sol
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDshUI_pmiC6iA20WzaIACTbunJSoiIouCSMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozRU22HozVDiYexuw72G6CsE8BjS2bT3BB1fG_WAz7Hx0vssQ9tvoYmvDlPrgXWlfwXcWtWstSQZrWyhJj0JRaMIDtnfFFbUs5wq9D9EOBScySaI9RkwkAILTbKWRRtc9joQUwX2xhZA4WHfXxEJROhZoiyurra3zRW7uWtfZSa4V0n5uFj--L-2OT5eGx4PfdxV-fv12bnkpxeTC17UR2zoZbBmX2QCc0oxJCi7pkXGKoWCndphUShqEOPh7W1yxWhslcHBVbAqe9CY26F0Xbn2P9IYziZFzLblK4bpiLnASl2vDeb6IGUVlQlPITF8wb3xcMFy9HDN5KhvXY_SU04wpDS2PSmIo5AW0OCtZzeU86FH0fttCMJ5xukJ68_bT08rTBMUizCudr2VSuqFsLVo7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmL4bpfid05zt74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghAVCKNHh9GL54ilZBUIY4SHZ-QeL86dKp_x1QD34XUGznC7K5wkqJKVv_bBcD8CIDFhu4_XSaRIaf8D5WhhZhSchPoXypyExhdYh6fdtsM-EhEzLoLeD81UxNX5JOqH-mXSC_yEpCfVxdlA2bmeTYB5Bx2N6PW-x28YFtC6OUw2l7SxcgEFw3V1r8fHzu3l7pZNSEhqQ_n3xZZfNR7BpW_gaLo7E0lcj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-before.jpg" width="200" alt="hello-led: before"></a><br>[`hello.reel`](../evals/edit-bases/hello.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiC6iA20WzaIACTbunJcoiwoiCKMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozQobbIPpKxzMnY3YdzBthWgeIxrrfSD44Mph39sM92Fwoc0Q99vBDd7GKfUhuNK-QmgtauctSXprPZSkR6EoNOER212xopblXKELcbB9wYlMksEeB0wkAILT7EojHVz7OBJSRPfFFkLiYN2uGQpF6VjAFyurra3zRW523rV2kmuFtJubxY_vS7vj06Xh8RD2bYWfX7-dW15KMbnwdW3Etk56Ww7LbABOacYkBZf0yDhFX7BTO0wqJQ3i0Ic7W6xYrY0SOLhqaAqedGZo0Lk23oYO6Q1nEiPnWnKVwrXFXOAkLteG83wRM4rKxKaQmb5g3oRhwXD1cszkqWxch9FTTjOmNLQ8Kom-kBfQ4qxkNZfzoEfR-62HYDzj9ArpzdtPTytPExSLMK90vpZJ6frSW3g7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmK_rpfid0G1p74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghEVCKNHx9GL54im5ioQwwmNyHx4szp8qnfLXEXUf7gua5XRRPk9QMSmDD_1yPQAjMmK5jderutZGVElswgHna2HkKj4J8SmUPw2JKbSOSbf30T4TEjItg872LlTF1Pgl6YT6Z9IJ_oekJNbH2UHZuHubRPMIOh7T63mL3TYuwrthnGosbWvhIgyia3fe4uPnd_P2SielJDQi_fviyy6bj2DjPUINN4zEMlQj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNjuM2EIX3OsWDvBUI_jVFB1AAJ4uZxTQQIJPsaanUIoYtCqLcdmeVQ-Qu2ecoOUmgH9s9QWaAyU4s1fuqXlGqkSjAaH5RhsMymXB8qnacRCkNhpgmGivJdLbDAcfoxgZn94kSTgNc3yC514SOQogMP_l6Oo1U4DlOPvYF0uk4-SlQWlJfoq_pO8Se0PpALMsmukxYMgAoyYsHi3zy_etIFHIk_xtVSuNM_qmbKsP5LAzVjixRW25y9xR8T4vcGuTD2gT--nNrY366NzIf4qlv8Pfvf9xa2UoJvfFt69SxzUaqp80zIDkvhOaQml-E5BgrcW1HaGO0Q5rG-ImqnWitMwpn30xdJbPBTR0G36ePcUD-KIXGzHmvpcnh-2otcBXXeydluYkFR-NSV-nC3jE_xGnDSPPtmMVT3fkBs6eSF8JYWH0xGmOl76DNWS1aqddBz6IPxwAlZCH5A_LHH395W3mZoNqEZWPLvc5qP9aBEGieoBZzNQP77yrKqVab1eHZvZAAkD9qIyGswUFYCAsODoE5KIXOb0ZV3bZ7txlVqN1Qjcv9Lug-9nTnypVbaojS4KAklLxySw0p_ydXrVxrMNs7aANtrlxrINW3cbPWNYTbf8GZSIxxZtP1xfbFc_aQGBNMpuw5vhBunypf8vcJ7RifK16UfFN-nmBSVscQx-16AMF0wnYb3-_a1jrVZKmLZ9yuRbCH9CYkl1D5NqSW0D5lwykk-kzI2LJfBhp9bKql8XvSFfXVpCv8P5Ky1F5WB3XnnylL7hV8Pubv1-30sfMJwU_zVFNNPcEnOCTfPwXCz7--W7dSvig14wn5lxdacd9oDIcQEFv4aSbWsZkh_wA"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiC6iA20WzaIACTbunJcoiwoiCKMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozQobbIPpKxzMnY3YdzBthWgeIxrrfSD44Mph39sM92Fwoc0Q99vBDd7GKfUhuNK-QmgtauctSXprPZSkR6EoNOER212xopblXKELcbB9wYlMksEeB0wkAILT7EojHVz7OBJSRPfFFkLiYN2uGQpF6VjAFyurra3zRW523rV2kmuFtJubxY_vS7vj06Xh8RD2bYWfX7-dW15KMbnwdW3Etk56Ww7LbABOacYkBZf0yDhFX7BTO0wqJQ3i0Ic7W6xYrY0SOLhqaAqedGZo0Lk23oYO6Q1nEiPnWnKVwrXFXOAkLteG83wRM4rKxKaQmb5g3oRhwXD1cszkqWxch9FTTjOmNLQ8Kom-kBfQ4qxkNZfzoEfR-62HYDzj9ArpzdtPTytPExSLMK90vpZJ6frSW3g7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmK_rpfid0G1p74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghEVCKNHx9GL54im5ioQwwmNyHx4szp8qnfLXEXUf7gua5XRRPk9QMSmDD_1yPQAjMmK5jderutZGVElswgHna2HkKj4J8SmUPw2JKbSOSbf30T4TEjItg872LlTF1Pgl6YT6Z9IJ_oekJNbH2UHZuHubRPMIOh7T63mL3TYuwrthnGosbWvhIgyia3fe4uPnd_P2SielJDQi_fviyy6bj2DjPUINN4zEMlQj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZRNbtswEIX3OsWDvBUI_oWiC6iA20WzaIACTbunJcoiwoiCKMdOVz1E79J9j9KTFPqxnRRtgXQnjuZ9M28ozQobbIPpKxzMnY3YdzBthWgeIxrrfSD44Mph39sM92Fwoc0Q99vBDd7GKfUhuNK-QmgtauctSXprPZSkR6EoNOER212xopblXKELcbB9wYlMksEeB0wkAILT7EojHVz7OBJSRPfFFkLiYN2uGQpF6VjAFyurra3zRW523rV2kmuFtJubxY_vS7vj06Xh8RD2bYWfX7-dW15KMbnwdW3Etk56Ww7LbABOacYkBZf0yDhFX7BTO0wqJQ3i0Ic7W6xYrY0SOLhqaAqedGZo0Lk23oYO6Q1nEiPnWnKVwrXFXOAkLteG83wRM4rKxKaQmb5g3oRhwXD1cszkqWxch9FTTjOmNLQ8Kom-kBfQ4qxkNZfzoEfR-62HYDzj9ArpzdtPTytPExSLMK90vpZJ6frSW3g7TlCysZqC_r2KMKKWanZ4MA-WAUhvpOJgWmHDNJgGBQXDGORMpmejoqzrtVmMCpSmK_rpfid0G1p74fKZm0uwXGEjOAQ_cXMJzv-TK2auVhjtbaSCVCeuVuDiZdykNpXF-b-ghEVCKNHx9GL54im5ioQwwmNyHx4szp8qnfLXEXUf7gua5XRRPk9QMSmDD_1yPQAjMmK5jderutZGVElswgHna2HkKj4J8SmUPw2JKbSOSbf30T4TEjItg872LlTF1Pgl6YT6Z9IJ_oekJNbH2UHZuHubRPMIOh7T63mL3TYuwrthnGosbWvhIgyia3fe4uPnd_P2SielJDQi_fviyy6bj2DjPUINN4zEMlQj5Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/hello-led-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- color led     1.4s #3a3f46>#3cff9a
+ color led     1.4s #3a3f46>#ff8a3d

GPT-6.2 Sol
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBI8H39-v2Zw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw8xgA-nhUbOAqKF1ULc5ysBBV8SlBs5E5gW2QpaTxGDzAcmyRjmGhmrTKgswsb6EiHPxDxdCigE1MZaOUsXebasgGLwW5SzvCq0voKd0bGRGUNrTUsIdxjOo7mYFwKMkyNxwDjfP-tfjJQvmTUOAb9AtpwIV-P3zPjv5JS9NQ7yfjgTUEzB63qtcs0i3kdozJAuW2WQXKO1PgEyB5T5GnZoNk2UhTg9GNeIdQExyOQ9hkaVKgGNMrlW_dzIcz6OqrKrDBJ_qgx-fv-ztOmidDHR17XKy3qgR9wCqWYcO_44fgNt7HgX9kJuDxNSBzRw2wZVNegSxqhS574EcS54QSA4TwEVoSxVtWXUK-lbEXxJnA9_QpEJ8MFsjJNTVxOqP5sS5ylf_AVqO0vTCb44kVoMxmuZsrhvsbeb8myYXxOrlcZRUL-V8RUxRvU9pAStbxmpPQi-oqmIC_jYIJC6OymkFtWWYO-7cLbIk9d1XMDbvXt-nNwROuN6c8YZ2HrXvTx0ex_4q9Iu4J1BQluenFIbTNVE0KPn0SxPhmyLIduNs3uIDcLOB01QNcqdY3xW1j0_HioFdHw6VMcfW4sBND4_mJcH8_vuD10AbRA-HZ9CxADHr05jcECmanjCfgE"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-before.jpg" width="200" alt="greeting-french: before"></a><br>[`greeting.reel`](../evals/edit-bases/greeting.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZM7j9NAFIV7_4qz3jaM_EjiLJILEAUFj2KREOXEcx0PmcyYuWPtZv_MNkggOpqloSLL_0J-JCwCKkujueece77xOV5bAldkaYbadR5G2k0nN8SPse60UbjSocGjR_05gp9BEZxH7UXkiQyW8-Q6XyYoxIKx3pTnCaVFtkTrOJAv80GQy-Bnima1j6JK-8oQNsatCXmWzNJFgiJBrY0pz9N5ni0qcPBuS-V5XhVKXeBKq9CUWUTG6JYJO_Kn0TyZFQm0LUfFQca6fqt_aaRiERltCfQB2WJSuBi_J43_Tk7ZW22R98NZgmIKXtcrmaso0HVAo4d02TJD_JyMcTFY31CZr3BFetOEskiOC9OKqC4QfBm_JN_ItYyhqIyfy2Gu9mX81Nn3rvPxKG5dGHvLLjLE7ogPP74hNJ7oN8HJNZ1PVqta5ut6sAq0BctmHDt8P3yC0mY0pr6dy5tJUnnSuGy9rBqyY5xusDx8njy90zx6EsdRxJU80U1YiEQUjESIFCSZyrWsthH3BfYME7FgIYanU2QJnNcbbcuJ7CTV301ZiFTM_xJqO8PTDTE_KrXktVNlGoV9Sz2LVGTD_IqjWioaG-yPMrHkKOL6GimjdW3Eco9ELHnCdoY3DYHl7tgxtyS3jP3DH0XED-Gd4cne3n-dymWy2vbVaquxdbb7edvtnRcPEJ_hmSYmsz6Wzq3XVROgRhBj9eKPl4AzvJDYHb7sTiRa6Q0hyImEiIdd5sMur63ZIzSEK-cVo2qkPcV-J429_3pTSfDh7qY6fN8a8lB0f6t_3urfWV91HkoT3h7ufCCPw0eryFuwrpop3CV1hmGIsXPhaGODiKNf"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dVK7ktMwFO39FWe9bdD4kcRZZlzAUFDwKJYZhlKxrmMRRTK6MrvZn9mGgqGjgYaKLP_F-JGwvCrLmnse9xx5IoPlPLnOlwkKsWCsN-V5QmmRLdE6DuTLHEbaDZfBzxTNah-d46UlcEWWZqhd54eBTm6IH2LdaaNwpUODBw_6ewQ_Ox4VzeD88a_2Iooq7StD2Bi3JuRZMksXCYoEtTamPE_nebaowMG7LZXneVUodYErrUJTZhEZo1sm7MifoHkyKxJoW46MA411vd9_caRiERltCfQO2WJiuBi_J47_IifvrbbIe3CWoJiM1_VK5ioKdB3Q6MFdtswQPyVjXAzWN1TmK1yR3jShLJLjwrQiqgsEX8bPyTdyLWMoKuOncsDVvowfO_vWdT4eya0LY27ZRYbYHYvB969_VDOJpvNJaVXLfF0PSoG2YNmMKHX44gOUNqMw9elc3kyU7zV5XLZeVg3Z0U43SB4-jgPvOhk8jarEcRRxJU_1JixEIgpGIkQKkkzlWlbbiPsE-xITsWAhhndYZAmc1xtty6naiaqfTVmIVMz_Imo7w9OEmB-ZWvLaqTKNwr6lvoxUZAN-xVEtFY0R9leZWHIUcX2NlNG6NmK5RyKWPPV2hlcNgeXuGDK3JLeM_f2gRXy_vTM82tu7z1O8TFbbPlttNbbOdj9uu73z4l7HZ3iiicmsj6lz63XVBKixiTF78dtTwBmeSewOn3anKlrpDSHIqQkRD7vMh11eWrNHaAhXzitG1Uh7sv1GGnv3-aaS4MOXm-rwbWvIQ9Hdrf5xq395fdF5KE143b8W8jh8sIq8BeuqmcxdUmcYhhg7F44yNog4-gk"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dVO7jtQwFO3zFWez7WDlMTOZRUoBoqDgUSwSovTENxMzHjv4Otqd_ZltkEB0NEtDxSz_hfKYYRFQObZ8Hvcc5xyvLYErsjRD7ToPI-2mkxvix1h32ihc6dDg0aP-HMHPjp-KZnD-uKu9iDyRwXKeXOfLBIVYMNab8jyhtMiWaB0H8mU-8HMZ_EzRrPZRVGlfGcLGuDUhz5JZukhQJKi1MeV5Os-zRQUO3m2pPM-rQqkLXGkVmjKLyBjdMmFH_gTNk1mRQNtyZBxorOuH_BdHKhaR0ZZAH5AtJoaLcT1x_Bc5eW-1Rd6DswTFZLyuVzJXUaDrgEYP7rJlhvg5GeNisL6hMl_hivSmCWWRHAemFVFdIPgyfkm-kWsZQ1EZP5cDrvZl_NTZ967z8UhuXRhzyy4yxO7YJn58Q2g80e9CJ9V0Pkmtapmv60Eq0BYsmxF2-H74BKXNKEx9Opc3E6XypHHZelk1ZEc73SB5-Dxpeqd51CSOo4greWo3YSESUTASIVKQZCrXstpG3AfYd5iIBQsxPJ0iS-C83mhbTs1OVP3dlIVIxfwvorYzPN0Q8yNTS147VaZR2LfUd5GKbMCvOKqlojHB_igTS44irq-RMlrXRiz3SMSSp9rO8KYhsNwdM-aW5Jaxf_jfiPhheWd4srf3X6dwmay2fbTaamyd7X7ednvnxYOKz_BME5NZH0Pn1uuqCVBjEWP04o-XgDO8kNgdvuxOTbTSG0KQUxMiHmaZD7O8tmaP0BCunFeMqpH2ZPudNPb-600lwYe7m-rwfWvIQ9H9rf55q397fdV5KE14e7jzgTwOH60ib8G6aiZzl9QZhiHGzoWjjA0ijn4B"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZI7j9NAFIV7_4qz3jaM_EjiLJILEAUFj2KREOXEcx0PmcyYuWPtZv_MNkggOpqloSLL_0J-JLwry6O555x7vjnHS0vgiizNEBpPBCPtppMb4odYd9ooXOnQ4MGD_hzBw_njjyIReSKD5Ty5zpcJCrFgrDfleUJpkS3ROg7ky3zQ5DL4maJZ7aOo0r4yhI1xa0KeJbN0kaBIUGtjyvN0nmeLChy821J5nleFUhe40io0ZRaRMbplwo78aTRPZkUCbctRcZCxrt_sXxqpWERGWwK9Q7aYFC7G70njv5NT9lZb5P1wlqCYgtf1SuYqCnQd0OghXbbMED8lY1wM1jdU5itckd40oSyS48K0IqoLBF_Gz8k3ci1jKCrjp3KYq30ZP3b2ret8PIpbF8besosMsTsixLcvf0KcXNP5ZLWqZb6uB6tAW7BsxrHD18MHKG1GY-rbubyZJJUnjcvWy6ohO8bpBsvDx8nTO82jJ3EcRVzJE92EhUhEwUiESEGSqVzLahtxX2DPMBELFmJ4OkWWwHm90bacyE5S_d2UhUjF_C-htjM83RDzo1JLXjtVplHYt9SzSEU2zK84qqWiscH-KBNLjiKur5EyWtdGLPdIxJInbGd41RBY7o4dc0tyy9i7zp9qFvGv8M7waG_vP0_lMllt-2q11dg6232_7fbOi18Qn-GJJiazPpbOrddVE6BGEGP14reXgDM8k9gdPu1OJFrpDSHIiYSIh13mwy4vrdkjNIQr5xWjaqQ9xX4jjb3_fFNJ8OHupjp83RryUHR_q7_f6p9ZX3QeShNeH-58II_De6vIW7CumincJXWGYYixc-FoY4OIox8"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-french-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +5 −5 |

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
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle ta langue."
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
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle ta langue."
+ say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich." fr="Seuls les mots changent."

Gemini 3.8 Flash
- # One scene, three languages: build with --lang tr or --lang de.
- reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de
- text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo"
- text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen"
- say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache."
- say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich."
+ # One scene, four languages: build with --lang tr, --lang de, or --lang fr.
+ reel 640x360 7.5s bg=#0e1726 poster=3 langs=tr,de,fr
+ text hi 320,262 "Hello" size=38 weight=700 fill=#e8eef7 tr="Merhaba" de="Hallo" fr="Bonjour"
+ text note 320,292 "one scene · three languages" size=14 fill=#8fa3bf tr="tek sahne · üç dil" de="eine Szene · drei Sprachen" fr="une scène · trois langues"
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle ta langue."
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
+ say 0.6s "Hello! The same scene speaks your language." tr="Merhaba! Aynı sahne senin dilini konuşuyor." de="Hallo! Dieselbe Szene spricht deine Sprache." fr="Bonjour ! La même scène parle ta langue."
+ say 4.6s "Only the words change." tr="Yalnızca sözcükler değişiyor." de="Nur die Wörter ändern sich." fr="Seuls les mots changent."
```

</details>

### greeting-spin

> Make the globe's lines spin half as fast.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBI8H39-v2Zw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw8xgA-nhUbOAqKF1ULc5ysBBV8SlBs5E5gW2QpaTxGDzAcmyRjmGhmrTKgswsb6EiHPxDxdCigE1MZaOUsXebasgGLwW5SzvCq0voKd0bGRGUNrTUsIdxjOo7mYFwKMkyNxwDjfP-tfjJQvmTUOAb9AtpwIV-P3zPjv5JS9NQ7yfjgTUEzB63qtcs0i3kdozJAuW2WQXKO1PgEyB5T5GnZoNk2UhTg9GNeIdQExyOQ9hkaVKgGNMrlW_dzIcz6OqrKrDBJ_qgx-fv-ztOmidDHR17XKy3qgR9wCqWYcO_44fgNt7HgX9kJuDxNSBzRw2wZVNegSxqhS574EcS54QSA4TwEVoSxVtWXUK-lbEXxJnA9_QpEJ8MFsjJNTVxOqP5sS5ylf_AVqO0vTCb44kVoMxmuZsrhvsbeb8myYXxOrlcZRUL-V8RUxRvU9pAStbxmpPQi-oqmIC_jYIJC6OymkFtWWYO-7cLbIk9d1XMDbvXt-nNwROuN6c8YZ2HrXvTx0ex_4q9Iu4J1BQluenFIbTNVE0KPn0SxPhmyLIduNs3uIDcLOB01QNcqdY3xW1j0_HioFdHw6VMcfW4sBND4_mJcH8_vuD10AbRA-HZ9CxADHr05jcECmanjCfgE"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-before.jpg" width="200" alt="greeting-spin: before"></a><br>[`greeting.reel`](../evals/edit-bases/greeting.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBFE8H399PwOihdVC3OcrAQVfEpQbOROYFtkKWk8Rg8zBKrchGcNcI5vBjUOgCh3OITYBcfjcqQ3SGyg7YzXsTGzg8rJfhxjAh9OLRs5YZUJlETbWlwh5JubpUkAhoDbWylm6yLNlBRSD36Kc5VWh9RXsjI6NzBhaa1pCuMNwHs3FvBBgnByJA8b5PuS_GClfMmscAn6BbDkRrsbnmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3H6YVwj1gXEIJP3GBpVqgQ0yuRa9XMjz_k4qsquMkj8qQD4-f3PCqaD0sVEX9cqL-uBHnELpJpx7Pjj-A20seNZ2Au5PUxIHdDAbRtU1aBLGKNKnfsSxLngBYHgPAVUhLJU1ZZRr6RvRfAlcT5cpf5O-WA2xsmpqwnV702J85Qv_gK1naVpB1-cSC0G47VMWdy32NtNeTbMr4nVSuMoqF_K-IoYo_oeUoLWt4zUHgRf0VTEBXxsEEjdnRRSi2pLsPddOFvkyes6LuDt3j0_Tu4InXG9OeMMbL3rXh66vQ_8VWkX8M4goS1PTqkNpmoi6NHzaJYnQ7bFkO3G2T3EBmHngyaoGuXOMT4r654fD5UCOj4dquOPrcUAGp8fzMuD-X32hy6ANgifjk8hYoDjV6cxOCBTNTxhvwA"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=dZK7btswFIZ3PsWJvDoEJdmWU4BDgQ5Z2gwpUHSkxCOLMEOqPBQc-2WyFOicJV061cl7FbrYDXqZBBE8H39-P2dw4xCoQodziE1ABKvcplMbpDdQdsZq2JnYwOVlvw4xgA-nH42cBUQLq4W4z1cCCr4kKDdyJjAtshW0niIGmQ9MkjHMNTJWmVBZhI31JUKeiXm6FFAIqI21cpYu8mxZAcXgtyhneVVofQU7o2MjM4bWmpYQ7jCcR3MxLwQYJ0figHG-v9a_GClfMmscAn6BbDkRrsbvmfHfySl7axzk_XAmoJiC1_Va5ZpFvI_QmCFdtsoguUZrfQJkDijzNezQbJooC3G6MK4R6wJikMl7DI0qVQIaZXKt-rmR53wcVWVXGST-VBn8_P5nadNB6WKir2uVl_VAj7gFUs04dvxx_Aba2PEs7IXcHiakDmjgtg2qatAljFGlzn0J4lzwgkBwngIqQlmqasuoV9K3IviSOB9eQv8kfDAb4-TU1YTq96bEecoXf4HaztK0gy9OpBaD8VqmLO5b7O2mPBvm18RqpXEU1C9lfEWMUX0PKUHrW0ZqD4KvaCriAj42CKTuTgqpRbUl2PsunC3y5HUdF_B2754fJ3eEzrjenHEGtt51Lw_d3gf-qrQLeGeQ0JYnp9QGUzUR9Oh5NMuTIdtiyHbj7B5ig7DzQRNUjXLnGJ-Vdc-Ph0oBHZ8O1fHH1mIAjc8P5uXB_D77QxdAG4RPx6cQMcDxq9MYHJCpGp6wXw"><img src="https://muskec06.github.io/tinyreel/media/edits/greeting-spin-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=bVJBbtswELzrFQP7kgAKQVISrQTQqb0WhdF-gLZWlmDGtLmUZff1BeVUAYJeBHBmNDO72DW-22jB0Yf7G3Y2MA7BTzliT9gRR1xGGyIFuOHQR8Z4fnAnG4KNPuAwXIkf0Pi-oyDw9Mu-nx2htdGK5ywQOZhS3gojUTN2h2YtW6XUBmfPkUJjsizSLSIO0RGMzCuN1c_QUmCcKSwVnvjT-HkFHv5QoyUmStUaIyW6wblmTYbaroA97XsfGo42xGzf2xBxQS3zjURZy5su5WNgJXSuRJkrscm1KOHsjhw3W5Vvdb4t8m2Jq3UjcaOEPiZp-myOSXzMzjb2sCH4CasfalNBmQrfoI2EKqscRS2hVJ2jNBVe6xU4Bn-kZl3su-7VYhra2DcareW-Mbl5zHDyJ8qyzrb0sRXJQkhhOGuDnXB5sbeBIYWe4Zoz3ltHuLwopKcQSpSJF2phdBp0ZuovTAElDAuhhf7ClNBCzsy_f-ZKl5erQkpIbhtewBRRz3L1CRbQc64W1SeYjJOySMq9dz7MacXco2R8bGehrv_hZq_H5ss5oUyLyNjeIUXFywkdAk2gK4X7ckmxHxh3skGsZn3yxup3T-j8GGK_CFs_7hy18313Q-CYw0bEyePsh1Oc5Yi9H9me2mTW3R5m-354J1y9a6Qw2V8"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-before.jpg" width="200" alt="data-q5: before"></a><br>[`data-story.reel`](../evals/edit-bases/data-story.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQEYgqQelgvo1F6Lwmh_gLZWFmFFtLm05fTrC9GBUqS9EOA8dmfJXeObjRYcfXj7gr0NjGPwk0DsCXviiMvVhkgBgzv2kXE9P7jRhmCjDzi6G_EDur7uKUg8_bSv54HQ2mjlcxaIBlSFuueVQs3YH5u1arXWG5w9RwpNlWWR7hHRxYFQKVEarH6ElgLjTGGJ8MQfhZ9XYPebGqMw0RytqZRC54ahWVNFbZfDjofeh4ajDTE79DZEXFArsVEoanU3hXoMrKURWhZCy40wshBGbjHYPQ3c7LTYGbHLxa4QuxI3O1yJGy3NaXbMx-Y0e-Zje8rONvawIfgJq-96U0JXJb7CVAq6KAXyWkHrWqCoSmzrFTgGf6JmnR-6bmsxuTb2jUFruW8qUT3mGf1IWdbZlt5fSLGUSlactcFOuLzYu2MoaRJcc8YHOxAuLxrzVUoti5mXemHMPHRi6k9MDi0rltJI84kpYKRKzGdPCSMLljJfPCns5eWmoROj5YYXcG5ep0L6A8xhUiIjyw9wblmnwn8pS-RJmc_KNXYlHGP00z8rK8AeLiLa0_uG9u7Ypz3ODn7wIUXP07gF4_0TFur2Hy5leHxwkUIU83tnbN-gZMnL1h4DTaAbhbdleWPvGG9kg1wl_Vwbq189oXNd7BfdmeyJWtiIOHmcvRsjRjcSYu-vbMd29nf3h__Qu1fCzQ-NklX2Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +7 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLRjpswEHznK0bJSytxK9sYQyrx1OeqQv0CH5iAwkHidULar6_snHLVqS-WPLMzO16vd26G0eJeGIGa8Xps9qKXUlY4rxycb0y2xy_7dp4dehvsNwzTzeHVesbRr1uOMLoFbYl5Oo6BcT3DcgQxTsfRcaAsuHtAmMLsYEReKux--t55xtl5XK7WB-fxhT-afN2Bpz-uUQKbi7aNEQLDNM_N3hnXDwXs0o2rbzhYH7JutD7gglrklYCuxV1p8cgoSeWSdC6pyhXpXNEBs311MzetzFuVt0Xe6rwtcbPz1XEjSZ2iIh7VKWricThlZxtGWO_XDbsfsiohTYnvyghIXUILASkNdFXhoHbg4NeTa_ZFNwwHi23qw9go9JbHxuTm8ZhlXVyWDbZ37-MRTCTIcNZ7u-HyYu8TQ5BKcM0Zd3Z2uLxIxCuRJB15kk9GxRcnpv7EFJBkmEiR-sRoKBKJ-awpoUgzUfHUpLCXl5uETIykip9gbF4nI_kBFlApkaLyA4wt62T8T2WJIlUWsbJb59WnCEWKrRnvw3xSt_9wyevxSzqZ6Ti3jO1vCCr5uXp-ZYdpgbPdCL52nWOOi_2-jrRLkmiPXfvY-dn12KYwImwrzuu0BCzT4hDG9cp26bEm6ygd7g9pN05vDrd1bgSZ7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +9 −7 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVPLjtswELv7K4jksgtoB5L8iFPAp_ZaFEH7A0o8jo14o0SjvPr1hZXCWyx6ESCSQ3FG0hLfXHSQ6MPjC7YuCPbB3xRiz9iyRJwvLkQOGId9HwWX05M7uhBc9AH74cryhC7vWw6El5_u_TQyWhcdvWaBeURV6HteadSC7b5Z6tYYs8LJS-TQVFkW-R4RhzgyKq1Ki8WP0HIQnDjMEV7kw_h1ARl-c2M1bjxFayqt0Q3j2Cy54rbL4Y673odGogsx2_UuRJxRa7XSKGp9t4V-NmzIKkOFMrRSlgplaY3RbXmUZmPUxqpNrjaF2pS4uvHC0hiyh6liWlaHqWZa1ofs5GIPF4K_YfHdrEqYqsRX2ErDFKVCXmsYUysUVYl1vYDE4A_cLPNd160dbkMb-8aiddI3laqe_Rz9kbOscy3_nZAWIk2VZG1wN5zf3H0QaLIJriWTnRsZ5zeDaUtkqJh4MjNjp6YTU39ichiqhMiS_cQUsKQT87mmhKVCiPK5JoU9v10NTGIMrWQGp8PrZGQ-wBw2JbJUfoDTkXUy_kdZIk_KfFLu_OhDCpen2IXg7zBn6vofLnk9L6pIZsU0t0zcA5pKmV_fPvANfOXwmB9h7AfBg12gRdJP3lj86hmdv4TYz8LWX7Yjt-lrdEOQqOAi4s3j5IdjTHLE3l_EHdvJrLs_zXb98M64-rHRVGV_AA"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQGYBUk9rATQqb0WhdH-AG2tLMGKaJO0ZffrC9KBUgS9ENC8OLviGt9NMPDBuvsbdsZ5HJydBULP2LEPOF-MC-wwDoc-eFxOD24yzplgHQ7Dlf0Durzv2BGefpn308hoTTD0nDnmEVUhb3klUXvsDs1atkqpDU7WB3ZNlWWBbwFhCCOjkqLUWP10LTuPE7ulwpP_DH5ewQ9_uNESM8dqTSUlumEcmzVX3HY5zLTvrWt8MC5k-964gDNqKTYSRS1vupCPgRVpoagQijZCUyE0vWI0Ox59s1Viq8U2F9tCbEtczXhh3yjSx-iIx-YYPfF4PWYnE3oY5-yM1Q-1KaGqEt-gKwlVlAJ5LaFULVAqjbpewQdnj9ys833XvRrMQxv6RqM1vm8qUT3mmezEWdaZlj82JD2RpMpnrTMzzi_mNnhI0gmufeb3ZmScXxTiJ5GiIvKkFkbHoRNTf2FyKKo8kSb9hSmgSSbmq6eEpsIT5YsnlT2_XBVUYhRt_ALGy-sUpD7BHDo10lR-gvHKOgX_oyyRJ2UelXs7Wpcq5Kl24fGxzIW6_odLWY8fVaSwIu4t8-YOSaVfXt_B8Qy-srsvjzD0g8edjaNV0sdsrH73jG7oQr_oHJt9zy3CbHGywxQwDRMj9PbizdRGd3d7uPf98M642rGRVGV_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/data-q5-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +7 −5 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
- say 3.6s "The fourth quarter doubled the first, at two point four thousand."
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
+ # Q5 is now the best quarter, so it takes the highlight
+ color q-5 3.6s..4s #3cff9a
+ color q-v5 3.6s..4s #3cff9a
+ say 3.6s "The fifth quarter peaked at two point nine thousand."

GPT-6.2 Sol
- # Data story: bars grow, the best quarter lights up, the narrator gives the number. (Sample data.)
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
- path arrow "M175 165 C 260 145, 380 118, 465 98" stroke=#3cff9a width=2 dash=6,6 fill=none
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
- say 0.5s "Orders grew every quarter this year."
- say 3.6s "The fourth quarter doubled the first, at two point four thousand."
+ # Sample data: five bars grow, then Q5 lights up as the highest.
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ path arrow "M175 165 C260 145 400 116 477 92" stroke=#3cff9a width=2 dash=6,6 fill=none
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
+ color q-5 3.6s..4s #3cff9a
+ color q-v5 3.6s..4s #3cff9a
+ say 0.5s "Orders rose in each successive quarter."
+ say 3.6s "Q five led with two point nine thousand orders."

Gemini 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s

Qwen 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k
- path arrow "M175 165 C 260 145, 380 118, 465 98" stroke=#3cff9a width=2 dash=6,6 fill=none
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
- say 3.6s "The fourth quarter doubled the first, at two point four thousand."
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k
+ path arrow "M175 165 C 260 145, 380 118, 512 88" stroke=#3cff9a width=2 dash=6,6 fill=none
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
+ color q-5 3.6s..4s #3cff9a
+ color q-v5 3.6s..4s #3cff9a
+ say 3.6s "The fifth quarter reached two point nine thousand."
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjBMqceixp176Ao4ZAgprU49J0j59ZZtkd6MeemQ039_M4D18N87SV9Dg8deKFCB4fcWZYPDuDTQso7MIwUEYEXod9EkTgrY9nLS5lDBZkBzmySKxwiPOoCS_14rDkeB07vYcq4NQsDgK6DvJZFEEvAcIU5gRasFLKWH3w-LDQQlo-6iItt8BTX-wExxuOJ3H0CnOYZjmudvjEXE4FB5NgFlbBMnLVkGj-L0SHHxXya2zkqKqdTEZZ7c4Fedl1ShYCX1WkBIoeHfBbn8UWg8DTLaLtBmmlwWEyKBM8T8oiyEFjCgzu7XPqEY8UebQCtSvWhPIDUXor_-wODS6PbyLmcmbGeE8uxs0MiPrR_raDEOrwS0dZ0J8lupPz_7nal-1NvyL1nIJUDUZqjalYegrpTKzuyRmoQSYEc1lo-WvtLepD2MnWJOPYj7NaWJCHWGnT24NEJf5RtshPHd6HHR9Gopi0D1up8SJMc4ayrV0EpyJVFRUkNHRdtxdqZeltBhKvUxlfwLOZOo6EnDGKkBN2MXrBgr6fEYfJ5dZU2x2JMYq1lLx5q6PWkuM1awlCK6rW17yTDNZt4aMTeupU6OkDyWZ5GXEVozxd1KZ3DfRV3Ddl3-zxsYmOVIbPieNC0haitWvuYre69vHjoefOH6VVFWcWUHDPUWD2-gcjXB1c8dZk-oprJknc0mfkQpoNQaJCtK_01Rh9w2CXoDQ9vTxjRm9W89jelPyj7E9MPne2S4xyOh89_Pzu0M39FSmBygBjEe0sC69DkhsV_wF"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-before.jpg" width="200" alt="flow-latency: before"></a><br>[`request-flow.reel`](../evals/edit-bases/request-flow.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsPc4Tvxln6Cho8_lqRAgSvrzgTDN69gYZldBYhOAgjQq-D7jQhaNtDp80lh8mC5DBPFollHnEGJfm9VBxqgu7cHjkWJ6FgcRTQt5LJLAt4DxCmMCOUgudSwuGHxYeDHND2myLa_gA0_cFWcLjhdB5DqziHYZrn9og14nDKPJoAs7YIkueNgkrxeyE4-LaQe2chRVHqbDLO7nEKzvOiUrAS-qQgJVDw7oLtsRZaDwNMtt1oE0wvCwiRQInif1AWQwy4oczs1j6hKvFEmVMjUL9qTSB3FKG__sPiUOnm9C5mJm9mhPPsblDJhCwf6UszDI0Gt7ScCfFZqu-e_c-nfdXa8S9ayyVAUSWo2pWGoS-USszuEpmFEmBGNJedlr_S3qY-jK1gVVqKuZvjxISq4aA7twaoObzRvgfPJ60HXXZDlg26x32TODHGWUWpFjeCMxGLijIyenO9PV2ulyW3GHK9THnfAWcydtUEnLECUBO223IDBX0-o98Gl1hjalYTYwVrKHtz10etIcZK1hAE15YNz3mimaxbQ8LG1yljo6QPJRnl5YYtGOPvpDK6rzZfwbVf_s26NVbRkdrxKek2_6ilWPmaK-u9vn3sePjZpq-iqtpmltFwj9HgNjpHI1zd3HJWxXoMa-bJXOLnRgW0GoNEGenfcapw-AZBL0Boe_p4Ykbv1vMYT0r6L_b7ktadHSKD3Jwffn4-O3RDT3m8PxFgPKKFdel1QGKH7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsP4xFnUJLfS8WhJujO7ZFjcRIKFkcBfSuZzI7w3ThLX0GDx18rUoDg9RVngsG7N9CwjM4iBAdhROh10J0mBG176LS55DBZkBzmySKxLAt4DxCmMCOUgudSwuGHxQd3Dmj7jQttfwCa_mArONxwOo-hVZzDMM1ze8QacThlHk2AWVsEyfNGQaX4vRAcfFvIvbOQoih1Nhlnd6MF53lRKVgJfVKQEih4d8H2WAuthwEm2260CaaXBYRIoETxPyiLIQbcUGZ2a59QlXiizKkRqF-1JpA7itBf_2FxqHRzehczkzczwnl2N6hkQpaP9KUZhkaDW1rOhPgs1XfP_uejvWrt-Bet5RKgqBJU7UrD0BdKJWZ3icxCCTAjmstOy19pb1MfxlawKi3F3M1xYkLVcNCdWwPUHN5o34Pnk9aDLrshywbd475JnBjjrKJUixvBmYhFRRkZvbneni7Xy5JbDLleprzvgDMZu2oCzlgBqAnbbW2Bgj6f0W-DS6wxNauJsYI1lL2566PWEGMlawiCa8uG5zzRTNatIWHj65SxUdKHkozycsMWjPF3UhndV5uv4Nov_2bdGqvoSO34lHSbf9RSrHzNlfVe3z52PPxs01dRVW0zy2i4x2hwG52jEa5ubjmrYj2GNfNkLvFzowJajUGijPTvOFU4fIOgFyC0PX08HqN363mMxyL9F_vlSOvODpFBbs4PPz8fFLqhpzxelggwHtHCuvQ6ILFD9hc"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsPc4Tvxln6Cho8_lqRAgSvrzgTDN69gYZldBYhOAgjQq-D7jQhaNtDp80lh8mC5DBPFollHnEGJfm9VBxqgu7cHjkWJ6FgcRTQt5LJLAt4DxCmMCOUgudSwuGHxYeDHND2myLa_gA0_cFWcLjhdB5DqziHYZrn9og14nDKPJoAs7YIkueNgkrxeyE4-LaQe2chRVHqbDLO7nEKzvOiUrAS-qQgJVDw7oLtsRZaDwNMtt1oE0wvCwiRQInif1AWQwy4oczs1j6hKvFEmVMjUL9qTSB3FKG__sPiUOnm9C5mJm9mhPPsblDJhCwf6UszDI0Gt7ScCfFZqu-e_c-nfdXa8S9ayyVAUSWo2pWGoS-USszuEpmFEmBGNJedlr_S3qY-jK1gVVqKuZvjxISq4aA7twaoObzRvgfPJ60HXXZDlg26x32TODHGWUWpFjeCMxGLijIyenO9PV2ulyW3GHK9THnfAWcydtUEnLECUBO223IDBX0-o98Gl1hjalYTYwVrKHtz10etIcZK1hAE15YNz3mimaxbQ8LG1yljo6QPJRnl5YYtGOPvpDK6rzZfwbVf_s26NVbRkdrxKek2_6ilWPmaK-u9vn3sePjZpq-iqtpmltFwj9HgNjpHI1zd3HJWxXoMa-bJXOLnRgW0GoNEGenfcapw-AZBL0Boe_p4Ykbv1vMYT0r6L_b7ktadHSKD3Jwffn4-O3RDT3m8PxFgPKKFdel1QGKH7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjAOVOPTYUy99AWOGgMLa1GOStE9fYZPsbtRDj4zm-xsPc4Tvxln6Cho8_lqRAgSvrzgTDN69gYZldBYhOAgjQq-D7jQhaNtDp80lh8mC5DBPFollHnEGJfm9VBxqgu7cHjkWJ6FgcRTQt5LJLAt4DxCmMCOUgudSwuGHxYeDHND2myLa_gA0_cFWcLjhdB5DqziHYZrn9og14nDKPJoAs7YIkueNgkrxeyE4-LaQe2chRVHqbDLO7nEKzvOiUrAS-qQgJVDw7oLtsRZaDwNMtt1oE0wvCwiRQInif1AWQwy4oczs1j6hKvFEmVMjUL9qTSB3FKG__sPiUOnm9C5mJm9mhPPsblDJhCwf6UszDI0Gt7ScCfFZqu-e_c-nfdXa8S9ayyVAUSWo2pWGoS-USszuEpmFEmBGNJedlr_S3qY-jK1gVVqKuZvjxISq4aA7twaoObzRvgfPJ60HXXZDlg26x32TODHGWUWpFjeCMxGLijIyenO9PV2ulyW3GHK9THnfAWcydtUEnLECUBO223IDBX0-o98Gl1hjalYTYwVrKHtz10etIcZK1hAE15YNz3mimaxbQ8LG1yljo6QPJRnl5YYtGOPvpDK6rzZfwbVf_s26NVbRkdrxKek2_6ilWPmaK-u9vn3sePjZpq-iqtpmltFwj9HgNjpHI1zd3HJWxXoMa-bJXOLnRgW0GoNEGenfcapw-AZBL0Boe_p4Ykbv1vMYT0r6L_b7ktadHSKD3Jwffn4-O3RDT3m8PxFgPKKFdel1QGKH7C8"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-latency-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text lbl 320,268 "about 120 ms" size=14 fill=#8fa3bf
+ text lbl 320,268 "about 80 ms" size=14 fill=#8fa3bf

GPT-6.2 Sol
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjBMqceixp176Ao4ZAgprU49J0j59ZZtkd6MeemQ039_M4D18N87SV9Dg8deKFCB4fcWZYPDuDTQso7MIwUEYEXod9EkTgrY9nLS5lDBZkBzmySKxwiPOoCS_14rDkeB07vYcq4NQsDgK6DvJZFEEvAcIU5gRasFLKWH3w-LDQQlo-6iItt8BTX-wExxuOJ3H0CnOYZjmudvjEXE4FB5NgFlbBMnLVkGj-L0SHHxXya2zkqKqdTEZZ7c4Fedl1ShYCX1WkBIoeHfBbn8UWg8DTLaLtBmmlwWEyKBM8T8oiyEFjCgzu7XPqEY8UebQCtSvWhPIDUXor_-wODS6PbyLmcmbGeE8uxs0MiPrR_raDEOrwS0dZ0J8lupPz_7nal-1NvyL1nIJUDUZqjalYegrpTKzuyRmoQSYEc1lo-WvtLepD2MnWJOPYj7NaWJCHWGnT24NEJf5RtshPHd6HHR9Gopi0D1up8SJMc4ayrV0EpyJVFRUkNHRdtxdqZeltBhKvUxlfwLOZOo6EnDGKkBN2MXrBgr6fEYfJ5dZU2x2JMYq1lLx5q6PWkuM1awlCK6rW17yTDNZt4aMTeupU6OkDyWZ5GXEVozxd1KZ3DfRV3Ddl3-zxsYmOVIbPieNC0haitWvuYre69vHjoefOH6VVFWcWUHDPUWD2-gcjXB1c8dZk-oprJknc0mfkQpoNQaJCtK_01Rh9w2CXoDQ9vTxjRm9W89jelPyj7E9MPne2S4xyOh89_Pzu0M39FSmBygBjEe0sC69DkhsV_wF"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-before.jpg" width="200" alt="flow-voice: before"></a><br>[`request-flow.reel`](../evals/edit-bases/request-flow.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFKPkSi1jjBMqcdhjT730BRwzBBTWph6TpH36yjbZn2gPPWLN9zczzB5-GGfpO2jw-HtFChC8vuJMMHj3ChqW0VmE4CCMCL0O-qQJQdseTtpcSpgsSA7zZJFY4RFnUJLfa8WhqghO527PsToIBYujgL6TTBZFwHuAMIUZoRa8lBJ2Py0-LJSAto-SaPsd0PQXO8HhhtN5DJ3iHIZpnrs9HhGHQ-HRBJi1RZC8bBU0it8rwcF3ldwqKymqWheTcXbLU3FeVo2CldBnBSmBgncX7PZHofUwwGS7SJthellAiAzKFP-DshhSwIgys1v7jGrEG8ocWoH6WWsCuaEI_fULi0Oj28O7mJm8mRHOs7tBIzOyfqSvzTC0GtzScSbEZ6n-9Fb_NttnrQ3_pLVcAlRNhqpNaRj6SqnM7C6JWSgBZkRz2Wj5M-1t6sPYCdbkpZhPc-qYUEfY6ZNbA8RhvtK2CG8zPQ66Pg1FMeget1XixBhnDeW3tBKcifSoqCCjo-04u1IvS2kxlHqZyv4EnMlUdSTgjFWAmrCL6w0U9PmMPnYus6bY7EiMVayl4tVdH28tMVazliC4rm55yTPNZN0aMjaNp06Fkj48ySQvI7ZijL-TyuS-ib6C6759zRoLm-RIbficNA4gaSlWP-cqeq9vHysefmL7VVJVsWcFDfcUDW6jczTC1c0dZ016T2HNPJlL-oxUQKsxSFSQ_pO6CrsXCHoBQtvTxyMzereex3RU8o-xXZi872yXGGR0vvv1-fDQDT2V6QIlgPGIFtal1wFpAx4S8GWe43labY8eNAS0YQQ3gAZC42zPdsU_"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jZTNspswDIX3PIUmWZZ6jDFO6AyLu-yqm76AY0Rg4mtTyyRpn76DTe5Pposu0eg7R5KFAqIFJfm9VhwqQXA6d3uO1UEomD1FDJ1kstjDd-MdfQMNAX8tSBFi0Fe0BEPwr6BhHr1DiB7iiNDrqE-aELTr4aTNpYTJgeRgJ4fEiiLiPUKcokWoBS-lhN0Phw_tEtD1qxa6fgc0_cFOcLjhdB5jpziHYbK22-MRcTgUAU0Eqx2C5GWroFH8XgkOoavklllJUdW6mIx3W6EV52XVKFgIQ3aQEigGf8FufxRaDwNMrltlM6bnGYTIUJb4H8phTA2ulLF-6TPViDfKHFqB-tlrArlRhOH6jxKHRreHdzMzBWMRztbfoJGZrB_d12YYWg1-7jgT4rNVf3rLf3u0Z6-Nf_KaLxGqJqNqcxqGvlIqK_tLUhZKgBnRXDZZ_ix7m_o4doI1eSnsyaaJCXWEnT75JULL4ZW2PXh70uOg69NQFIPucdskToxx1lCOpY3gTKSgooKMXqten67U81w6jKWep7I_AWcyZR0JOGMVoCbs1rUFivp8xrAOLqumrtmRGKtYS8Wrvz5iLTFWs5Yg-q5uecmzzOT8EjObXqdOiZI-hGSylytbMcbfRWWqvlnrir77-m_VNbFJFamNz52u809eitXPfRV90LePGY961umr5KrWmRU03FNrcBu9pxGu3nacNSmemjV2Mpf0uUoBLcYgUUH6d5oq7F4g6hkIXU8fj8cY_HIe07HI_8V2OfK6s11SkGvlu5-fDwrdMFCZLksCTEB0sMy9jkgb-IUn8sXa9e4srscAGiK6OIIfQAOh8a5nu-Iv"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFCNypZYxxhsqcdhjT730BYwZAgprU49J0j59ZUOyu9EeesSa729mmAP8MM7Sd9Dg8feKFCB4fcGZYPDuDTQso7MIwUEYEXoddKcJQdseOm3OBUwWJId5skgs84gzKMlvleJwJOhO7YFj-SIULI4C-lYymWUBbwHCFGaESvBCSsh_Wrw7KABtHxXR9jnQ9BdbweGK02kMreIchmme2wMeEYeXzKMJMGuLIHnRKKgVv5WCg29LuVeWUpSVzibj7B6n5LwoawUrod8UpAQK3p2xPRyF1sMAk20j7QbTywJCbKCN4n9QFkMKGFFmdmu_oWrxQJmXRqB-1ppA7ihCf_nC4lDr5uVdzEzezAin2V2hlhuyuqevzDA0GtzScibEZ6m-e9Q_RvusteOftJZzgLLeoGpXGoa-VGpjdufELJQAM6I577T8mfY69WFsBau3pZi7OXVMqCPkunNrgDjMN9oX4THT46CrbsiyQfe4rxInxjiraXtLK8GZSI-KMjI62o6zK_SyFBZDoZep6DvgTKaqIwFnrATUhG3cbqCgTyf0sXMba4rNjsRYyRrK3tzl_tYQYxVrCIJrq4YXfKOZrFvDhk3jqVKhpA9PMsnLiC0Z4--kMrmvo6_g2m9fs8bCOjlSO35LGgeQtBSrnnNlvdfXjxV3P7H9Kqmq2LOMhluKBtfRORrh4uaWszq9p7Bmnsw5fUYqoNUYJMpI_0ldhfwVgl6A0Pb08caM3q2nMd2U7cfYD8y27yxPDDI6z399vjt0RU9FOkAJYDyihXXpdUDagTEC5K_zHK_Tanv0oCGgDSO4ATQQGmd7lmf_AA"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −0 · 1 warning | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVTNjpswEL7zFCNypZYxxgmVOOyxp176AsYMAYW1qcckaZ--siH7E-2hR6z5_maGOcAP4yx9Bw0ef69IAYLXV5wJBu9eQcMyOosQHIQRoddBd5oQtO2h0-ZSwGRBcpgni8QyjziDkvxeKQ5lSdCd2wPH8igULI4C-lYymWUB7wHCFGaESvBCSsh_WnxYKABtHyXR9jnQ9BdbweGG03kMreIchmme2wOeEIdj5tEEmLVFkLxoFNSK30vBwbel3CtLKcpKZ5Nxds9Tcl6UtYKV0G8KUgIF7y7YHk5C62GAybaRdoPpZQEhNtBG8T8oiyEFjCgzu7XfULV4Q5ljI1A_a00gdxShv35hcah1c3wXM5M3M8J5djeo5YasHukrMwyNBre0nAnxWarv3urfZvusteOftJZLgLLeoGpXGoa-VGpjdpfELJQAM6K57LT8mfY29WFsBau3pZi7OXVMqBPkunNrgDjMV9oX4W2mp0FX3ZBlg-5xXyVOjHFW0_aWVoIzkR4VZWR0tB1nV-hlKSyGQi9T0XfAmUxVJwLOWAmoCdu43kBBn8_oY-c21hSbnYixkjWUvbrr460hxirWEATXVg0v-EYzWbeGDZvGU6VCSR-eZJKXEVsyxt9JZXJfR1_Btd--Zo2FdXKkdvyWNA4gaSlWPefKeq9vHysefmL7VVJVsWcZDfcUDW6jczTC1c0tZ3V6T2HNPJlL-oxUQKsxSJSR_pO6CvkLBL0Aoe3p45EZvVvPYzoq24-xX5ht31meGGR0nv_6fHjohp6KdIESwHhEC-vS64C0A4-xF_nLPMfztNoePWgIaMMIbgANhMbZnuXZPw"><img src="https://muskec06.github.io/tinyreel/media/edits/flow-voice-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- reel 640x360 8s bg=#0e1726 poster=4.4
+ reel 640x360 11s bg=#0e1726 poster=4.4
+ say 7.3s "All in under a tenth of a second."

GPT-6.2 Sol
- reel 640x360 8s bg=#0e1726 poster=4.4
- text lbl 320,268 "about 120 ms" size=14 fill=#8fa3bf
+ reel 640x360 12s bg=#0e1726 poster=4.4
+ text lbl 320,268 "about 90 ms" size=14 fill=#8fa3bf
+ say +0.3s "All in under a tenth of a second."

Gemini 3.8 Flash
+ say 6.2s "All in under a tenth of a second."

Qwen 3.8 Flash
- reel 640x360 8s bg=#0e1726 poster=4.4
+ reel 640x360 11s bg=#0e1726 poster=4.4
+ say 7.6s "All in under a tenth of a second."
```

</details>

### ohm-slow

> Make the three electrons travel twice as slowly (their moves take twice as long).

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SkIcxhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-before.jpg" width="200" alt="ohm-slow: before"></a><br>[`ohms-law.reel`](../evals/edit-bases/ohms-law.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva4znDOeeMZKXU4DU9VZxi79Bfdxe0LxmjWI3z0nacNNkFPpxWLdQi7TsIDMoOB-UxWnF0UN5JPRUYDtbKxcN5Yb2DN5i0ORbws8Rk7M1BC2ixjI5kmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMqotZZGbl4DFIrYGyYkVQqPiJU9iu3i6fWF9WdbK-6oMDyoYW5Y4hf7t5Ltuz592950owQWkqu9WiB0raFmXLkV-dW2XPW023QSzDbGwnlzFZtL0Z78B2tNi3KCk9sfqBxbS5NB8rHcJ82C7NR5cUl_HkYOm4ZL__Gcm_ZjhNO9HsX59hbNHGFsNS2xr5P691GCWzECYtIUug3NMiWOUboxmGdpruGQyoy1cZFVAHjf0zRvSmoreG0TT-T6-Ye1imxRGpJbZvkV-hwyf8-B_n5ir6fOtT_GTZJEaJLenUEUIJd1l4brAFmJLKEcIIcxt3CyHhAT6DW94eg1uaSPtYYIsIYRGuz9elPCS4esCOIiwqV2cwLAOoEkjae5i9DFdP4Btz-0SEk9ZhsuamowWFNx0PpxROdlotUthzDfuLmurlmkseq2hRP65aD9rJzV0Tx7F3WKVVZuxosL8R2J8I1W8JaS4pbrUjpA5rSGAKUxOXxsMa3CC0fALXDpRwQspkvBfDtyxz4g40_JW_Ry-8l_YO68HN0hG8D-tVzhu7fXEkjwVhLMj_neX969nPwsc3s4Ny8eV8a7QX1xKjulWjHNHfRTgJiWWQQWs6RXdYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +3 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTR2P5u0dVmmVGTsa5G8F7E8F1W8Lki8pbrUjpA5rSGAKUxO7eFiDG4SWT-DagRJOSJmE92L4lmVO3IGGv_L36IX30t5hPbhZOoL3Yb3KeWO3L47ksSHYgvzfWd6_xP0sfHx_OygXX-G3RntxLTGqWzXKEf1dhBORWAYZuKZTVIfVrNlP"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SEk9ZhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-slow-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +3 −3 |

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
- pulse e1    5.2s..9s period=0.8s
- pulse e2    5.2s..9s period=0.8s
- pulse e3    5.2s..9s period=0.8s
+ move  e1    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e2    3.6s..6.8s from=0,0 to=60,0 ease=linear
+ move  e3    3.6s..6.8s from=0,-60 to=0,40 ease=linear
+ pulse e1    6.8s..9s period=0.8s
+ pulse e2    6.8s..9s period=0.8s
+ pulse e3    6.8s..9s period=0.8s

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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVTLbts6FNzrKwbKoosqBEVJtFxAiy4KtIuiwMVFFndHSVTElhEFko6d_sj9oP5YQVJO82oK1Bva43OGc-aMdIEPp1ULtUj7DgKDssNBeYxWHB2Ud1JPBYaDtXLxcF5Y7-ANJm2OBfwsMRl7c9ACWiyjI5mVUoPX9FRxir1Df91d0L5kjGI1zkvbcdJkmZcnD6-8lqgYLeoa-Zf55o2DFsccTn2XHeM4SnU9-45Tiklp3V1ILsdpl63Cz9DGrED-uWwoypLiY72nuGINxccA_ZfDeWu-ye6i6Xnftjiq0c9dja9GLZ01h2VMrItZZGbl4DFIrYGyYkVgqPiJU9iu3i6fWF9WdZK-6oMDyoYW5Y4hf7tpLtuz5t295kowQWlqu9WiB0raFmXLkV-dR2XPR023QSzDbGwnlzFJtL0Z78B2tNi3KCk9sfqBxOR08sdKh-AP2yV_dElxGU8Olo5L9vufsfiXh9O0E83-dQ_jiDaOGJba1sj_eW3CSJmFyGkJWQLlnhZBKt8qmmFop-m-ggF1-WpFBdSBY_-sImpTUVvDaLL_0yviHrZpcUQaie1b5Ffo8Ak__sd5uIo-3_oUP1k2iVFiSzp1hFDCXRaeLmwBpqRyhDDC3Fa7hZDwAJ_BLW-PwS1NpH1MsEWEsAjX5-tSHhJcPaiOJCwyV2cwLAOoEkjae5i9DFdP4Btz-4SkIcxhsuamowWFNx0PpxROdlotUthzD_uLnurlnkseu2hRP-5aD9rJTV0T7dg7rNIqM3Y0yN8K2J8Kqt8WJF9S3GpHSB3WkMAUpiYujYc1uEFo-QSuHSjhhJRJeC-Gb1nmxB1o-Ct_j154L-0d1oObpSN4H9arnDd2--JIHhuCLcj_neX9S9zPwsf3t4Ny8RV-a7QX1xKjulWjHNHfRTgRiWWQgWs6RXVYzZr9BA"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-before.jpg" width="200" alt="ohm-no-r: before"></a><br>[`ohms-law.reel`](../evals/edit-bases/ohms-law.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiDf4-bIaPS_kfoJGP7v-NAcMTp895uDJjAX6k3O0BPigXfAIFqOx5wJhIozWPZyMhtHL4FnmiAxUxS-l4jh6dPftDe-ElByr9YFcq1idZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTE4nfxx5RH_kIfljBMfttirItNzK7z9uxV88HMeDro_vexjDYwgkAHHkRdxU7cLqvm_G8blCApV4t6IEqtjj-KZiM3LejKwlT0Z-esfIr2lGn4EtcfLYIL9Di0_452_8tvNL_nZ-4_bLslEPhD2z3DPGmfJZ_E6wR5Gz0jMmmfR77R4npiJ8BffkvAT3XLDmZYN92ExucHXdLk02weWX6ug7UG6dS9Y8w_LbcPkKfrCPr5rUTHqMzj60vOAItlVxJe2pNfNC2l058n9wym9zbtXG4kX1krWejKddXb2d_Oixkpvt0PIofy-Q_1VQfrcg-ZKSVXnGquh4AlNu6m0-Kjrue23oFVx5cKYYE0l4p_vPWeb1E3h8lX9Ap0Mg94T15CfyDB_iJGcfrNv_eJZvhGgL8t8ner55w6TDdul6zH67dx-tCfqeMMyP80ADuqcNTo300lPsNV42dVjtmv0L"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +0 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiI7IQFX8UiqOo0d3397wTkjJsVofyLWK1dkNfr6sRs8LuZ-g0c-uP80Bg9Nnjzl4MmOB_uQcLQE-aBc8gsVo7LlAmAijdQ8no2H0MniWZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTJNL_jjyiP7IQ_LHCI7bbVWQabmV33_cir94OI4HXR_f9zDGwhBIAOLIi7ip2oXVfd-M43OFBCrxbkUJVLHH8U3FZuS8GVlLnoz89I6RX9OMPgNb4uSxQX6HFp_wz9_4beeX_O38xu2XZaMeCHtmuWeMM-Wz-AVgjyJnpWdMMun32j1OTEX4Cu7JeQnuuWDNywb7sJnc4Oq6XZpsgssv1dF3oNw6l6x5huW34fIV_GAfXzWpmfQYnX1oecERbKviStpTa-aFtLty5P_glN_m3KqNxYvqJWs9GU-7uno7-dFjJTfboeVR_l4g_6ug_G5B8iUlq_KMVdHxBKbc1Nt8VHTc99rQK7jy4EwxJpLwTvefs8zrJ_D4Kv-ATodA7gnryU_kGT7ESc4-WLf_8SzfCNEW5L9P9HynhkmH7Tr1mP12oz5aE_Q9YZgf54EGdE8bnBrppafYa7xs6rDaNfsX"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +0 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiDf4-bIaPS_kfoJGP7v-NAcMTp895uDJjAX6k3O0BPigXfAIFqOx5wJhIozWPZyMhtHL4FnmiAxUxS-l4jh6dPftDe-ElByr9YFcq1idZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTE4nfxx5RH_kIfljBMfttirItNzK7z9uxV88HMeDro_vexjDYwgkAHHkRdxU7cLqvm_G8blCApV4t6IEqtjj-KZiM3LejKwlT0Z-esfIr2lGn4EtcfLYIL9Di0_452_8tvNL_nZ-4_bLslEPhD2z3DPGmfJZ_E6wR5Gz0jMmmfR77R4npiJ8BffkvAT3XLDmZYN92ExucHXdLk02weWX6ug7UG6dS9Y8w_LbcPkKfrCPr5rUTHqMzj60vOAItlVxJe2pNfNC2l058n9wym9zbtXG4kX1krWejKddXb2d_Oixkpvt0PIofy-Q_1VQfrcg-ZKSVXnGquh4AlNu6m0-Kjrue23oFVx5cKYYE0l4p_vPWeb1E3h8lX9Ap0Mg94T15CfyDB_iJGcfrNv_eJZvhGgL8t8ner55w6TDdul6zH67dx-tCfqeMMyP80ADuqcNTo300lPsNV42dVjtmv0L"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +0 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVSxbuQ2FOz1FQO5SBGZICmJqw2g4ooAd0UQIAhcpKOkJ0s5WhRIrnedH8kH5ccCilrf2b5zgGzD1ejN43DeiDf4-bIaPS_kfoJGP7v-NAcMTp895uDJjAX6k3O0BPigXfAIFqOx5wJhIozWPZyMhtHL4FnmiAxUxS-l4jh6dPftDe-ElByr9YFcq1idZYEuAWEOhlBKXlQV8l-nhx88jD7n8PNf1EqFM833U2gV5xhnY9obUjSMh2zVYYKxdgXyX0TNIQTHx-rIcSdrjo8R-iOHD85-pvam7lTXNDjPQ5jaCn_aeWmdPS1D6rrYhTJHfUBPxgCilEXsUKqL4nBttW8-yk6UVZK-mpMHRM0LcZDIf9w1i-aq-fCsudRSc55oj0Z3gOBNIRqF_O56VPn2qGk36KWfrGtpGZJE19nhCfLAi2MDwflFVl9JTE4nfxx5RH_kIfljBMfttirItNzK7z9uxV88HMeDro_vexjDYwgkAHHkRdxU7cLqvm_G8blCApV4t6IEqtjj-KZiM3LejKwlT0Z-esfIr2lGn4EtcfLYIL9Di0_452_8tvNL_nZ-4_bLslEPhD2z3DPGmfJZ_E6wR5Gz0jMmmfR77R4npiJ8BffkvAT3XLDmZYN92ExucHXdLk02weWX6ug7UG6dS9Y8w_LbcPkKfrCPr5rUTHqMzj60vOAItlVxJe2pNfNC2l058n9wym9zbtXG4kX1krWejKddXb2d_Oixkpvt0PIofy-Q_1VQfrcg-ZKSVXnGquh4AlNu6m0-Kjrue23oFVx5cKYYE0l4p_vPWeb1E3h8lX9Ap0Mg94T15CfyDB_iJGcfrNv_eJZvhGgL8t8ner55w6TDdul6zH67dx-tCfqeMMyP80ADuqcNTo300lPsNV42dVjtmv0L"><img src="https://muskec06.github.io/tinyreel/media/edits/ohm-no-r-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +0 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59
- fade  rlab  2.6s..3s

GPT-6.2 Sol
- text rlab  320,84 "R" size=22 weight=600 fill=#ff7a59
- fade  rlab  2.6s..3s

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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXbARQgmdNiDxPsvoCmqLEwMimQdMbZV-0b9mULSpQnkx3sxCeZ6q6q7q4W7_DVu_6iI3pzdh-hENVcQcGP8zyZ9BSdCpHhfhr1E4K72B7K9rDKexVHZzFaPV1607PCGzOhlfxatxw7JgOOj92dMYMYWswuROM7yQjhcux65Z-KwhsdMZ-cNQA1vCIOkfI5h--IMIzT1N0JIRqh1-CgvTEW1OyrWkKQvNKO4Dshc_Cw_IporhFqngGgJl61hPJPY4PzoUQY_zKdqPFsxsdT7Hacv8Gkle8FQO2-2rUQXF5lC9_tNx4xyOGw8mihEg_t9tWhQfnFjZPx8M6dN66NoDm2ctdAWX1yvgtR-bhBHDcIIQglCSbxz9_374p9jXVTTqtyUfN3pNNNupAHlF8v5xmff102vchuW5T-Yu1oH_9PtTqY5i3Vx2gXqHZfUbOqrmWa7C5n0rHV22SP0U55srQTKP-4WOiT0U8bM23M7Y05O0OPXk8mO3xFaHe4mW1lgZs7zupmix5G-2g8JPGqTi2Vr2ewRFOzFrJsTCpEVuLAIQRdZfKz-MllSyFL8LTKEA3Kz9MEQQirVfHw-1aQeMPfWs0CgCBeCeIoBcPDbCziySTvb6nNf3vxowStZgLQJJQ9R0kMD9akL8GvA9QZgKhFWTP8ZkNUNkLZ8Gz8-zjFoHqD7VPAA2OctaE4u28_n-4DBu_OHa9qnrNyG1IGY2LLyiMTjAJjxOiWxxFd90FwXn1oaxgVTDdad4kvaKkda5YM-TTbZdXARQBnjBfh5J5v74jVoQhavZgrnSSUfQqnRcVrOGLNEnAIEAlPu8n52ybk7CYgu_LTXdrcXmSQbLQUVSfute5Xp_JWNcmX-tK00rsUsd8qzP265f0gKG95s7SyWQSta_xpW8oiqO9pAjKgvE97CPPN-O_ZxxhXT86TspGVRRiua3nQ6VpZ_9eMB4SL1iaEFa5OfSmzF6vl2lmcvXgKY4Cz-T5gZfEv"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-before.jpg" width="200" alt="tap-rename: before"></a><br>[`app-tap.reel`](../evals/edit-bases/app-tap.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1dQdHr3rLzqiN2f3BxSimiso-HGeJ5OeolMhMtxPo35GcBfbQ9keVnmv4ugsRqunS296VnhjJrSSX-uWY8dkwPGpuzNmEEOL2YVofCcZIVyOXa_8c1F4oyPmk7MGoIZXxCFSPufwHRGGcZq6OyFEI_QaHLQ3xoKafVVLCJJX2hF8J2QOHpZfEc01Qs0zANTEq5ZQPk7KRuiT0c8lwvjDdKLGixmfTrHbcf4Om1a-FwC1-2rXQnB5lS18t9-4xCCHw8qlhUpctNtXhwbln26cjId37rxxbQTNsZW7Bsrqk_NdiMrHDeK4QQhBKEkwiX_-vv9Q7Fusm3JalYuafyCdbtKFPKB8vJxnfPl92fQqu21R-ou1o336P9XqYJr3VB-jXaDafUXNqrqWabq7nEnHVm_TPUY75enSTqC8T4OFdS8bM23M7Y05u0OPXk8mu3xFaHe4GW5lgZs7zupmix5G-2Q8JPGqTi2Vb2ewRFOzFrJsTSpEVuLAIQRdZfK0-MVlSyFL8LTKEA3KL9MEQQjGBucDHv7aChLveFyrWQAQxCtBHKVgeJiNRTyZ5P8ttflvL36WoNVMAJqEsucoieHBmnQb_D5AnQGIWpQ1w1cbYlo4ZcOL8R_jFIPqDbbrgAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc7qEWVmE4bqWB50-Lev_mvGAcNHahLDC1akvZfZitXx6FmcvnsIY4Gz-JrCy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1aI3ZkIr-bVuOXZMBhyfujtjBjG0mF2IxneSEcLl2PXKPxd3ePSuv-iI3pzdH1CIaq6g4Md5nkx6ik6FyHA_jfoZwV1sD2V7WOW9iqOzGK2eLr3pWVF4oyPmk7MGoIZXxCGSGs7hOyIM4zR1d0KIRug1OGhvjAU1-6qWECSvtCP4TsgcPCy_IpprhJpnAKiJVy2hfJyUjdAno59LhPGH6USNFzM-nWK34_wdNq18LwBq99WuheDyKlv4br9xiUEOh5VLC5W4aLevDg3KP904GQ_v3Hnj2giaYyt3DZTVJ-e7EJWPG8RxgxCCUJJgEv_8ff-h2LdYN-W0Khc1_0A63aQLeUD5eDnP-PL7sulVdtui9BdrR_v0f6rVwTTvqT5Gu0C1-4qaVXUt03R3OZOOrd6me4x2ytOlnUB5nwYL6142ZtqY2xtzdocevZ5MNu2K0O5wM9zKAjd3nNXNFj2M9sl4SOJVnVoq385giaZmLWRZglSIrMSBQwi6yuRp8YvLlkKW4GmVIRqUX6YJghCMDc4HPPy1FSTe8bhWswAgiFeCOErB8DAbi3gyyf9bavPfXvwsQauZADQJZc9REsODNWm5fx-gzgBELcqa4asNMS2csuHF-I9xikH1BtvngAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc_oIs7IIw3UtDzrdFOv_mvGAcNHahLDC1akvZfZitdwki7MXT2EMcDbfCaws_gU"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1dQdHr3rLzqiN2f3BxSimiso-HGeJ5OeolMhMtxPo35GcBfbQ9keVnmv4ugsRqunS296VnhjJrSSX-uWY8dkwPGpuzNmEEOL2YVofCcZIVyOXa_8c1F4oyPmk7MGoIZXxCFSPufwHRGGcZq6OyFEI_QaHLQ3xoKafVVLCJJX2hF8J2QOHpZfEc01Qs0zANTEq5ZQPk7KRuiT0c8lwvjDdKLGixmfTrHbcf4Om1a-FwC1-2rXQnB5lS18t9-4xCCHw8qlhUpctNtXhwbln26cjId37rxxbQTNsZW7Bsrqk_NdiMrHDeK4QQhBKEkwiX_-vv9Q7Fusm3JalYuafyCdbtKFPKB8vJxnfPl92fQqu21R-ou1o336P9XqYJr3VB-jXaDafUXNqrqWabq7nEnHVm_TPUY75enSTqC8T4OFdS8bM23M7Y05u0OPXk8mu3xFaHe4GW5lgZs7zupmix5G-2Q8JPGqTi2Vb2ewRFOzFrJsTSpEVuLAIQRdZfK0-MVlSyFL8LTKEA3KL9MEQQjGBucDHv7aChLveFyrWQAQxCtBHKVgeJiNRTyZ5P8ttflvL36WoNVMAJqEsucoieHBmnQb_D5AnQGIWpQ1w1cbYlo4ZcOL8R_jFIPqDbbrgAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc7qEWVmE4bqWB50-Lev_mvGAcNHahLDC1akvZfZitXx6FmcvnsIY4Gz-JrCy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBbuM4ELzrFQXlqiHIFiXbC2iA2ZwGe0i-QFNULEQmBZKeeOZV-4Z92YIS5Uxmg834JFPdVdXd1dQdHr3rLzqiN2f3BxSimiso-HGeJ5OeolMhMtxPo35GcBfbQ9keVnmv4ugsRqunS296VnhjJrSSX-uWY8dkwPGpuzNmEEOL2YVofCcZIVyOXa_8c1F4oyPmk7MGoIZXxCFSPufwHRGGcZq6OyFEI_QaHLQ3xoKafVVLCJJX2hF8J2QOHpZfEc01Qs0zANTEq5ZQPk7KRuiT0c8lwvjDdKLGixmfTrHbcf4Om1a-FwC1-2rXQnB5lS18t9-4xCCHw8qlhUpctNtXhwbln26cjId37rxxbQTNsZW7Bsrqk_NdiMrHDeK4QQhBKEkwiX_-vv9Q7Fusm3JalYuafyCdbtKFPKB8vJxnfPl92fQqu21R-ou1o336P9XqYJr3VB-jXaDafUXNqrqWabq7nEnHVm_TPUY75enSTqC8T4OFdS8bM23M7Y05u0OPXk8mu3xFaHe4GW5lgZs7zupmix5G-2Q8JPGqTi2Vb2ewRFOzFrJsTSpEVuLAIQRdZfK0-MVlSyFL8LTKEA3KL9MEQQjGBucDHv7aChLveFyrWQAQxCtBHKVgeJiNRTyZ5P8ttflvL36WoNVMAJqEsucoieHBmnQb_D5AnQGIWpQ1w1cbYlo4ZcOL8R_jFIPqDbbrgAfGOGtDcXbffj3dBwzenTte1Txn5TakDMbElpVHJhgFxojRLY8juu6T4Lz61NYwKphutO4SX9FSO9YsGfJptsuqgYsAzhgvwsm93N4Rq0MRtHo1VzpJKPsUTouKt3DEmiXgECASnnaT87dNyNlNQHbl57u0ub3IINloKapO3Gvdb07lrWqSr_WlaaV3KWK_VZj7dcv7SVDe8mZpZbMIWtf487aURVDf0wRk2HbRfDP-e_YxxtWTc7qEWVmE4bqWB50-Lev_mvGAcNHahLDC1akvZfZitXx6FmcvnsIY4Gz-JrCy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-rename-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- text app    320,62 "Sensors" size=13 weight=700 fill=#11151c
- text btnl   320,271 "Run check" size=12 weight=600 fill=#ffffff
+ text app    320,62 "Plant check" size=13 weight=700 fill=#11151c
+ text btnl   320,271 "Check now" size=12 weight=600 fill=#ffffff

GPT-6.2 Sol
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXbARQgmdNiDxPsvoCmqLEwMimQdMbZV-0b9mULSpQnkx3sxCeZ6q6q7q4W7_DVu_6iI3pzdh-hENVcQcGP8zyZ9BSdCpHhfhr1E4K72B7K9rDKexVHZzFaPV1607PCGzOhlfxatxw7JgOOj92dMYMYWswuROM7yQjhcux65Z-KwhsdMZ-cNQA1vCIOkfI5h--IMIzT1N0JIRqh1-CgvTEW1OyrWkKQvNKO4Dshc_Cw_IporhFqngGgJl61hPJPY4PzoUQY_zKdqPFsxsdT7Hacv8Gkle8FQO2-2rUQXF5lC9_tNx4xyOGw8mihEg_t9tWhQfnFjZPx8M6dN66NoDm2ctdAWX1yvgtR-bhBHDcIIQglCSbxz9_374p9jXVTTqtyUfN3pNNNupAHlF8v5xmff102vchuW5T-Yu1oH_9PtTqY5i3Vx2gXqHZfUbOqrmWa7C5n0rHV22SP0U55srQTKP-4WOiT0U8bM23M7Y05O0OPXk8mO3xFaHe4mW1lgZs7zupmix5G-2g8JPGqTi2Vr2ewRFOzFrJsTCpEVuLAIQRdZfKz-MllSyFL8LTKEA3Kz9MEQQirVfHw-1aQeMPfWs0CgCBeCeIoBcPDbCziySTvb6nNf3vxowStZgLQJJQ9R0kMD9akL8GvA9QZgKhFWTP8ZkNUNkLZ8Gz8-zjFoHqD7VPAA2OctaE4u28_n-4DBu_OHa9qnrNyG1IGY2LLyiMTjAJjxOiWxxFd90FwXn1oaxgVTDdad4kvaKkda5YM-TTbZdXARQBnjBfh5J5v74jVoQhavZgrnSSUfQqnRcVrOGLNEnAIEAlPu8n52ybk7CYgu_LTXdrcXmSQbLQUVSfute5Xp_JWNcmX-tK00rsUsd8qzP265f0gKG95s7SyWQSta_xpW8oiqO9pAjKgvE97CPPN-O_ZxxhXT86TspGVRRiua3nQ6VpZ_9eMB4SL1iaEFa5OfSmzF6vl2lmcvXgKY4Cz-T5gZfEv"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-before.jpg" width="200" alt="tap-dark: before"></a><br>[`app-tap.reel`](../evals/edit-bases/app-tap.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjtw2ELzrFQXtVSbIFiXNBJABZ09BDmskL-BQnB3BWlIgOd5xXpU35GUBJUrrdRZZz0lDdVdVd1eLd_js3XDVEYN5cr9AIaq5goIf53ky6Sk6FSLD_TTqLwjuagcoO8Aq71UcncVo9XQdzMAKb8yEVvJb3XJ0TAacHvs7bkRHLWYXovG9ZIRwPfXPzg-hKLzREfPFWQNQwyviEAmAc_ieCOdxmvo7IUQj9BoctDfGgppDVUsIkjfqCL4XMgefl18RzS1CzTMA1MSrllD-aWxwPpQI41-mFzWezfh4iX3H-RtMWvlBANQeqq6F4PImW_j-sPGIszwfVx4tVOKh7lAdG5S_unEyHt65p41rI2hOrewaKKsvzvchKh83iNMGIQShJMEk_vn7_l2xr7F25bQqFzV_Rzrt0oU8ovx8fZrx6edl04vstkXpr9aO9vH_VKujad5SfYp2gWoPFTWr6lqmyXY5k06t3iZ7inbKk6VOoPzjaqEvRn_ZmGljbnfm7Aw9ej2ZbPEVoe2wm21lgZt7zupmiz6P9tF4SOJVnVoqX89giaZmLWRZmVSIrMSRQwi6yeRn8YPLlkKW4GmVIRqUn6YJghBWq-Lh960g8Ya_tZoFAEG8EsRRCoaH2VjEi0ne31Kb__bCmLM4tzsKAWgSyoGjJIYHa9Kn4OcB6gxA1KKsGX6zISoboWx4Nv59nOKsBoPtU8ADY5y1oXhyX388PQScvXvqeVXznJXbkDIYE1tWHplgFBgjRnseR3T9B8F59aGtYVQw_WjdNb6gpXasWTLk02yXVQMXAZwxXoSLe97fEatDEbR6MVc6SSiHFE6LitdwxJol4BggEp52k_P7JuTsJiC78uNd2txBZJBstBRVJ-617lencq-a5Et9aVrpXYo4bBXmfu153wnKW94srWwWQesaf9yWsgjqW5qADCjv0x7CfDX-W_YxxtWT86RsZGURzre1POh0r6z_a8YDwlVrE8IKV6e-lNmL1XLvLM5ePIUxwNl8H7Cy-Bc"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXZCyhAdk6LPUyQvICm6LEQmRRIOuPsq_YNeVlAifJkgkEmOllUd1V1d7XpjZnQSn6tW46OyYDDY3_HjeioxexCNL6XjIo7fPRuuOiIwZzdX1CIaq6g4Md5nkz6FZ0KkeF-GvUXBHexA5QdYJX3Ko7OYrR6ugxmYEXhjY6YT84agBpeEYdIIjiH74lwHKepvxNCNEKvwUF7Yyyo2VW1hCB5pY7geyFz8HF5imiuEWqeAaAmXrWE8rOxwflQIoz_mV7UeDLj4yn2HeevMGnlBwFQu6u6FoLLq2zh-93GI47yuF95tFCJh7pdtW9Q_u3GyXh4584b10bQHFrZNVBWn5zvQ1Q-bhCHDUIIQkmCSXz___5NsS-xbsppVS5q_oZ0ukkXco_y4-U848Ofy6Zn2W2L0l-sHe3j71SrvWleU32IdoFqdxU1q-papsl2OZMOrd4me4h2ypOlTqD8dLHQJ6O_bMy0Mbc35uwMPXo9mWzYFaHtcDPbygI395zVzRZ9HO2j8ZDEqzq1VL6cwRJNzVrIsgCpEFmJPYcQdJXJz-IXly2FLMHTKkM0KD9MEwQhrFbFw79bQeIVf2s1CwCCeCWIoxQMD7OxiCeTvL-lNq_04mcLqJkANAllx1ESw4M1abH_HKDOAEQtyprhHxuishHKhifj38Ypjmow2P4KeGCMszYUZ_f119NdwNG7c8-rmues3IaUwZjYsvLIBKPAGDG65XFE178TnFfv2hpGBdOP1l3iM1pqx5olQz7Ndlk1cBHAGeNFOLmn2zdidSiCVs_mSicJZZfCaVHxEo5YswTsA0TC025y_rYJObsJyK58f5e6NYgMko2WourEvdb94lTeqib5XF-aVvqWInZbhblft7yfBOUtb5ZWNougdY3fb0tZBPUtTUAGlPdpD2G-Gv8t-xjj6sl5UjaysgjH61oedLol1vea8YBw0dqEsMLVqS9l9mK13CKLsxdPYQxwNt8HrCx-AA"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjuM2ELzrFQX5qiXIFiXZAbTAZk5BDrNIXkBT9FgYDSmQ9I43r8ob8rKAEuVZLzaZ9Ummuququ6vFHT57N1x0xGBe3C9QiGquoODHeZ5MeopOhcjwMI36GcFd7ABlB1jlvYqjsxitni6DGVjhjZnQSn6tW46OyYDjU7_jRnTUYnYhGt9LRkXhjY6Yz84agBpeEYdIaZzD90Q4jdPU74QQjdAI0btn0--I6CQ7vI5DPPdixQjaG2NBzb6qJQTJK3UE3wuZMU7Lr4jmGqHmGQBq4lVLKP80NjgfSoTxL9OLGq9mfDrHvuP8TsDKpJUfBEDtvupaCC6vsoXv9xuPOMnTYeXRQiUe6vbVoUH5qxsn4-Gde9m4NoLm2MqugbL67HwfovJxgzhuEEIQShJM4p-_H94Ve491U06rclHzd6TTTbqQB5SfLy8zPv28bHqT3bYo_cXa0T79n2p1MM2PVB-jXaDafUXNqrqWabJdzqRjq7fJHqOd8mSpEyj_uFjos9HPGzNtzO2NOTtDj15PJvt9RWg73Dy4ssDNPWd1s0WfRvtkPCTxqk4tvXfbLXopZNmfVIisxIFDCLrKZHPxncuWQpbgaZUhGpSfpgmCEFar4vH3rSDxA39rNQsAgngliKMUDI-zsYhnk7y_pTb_2YsNhQA0CWXPURLDozXpu_DzAHUGIGpR1gy_2RCVjVA2vBr_Pk5xUoPB9oXggTHO2lC8uC_fn-4DTt699Lyqec7KbUgZjIktK49MMAqMEaNbHkd0_QfBefWhrWFUMP1o3SW-oaV2rFky5NNsl1UDFwGcMV6Es3u9vSNWhyJo9WaudJJQ9imcFhX3cMSaJeAQIBKedpPzt03I2U1AduXHXdrcQWSQbLQUVSfute67U3mrmuRbfWla6V2K2G8V5n7d8r4RlLe8WVrZLILWNf64LWUR1Nc0ARlQPqQ9hPli_NfsY4yrJ-dJ2cjKIpyua3nQ6ZJZ_9eMB4SL1iaEFa5OfSmzF6vlElqcvXgKY4Cz-T5gZfEv"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +6 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVBjts4ELzrFQXNVSHIFiXZCyhAdk5BDhPsvoCm6LEwMimQdMbZV-0b9mULSpQnE8zuxCeZ6q6q7q4W7_DVu-GiIwZzdr9BIaq5goIf53ky6Sk6FSLD_TTqJwR3sQOUHWCV9yqOzmK0eroMZmCFN2ZCK_m1bjk6JgMOj_0dN6KjFrML0fheMkK4HPpB-aei8EZHzCdnDUANr4hDpHzO4XsiHMdp6u-EEI3Qa3DQ3hgLanZVLSFIXqkj-F7IHHxcfkU01wg1zwBQE69aQvmnscH5UCKMf5le1Hg24-Mp9h3nbzBp5QcBULuruhaCy6ts4fvdxiOO8rhfebRQiYe6XbVvUP7uxsl4eOfOG9dG0Bxa2TVQVp-c70NUPm4Qhw1CCEJJgkn88_f9u2JfY92U06pc1Pwd6XSTLuQe5dfLecanX5dNL7LbFqW_WDvax_9TrfameUv1IdoFqt1V1Kyqa5km2-VMOrR6m-wh2ilPljqB8o-LhT4Z_bQx08bc3pizM_To9WSyw1eEtsPNbCsL3NxzVjdb9HG0j8ZDEq_q1FL5egZLNDVrIcvGpEJkJfYcQtBVJj-Ln1y2FLIET6sM0aD8NE0QhLBaFQ9ftoLEG_7WahYABPFKEEcpGB5mYxFPJnl_S23-sxcbCgFoEsqOoySGB2vSl-DXAeoMQNSirBk-2xCVjVA2PBv_Pk5xVIPB9inggTHO2lCc3befT3cBR-_OPa9qnrNyG1IGY2LLyiMTjAJjxOiWxxFd_0FwXn1oaxgVTD9ad4kvaKkda5YM-TTbZdXARQBnjBfh5J5v74jVoQhavZgrnSSUXQqnRcVrOGLNErAPEAlPu8n52ybk7CYgu_LjXdrcQWSQbLQUVSfute5Xp_JWNcmX-tK00rsUsdsqzP265f0gKG95s7SyWQSta_xxW8oiqO9pAjKgvE97CPPN-O_ZxxhXT86TspGVRThe1_Kg07Wy_q8ZDwgXrU0IK1yd-lJmL1bLtbM4e_EUxgBn833AyuJf"><img src="https://muskec06.github.io/tinyreel/media/edits/tap-dark-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2 sub=words
+ text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#eef1f6
+ text cap2   520,180 "2. One tap" size=15 weight=600 fill=#eef1f6
+ text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#eef1f6

GPT-6.2 Sol
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2
+ text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#f1f4f9
+ text cap2   520,180 "2. One tap" size=15 weight=600 fill=#f1f4f9
+ text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#f1f4f9

Gemini 3.8 Flash
- reel 640x360 7.4s bg=#eef1f6 poster=4.2 sub=dark
- rect phone  250,20 140x300 r=22 fill=#11151c
- circle finger 420,330 14 fill=#11151c op=0.25
- text cap1   120,120 "1. Open the app" size=15 weight=600 fill=#11151c
- text cap2   520,180 "2. One tap" size=15 weight=600 fill=#11151c
- text cap3   520,226 "3. Instant answer" size=15 weight=600 fill=#11151c
+ reel 640x360 7.4s bg=#0e1726 poster=4.2
+ rect phone  250,20 140x300 r=22 fill=#11151c stroke=#222f47 width=1
+ circle finger 420,330 14 fill=#ffffff op=0.35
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLjuIwELznK0pwmZGCZTuZwKyU295XaPcHDOmQaDwYuh0e-_UrmwGk0V4suapcVW57jp8uOkgMfP2BjWPBjsO5RBwIG5KI4-Q4EsOPuyEKpsON2ztmFwNjN55IbtD0uSFWePntPg-e0Lno1GvBRB5NrS9Vo7ESbHbtXHfGmCUOQSJx2xRFpEtEHKMnNLp8s5j94o5YcCB-VHiRp_HrDDL-pdZqnClVaxut0Y_et3NqqOsruP12CNxKdByL7eA44oiVLpca9UpfbK1vFzbKlkbVpVHL0qoa3m3IS7s25dqW66pc1zg5P5G0RtmPJE3L8iOJPxCZ9l07r7Z9_-6KoncdfV1Ei1JaNVJ07M44LtxlFGhlM7ySQrbOE44Lg7RVyqg68co8GJu6ZWb1jalgVCNKWWW_MTWs0pm5n8mVjouTQUpIbkt5gClileXmCVawOdeqtyeYjJOySspt8IFzWpV71IL7CO7U6T_c1yTyzFDnjDqNohB3hVZv8nj3HdMZdCK-Pp4_DqPgSo7VLOuTO2Z_BkIfJo7DQ9iFaeOpy5-yH1liCRcRzwGHMO5jliMOYRK375JZf7mZbYfxk3AKvtWqKf4B"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-before.jpg" width="200" alt="trend-q5: before"></a><br>[`data-story-trend.reel`](../evals/edit-bases/data-story-trend.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=bZLNbtswEITveoqBfUkAZUFSsqwU0K33wmhfgLZWlhDGtLmUf_r0BenUKYJeCHC_2eFwsUt8t9FCog-3b9jaINgHfykRR8aWJeI02xA5wE37MQrm450dbAg2-oD9dGa5l-b3LQfC00_7fnSM3kZLz0Vgdmhqda0ahVaw3XdL1Wut1zh6iRy6pigiXyPiFB2jUeXKYPEj9BwERw6PCE_yafy8gEy_uTMKF07RukYpDJNz3ZIb7ocK9rAbfegk2hCL3WhDxAmtKtcKdauuplb3D2sypaa61LQuDdWloVc4u2Un3UaXG1NuqnJTl5sVztbNLJ0m85Y60rF-Sz3peH1DDHzou2W1G4ZXWxSD7fnjU0qIFDVS9MFecHqx10mgyORyK4XsrGOcXjTSlUhTnTjpBzEpZybtF1JBUyNEhswXUsOQyuRrzwqGaiGqSH2QHPb0ctbQmWhay6OYHm-zkf4sVjA5kaHVZzE92Wbjf5QrVFlZJeXOOx9yuCrHrgV_J_YXnf_DPgaXR4w629VpcoXYGxSt5LEy-8AX8JnD7bE5cZwEN7aBFlmf3LH4NTIGP4c4PoS9n7eO-7zPwxQklrAR8eJx9NMhZjni6Gexhz6ZDde72W6c3hln7zpFTfEH"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=XVJbrtowEP3PKo7gp5XCyHYehErpFqqoKzBkQiJ8E7BN4Hb1lc0loPszUuY85ngyltmgzMU9KwUqh_2xXotWSrnFeXKebV0ma_zVH2fDaLXXv7DX1uFop1sK3_MYCvrh2LPzuFy19WxhhmPvHa5nShLPdw8_eMMoRVoorP7Ylq3Dme0i-OFeI36u4IZ_XCuBGwejuhQC3WBMveaS2y6DHg_9ZGvntfXJodfW44JKpFuBvBJ3lYtHTEkqlZSnkrapojxVtIPRezaubmTaqLTJ0iZPmwKzNld2tSR1CopQtqegCWV3grc8tvU6O3TdTidJp1v-epRwRIJKl7RW33DZ6PvgIEjFduUSd9CGcdlIhE8iSXnASS6ICjkjUn1DMkgqHZEi9Q3JoUhE5LumgKLcEWWLJoa9bGYJGRFJW7c0w_AqGslXM4OKiRQVr2YYWUXjN2aBLDKzwDxMZrIxQhZj5w7rotJl1_1-bu5Jmd85j7-6cL4WGVeOPNrnYZOJ058QVLjlhI6Wb-CZ7efzkmgVWcH77dD0iVsMIxp0w8zQHv424TwNo8c4jAzfT1enxzbIu_tDfuiHD8Y8mVpQmfwH"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +8 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bZLNjuIwEITveYoSXGakTMt2QoCVctv7Cu2-gCEdEo0Hg9vhZ59-ZTMD0mgvllxfu7rc6jl-2mgh0YfbD2xtEOyDv5SIA2PLEnGabIgc4Mb9EAXT8c4ONgQbfcB-PLPcpeljy4Hw8tt-HB2js9HSaxGYHZpaXatGYSXY7tu56rTWSxy9RA5tUxSRrxFxjI7RqHJhMPsVOg6CI4dHhBd5Gr_OIONfbo3ChVO0tlEK_ehcO-eGu76CPewGH1qJNsRiN9gQccJKlUuFeqWuplb3D2sypaa61LQsDdWloTWc3bKTdqPLjSk3Vbmpy80CZ-smllaTeU8v0rF8T2_SsX5HDHzo2nm16_u1LYredvz5KSVEihopumAvOL3Z6yhQZLK8kkJ21jFObxrpSqSpTpz0g5iUM5PVN1JBUyNEhsw3UsOQyqT5RhYwVAtRReqT5LCnt7OGzkTTUh5iar7KRvopVjA5kaHFU0wt72HWT3GBKueoqJJi550POVyVK2vB18S-0Pk_7HNwecSoc-M6Ta4Qe4OihTxWZh_4Aj5zuD02Jw6j4MY20CzXJ3fM_gyM3k8hDo_Czk9bx13e534MEkvYiHjxOPrxEHM54uAnsYcumfXXu9luGD8YZ-9aRU3xDw"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +5 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVLLbtswELzrKwb2JQHkBUnJshxAt94Lo_0BWlpZQhTJ5tKvfn1BOpGLoBcCnNcOF1zih_UW4id3f8PeOsHBTdcUvmPsWTxOZ-s8Owz9ofOC8_HBjdY56yeHQ39heUDnjz07wssv-3EcGI31ll4TxzygyNUtKxRKwf5QLVWjtd7gOIlnVxVJ4vnm4Xs_MAqVrg0WP13DTnBkN1d4kWfw6wLS_-HKKFw5VKsKpdD2w1AtueCmzWDHuptcJd46n9SddR4nlCrdKOSluplcPR6syaSa8lTTJjWUp4a2GOyeB6l2Ot2ZdJeluzzdrXGxw5ml0mTegyMcm_fgCcf2Hd7x2FTLrG7brU2S1jb8-SglRIoKSRpnrzit7K0XKDIRLiWR2g6M00ojXIk05YEnPTMm9IxM-Y3JoKkQIkPmG5PDkIrMd88ahnIhymZPLHtaXTR0ZDRtZAbD8DIG6SeYwcRGhtZPMIwsY_A_yjWyqMyCsp6GycUKWaydC7429kVd_sN9Li6uGHmMy8PmErF3KFrL_GUOjq_gC7v7_HN81wvubB0toj6kY_G7Y7R967tZ59jWHTfw1wnHqR89xn5k-G46ix2b4G5vD3fd9R-MyzRUiorkLw"><img src="https://muskec06.github.io/tinyreel/media/edits/trend-q5-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +6 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.0s 0..1
+ fade q-v5 3.2s..3.5s

GPT-6.2 Sol
- # Data story: bars grow, the best quarter lights up, the narrator gives the number. (Sample data.)
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
- say 0.5s "Orders grew every quarter this year."
- say 3.6s "The fourth quarter doubled the first, at two point four thousand."
+ # Sample data: bars grow, then the highest quarter lights up.
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
+ color q-5 3.6s..4s #58a6ff>#3cff9a
+ color q-v5 3.6s..4s #e6edf3>#3cff9a
+ say 0.5s "Orders grew every quarter."
+ say 3.6s "Orders peaked in Q five at two point nine thousand."

Gemini 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
- scale q-4 2.0s..2.8s 0..1
- fade q-v4 2.8s..3.1s
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-4 2.0s..2.6s 0..1
+ scale q-5 2.4s..3.0s 0..1
+ fade q-v4 2.6s..2.9s
+ fade q-v5 3.0s..3.3s

Qwen 3.8 Flash
- chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4 values=1.2k,1.4k,1.7k,2.4k trend=#3cff9a
- color q-4 3.6s..4s #3cff9a
- color q-v4 3.6s..4s #3cff9a
- say 3.6s "The fourth quarter doubled the first, at two point four thousand."
+ chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4,2.9 labels=Q1,Q2,Q3,Q4,Q5 values=1.2k,1.4k,1.7k,2.4k,2.9k trend=#3cff9a
+ scale q-5 2.4s..3.2s 0..1
+ fade q-v5 3.2s..3.5s
+ color q-5 3.6s..4s #3cff9a
+ color q-v5 3.6s..4s #3cff9a
+ say 3.6s "The fifth quarter reached two point nine thousand."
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
