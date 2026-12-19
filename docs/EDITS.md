# Edits, before and after

Every answer of the edit eval: a working scene from [examples/](../examples/), a one-sentence change request, four
models, one pass each, given only [ai/SYSTEM_PROMPT.md](../ai/SYSTEM_PROMPT.md) and the scene (temperature 0,
OpenRouter). None is picked or touched up: 106 of 116 changes landed (the case's own check passes).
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

### water-rain

> Make the rain fall in five waves instead of three, and keep the drops visible until the last wave lands.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jFbLk1D9iU3mKpRZHe72vhEbxxtnTb_iJ4cgb05H98V8m-lO7s__OEI51N2uDGEhSrxYNPRRQK_pnDzxnvej5tDjjZG76pwfdx3TvmOGV3Wm-2ylLziO8xfuVoqsV-qGZdKsrtCCvdF-uJ6MRHYwxZofq4PC9djCHSES1jK8P4D"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-before.jpg" width="200" alt="water-rain: before"></a><br>[`water-cycle.reel`](../evals/edit-bases/water-cycle.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVNb-M2EL3rVzw4x3IJfksuoF566aWX7v4BRqJsYRXRIGk76a8vSMppvMkucjFA6r15M8MZvwd8OzpcbXIBw8uwuN-Rjg5fzyuWeUoRF3vy54Ap-KfyJTpLYDEs_jxi8uEpknJ_ndcRj2FeDxFzgr-4UO6f_HlNdl4JQvm1CHP-Fs5rxKMdvtMmOLfAKPYsDQPvIh4P_QNz3AqHk4_JhZ5zxPNjf_VhjE2T3HNCmtPiIAUjUmH3QxU7xPlf1wuBq5sPx9S3jGGal6V_cJ1zU1tjxGQPNYYR2Llca7Bp9uvG5-2Nb175nbB2mpphDsPiEM8rjCKtgjAbYJpGbkwT3JByt8CI0AyyFc_tLQZ32tquOfnlpTYIO6kZkYJBtYxww2BYOe82hpSqk0NlxNVfsbsBleoI34tK7BTUXuTz7r7cLd0LR8uIUAZq-76fRvZ_ORcBLn8JkOD7XwIUhP4QUBpS50YwRjhT4Jw9C4PQc_lhugOHkKJAhbhDYF77EusVKiBMR_YdRPcT5DKvDiOH4oxwzaCYIdwIxBT8d3fLE9d5TMdeYrCnPvjzeiMKKMUIz4VJQ7juPkuU9W20gDJZUX2WqKDZprj_pOLJpuO2Ybu_lepyq_GnkgxCaCjBIBTLHYAwAl9lKyA6BakZRB6am4ByVr4K6NrQ1a_ujdTW-Gnx1zKEWUnfP2Mz2dHVTSV111iklFEdm7LK2wIqKiJpqY6EM6oi4YLKeLePZPDr6NZYD_m_hpS_k8EvixvKxlatCycXQS6SXBQ4FZFSTk3VObjQMyqbJ3_5CJeTQPK9YeQLl-wtBc5G1-c3seG9jKQmUirpPoJTekes4DrzGZBVdGziYJf7axPBqKaUVyl_TjXNismtoXRPdUmQd4ywipvXjBz84kOFkoGTQWBPea6cUR6xvcUfD53dt_axpjRyMgoySjIqcFb7lFv_JnmuawofQ7uSypeOGHbHQXAnZ1Ovbwl-oCdrEJn1fugY180Y7HWbYL7hulijlFErZ0q5is3kl3xzd60j8g70m8vUbGTTRPuSWxyrVWR_u9rwFN942jpuDhLm6CLszfvorpB_K_3Z_TUfjjifsscN3i-xEg82HV2ImNfkb-54z_t288jBhjC7Klyf951XvmMGl_Umuywlr_AO80-uNpbYL9WOSyXZX5H8fZFz8b2QIuxhCzQ916fF9eh9POLilzK-_wE"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVbBkuMmEL3rK7o8xzAUNAjJB-WSSy65ZPMDjIQsajXCBdiaydenANk7ykw2Pnb7vX6vuxHYGzODkuxNKAb6Eh28nLonZrhGA2cXovEd5xAuL93q_BCqs_YReBtg1dH45_69n00VzVuEaONsQCAjQsLhr8kUCGTIAYL923SIsBp7mmLXMAajnefuybTGjE2pEaI-lRoK4WCu-uy8jtYtG583N76681vUehwLv3fLYJaQKfcyH5MP1lntMtz5KXiQ57X9oZuCh33Ps-n_5fqW-v8avfX9bCBcFlCSNBJQbYBxHLhSlTd9hGA0MII1A9HgW3OrwU2tdVud3fwOr-6yRDiImhGBDGTDCFcMFMvxYWMIIVvRF0ZY3AqHG1DKlvAjFmIrQR4xxYf9qje7Vw4NIygVyO334ziwH-1cEbj4KUAAP_4UIAHrLwF5IP3sLgMgY4QzCZyzN1TgOy6-tNtzQIEZirhDgF26XOsORUDVkmML2P4HcraLgYGD5IzwmoFkinCFEKJ3383NJ6x2iFMnoNfnzrvLciMiSMkIT40JRXjdPkoUZTc1glRJUT5KlFCzTfH4oOJZxwm8vRoPhz-kbNOo4TcpGCDWIJEBSpYmAKgQvokGAVsJomaA6dDcBKTR4i5Ql4EubjEfpLbBj7Nb8yFMSvV-jdWoB1NuKVLuGRYoZbQO1WQHs909kmKowuTW_V2S0xm2SzeJndH5xmjuxXLI2b1YvhhKnH8vMVJxF7tfACWbzV45uSK5CnKVwCkGSjlVITs9Gd8xKqpXd_0Kl_xCdJ1i5JkL9pECRgfTpaVq_1lGUBUoFfQYgFO6IxZw-WgSIKmk9ns979MqAKM1pbxIuUssNgsmDYnSI62zQd4ywgrOLgnZu9n5AiU9Jz3CkfLUOaM8wLbMX59afWz0S7E0cDIgGQQZZJlxRsuPg-J1sfA1tFh5boliOw54czY6dvXN4Bd6SHnqJ28tj6wavF63Y5-zlHJB222l-YTmmFIuQzW6OWV26TpA-nS6UmPzIKoq6HfIZvPr-u2ywKr9a4A4mXS5E9DLsD263gYTQAdIT-jF00Mm_5Kncvjdnia4nMGmh8fNoRBPOk7GB7BLdKDLBva8_Kang91r760pwmWpLjlNYX5BtF0-Mb1JeqOe5-zLf8L8mboNufZ7LlU6edH9d4hu36TNfxV8DKBPW6HxrSwU1sm5MMHVzfnQ_gM"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +17 −6 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVNb-M2EL3rVwycY7kEOfyQXEC99NJLL939A4xE2cIqosGh7aS_viApp_Emu8jFAKn35s08znge4NvRw9UlH2F4GRb_O6Sjh6_nFZZ5SgQXdwrnCFMMT-ULecfAwbCE8whTiE_Eyv11Xkd4jPN6IJgThIuP5f4pnNfk5pVBLL8O4py_xfNK8OiG77yJ3i9gtXhWVoDsCB4P_YPw0qGHU6DkYy8l0Pmxv4Y4UtMk_5wgzWnxoFAwpWH3QxU7oPlf3yPC1c-HY-pbIWCal6V_8J33U1tjUHKHGsMi7HyuNbo0h3Xjy_bGt6_8Dp2bpmaY47B4oPMKVrNWA9oNME2jtLaJfkjZLRAMjQDV4nN7iyG9ca5rTmF5qQbBThnBFArQrWDSCrCinHcbQyndqaEyaA1X2N2AWndM7rESOw16j_m8uy93S_cioRUMtQW9fd9Po_i_nAuCVL8EKJD7XwI0oPkQUAypfYNCMCk0SCme0ULspfow3UECKixQxDsEzGtfYr1CEdB2bN8Bdj9BLvPqYZSgpWDSCNDCMmkRKMXw3d_yhOs8pmOvYHCnPobzeiMiaC2YzIUpy6TpPktU9W0MgrZZUX-WqMGITXH_ScWTS8dtwnZ_a91lq-FPrQQgGtAoALXIDgBahK-qRcBOgzICMDfNTUB7p14FTDV0Dat_I7UZPy3hWpowK5n7Z2wmN_o6qazOmiDOBTfUlFHeBlBzJNZyQ0wKrolJ5Iru5pENYR39SvWQ_2tY-TsZwrL4oUxs1bpIdkF2UeyiQXIkziW3VefgYy-4ap7C5SNcTgJS6K1gX6QSbyngHfk-v4mL72UUt8S54nsCyfkdsYJrz2dAVjHU0OCW-2tLILjhXFapcE41zYrJ1nC-56YkKDvBRMXNa0YOYQmxQtkg2YCw5zJXLrgk2N7ij4fO7Vv3WFMaJRuRjYqNGqSoPmXr3yQvTU3hY2hXUvnSMSvuOBD9ybvUm1uCH-ipHEJlu3_wS5pmjO669a_EiuuoxiiNVs6cS03NFJZ8c3dtCPIE9NuOqbmopiH3kg2muijydru6-ERvNto6bvsjzuQJ3G3z8V0h_1bc2f01H45wPuUNN4SwUCUeXDr6SDCvKdx24z3v221DDi7G2Vfh-rjvNuU7ZvRZb3LLUvKK7zD_5GqpxH6py7hUkrcrpHBf5Fy2XkwE7rAFmp7rw8L1GAId4RKW0rz_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/water-rain-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
+ move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 13.2s..13.4s 1..0 stagger=0.15

GPT-6.2 Sol
- # The water cycle: the Sun lifts vapour from the sea, a cloud forms, the wind brings it over the mountain, rain, a river runs back.
- reel 640x360 18s bg=#0e1a2e poster=11 sub=words
- words stage 4.2s,7.5s,10.4s,12.3s "evaporation,condensation,wind,rain,collection"
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
- draw river 12s..13.8s
+ reel 640x360 auto bg=#0e1a2e poster=11 sub=words
+ part 18s water-cycle
+ text condensation 320,62 "condensation" size=17 weight=600 fill=#82aaff
+ text wind 320,62 "wind" size=17 weight=600 fill=#82aaff
+ text rain 320,62 "rain" size=17 weight=600 fill=#82aaff
+ text collection 320,62 "collection" size=17 weight=600 fill=#82aaff
+ hide stage 4.2s
+ show condensation 4.2s
+ hide condensation 7.5s
+ show wind 7.5s
+ hide wind 10.2s
+ show rain 10.2s
+ hide rain 12.3s
+ show collection 12.3s
+ move d1,d2,d3,d4 10.2s..10.5s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 12.15s..12.3s 1..0
+ draw river 12.3s..13.8s

Gemini 3.8 Flash
- move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=3 ease=in
- fade d1,d2,d3,d4 11.8s..12s 1..0 stagger=0.15
+ move d1,d2,d3,d4 10.2s..10.8s to=-8,60 stagger=0.15 repeat=5 ease=in
+ fade d1,d2,d3,d4 13s..13.2s 1..0 stagger=0.15
```

</details>

### water-river

> Make the white drop run down the river six times instead of three.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jFbLk1D9iU3mKpRZHe72vhEbxxtnTb_iJ4cgb05H98V8m-lO7s__OEI51N2uDGEhSrxYNPRRQK_pnDzxnvej5tDjjZG76pwfdx3TvmOGV3Wm-2ylLziO8xfuVoqsV-qGZdKsrtCCvdF-uJ6MRHYwxZofq4PC9djCHSES1jK8P4D"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-before.jpg" width="200" alt="water-river: before"></a><br>[`water-cycle.reel`](../evals/edit-bases/water-cycle.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jE1F9M0ZF9yg6kaRXa3q41P9MbR1mnzj-jJEdib8_FdIf9WurP7wx-OcD5lhxtDWKgSDzYdXSTwawo3b7zn_bg55Ghj9K4K18d955TvmNFlvdkuS8krvsP8laulEvulmnGpJLsrpHBfpC-uFxOBPWyB5uf6sHA9hkBHuISlDO8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBcuMoEL3rK7qc4zIU3SAkb5XmMpe97GVnfoBIyKZGES7AdrJfvwXI2XiTncpFVcB7_V43jTpYu4BW4llqAdhHeDwMD8KiIQsnH5MNAyLE8-Nw9WGKzQP8OFq4mmQDjC_jYn-HdLTw_bzC4uYU4WJO_hxgDv6pnERrGBgYF3-eYPbhKbKyf3XrBI_BrYcILoG_2FD2n_x5TcatDEL5Gggun4XzGuHRjD950yT7nCC5tFiQJJhUsPuPqx1E97cdiOBq3eGYhk4ImN2yDA-2t3buaoyYzKHG0AQ7m70Hk5xfNz52N75-5fdkzDw3owvjYiGeV9CKdQpIb4B5nlDrJtgx5exBMGoFyI6eu1sMtK0xfXPyy0tNGHayFUySANUJhlqAFmW92xhSql6OlRFXf4XdDahUz3BPldgrUHvK6919upvdC0InGCkNajvfz5P4N50LAcpfAiTg_pcABdR-CCgFqX1AQjAUChDFM2kIA8oP7Y4IJKlAie4Q4NahxHqFEpDu2b4H6v8HubjVwoSgUDBsBSihGWqCmIL_aW8-4eqmdBwkjOY0BH9eb0QCpQTDnJjUDNv-s0RZ76YlUDorqs8SFbRiU9x_UvFk0nF7Mbs_lepzqeGbkgKIWlAkgJTIFQDSBN9lR0C9AtkKoNw0NwFljXwVaGtBV7_aN1Jb4efFX0sTZqX2_hqb2Uy2vlRW35qInAvexqb8TrYHqDhF1vE2MhRcRYbEZbx7j2z062TXWBf538HK72H0y2LH8mKr1gXZhdhFsosC5BQ5R66rzsGGQXDZPPnLR7hsApIftGBfUIq3FLAm2iHfiQnvZSTXkXPJ9xGQ8ztiBdeez4Cs0sYmjma539YRBG85xyrlz6narJhcGs73vC0GsRdMVJxbM3L0iw8VykZkI8GeY85ccIyw3cXXh97sO_NYLU3IJmKTZJMCFLVOufRvzGNbLXwM7YuVLz3T4o4DwZ6sSYO8GfxAD3mfg9C7emHbTMFct_7FIiV5H2uM0mhlzTmq2Mx-yTv32zmH_AaGbWpUN7pponnJJY51VOR5dTXhKb6ZUeu0TZDgoo1gbrOM7wr5t1Kf3R_ucITzKc-s0fslVuLBpKMNEdya_G3a3fN-3GbeaEJwtgrX6303-94xg816s1mW4iu8w_yVs40l9ksdryWTPC8h-fskXZl7IUUwhy3Q_FyvFq5H7-MRLn4p7fsP"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jE1F9M0ZF9yg6kaRXa3q41P9MbR1mnzj-jJEdib8_FdIf9WurP7wx-OcD5lhxtDWKgSDzYdXSTwawo3b7zn_bg55Ghj9K4K18d955TvmNFlvdkuS8krvsP8laulEvulmnGpJLsrpHBfpC-uFxOBPWyB5uf6sHA9hkBHuISlDO8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXBbuM2EL3rKwbOsVyCHFKUXEB72UsvvXT3BxiJsolVRIND20m_viApp3GTLnIxQOq9eTPDGb8H-HF0cLXJRRhfxsX9Duno4Pt5hcXPieBiT-EcYY7hqXwhZxlYGJdwnmAO8YlYub_6dYLH6NcDgU8QLi6W-6dwXpP1K4NYfi1En7_F80rwaMefvInOLWC0eFZGgOwJHg_Dg3DSooNToOTiICXQ-XG4hjhR0yT3nCD5tDhQKJjSsPtPFTsg_7cbEOHq_OGYhk4ImP2yDA-ud27uagxK9lBjGISdy7VGm3xYN77sbnzzyu_R2nluRh_HxQGdVzCadRrQbIB5nqQxTXRjyt0CwbAVoDp87m4xpGut7ZtTWF5qg2CnWsEUCtCdYNIIMKKcdxtDKd2rsTJoDVfY3YBa90zusRJ7DXqP-by7L3dL9yKhEwy1Ab1938-T-LecC4JUvwQokPtfAjRg-yGgNKTODQrBpNAgpXhGA3GQ6sN0RwmosEAR7xDg16HEeoUioOnZvgfs_we5-NXBJEFLwWQrQAvDpEGgFMNPd8sTrn5Kx0HBaE9DDOf1RkTQWjCZC1OGybb_LFHVt2kRtMmK-rNEDa3YFPefVDzZdNw2bPen1n1uNXzTSgBiCxoFoBa5A4AG4bvqELDXoFoBmIfmJqCdVa8CbW3oGlb3Rmpr_LyEaxnCrNTeP2Mz28nVTWV11wRxLnhLTVnlbQE1R2Idb4lJwTUxiVzR3T6yMayTW6ke8n8NK38nY1gWN5aNrVoXyS7ILopdNEiOxLnkpuocXBwEV81TuHyEy0lACoMR7ItU4i0FnCU35Dex8b2M4oY4V3xPIDm_I1ZwnfkMyCotNTTa5f7aEAjeci6rVDinmmbF5NZwvudtSVD2gomK82tGjmEJsULZKNmIsOcyVy64JNje4utDb_edfawpTZJNyCbFJg1S1D7l1r9JXrY1hY-hfUnlS8-MuONAdCdn06BuCX6gJ3mfg-C7fsm2maK9bvMri5TiPdUYZdDKmXOpqZnDkm_urluCvAHD5jE1F9M0ZF9yg6kaRXa3q41P9MbR1mnzj-jJEdib8_FdIf9WurP7wx-OcD5lhxtDWKgSDzYdXSTwawo3b7zn_bg55Ghj9K4K18d955TvmNFlvdkuS8krvsP8laulEvulmnGpJLsrpHBfpC-uFxOBPWyB5uf6sHA9hkBHuISlDO8_"><img src="https://muskec06.github.io/tinyreel/media/edits/water-river-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- follow flow 13.8s..15s path=river repeat=3
+ follow flow 13.8s..15s path=river repeat=6

GPT-6.2 Sol
- follow flow 13.8s..15s path=river repeat=3
+ follow flow 13.8s..14.4s path=river repeat=6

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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbBkqQ2DL3zFSrmGIeybGObVHHIIZUPSH7ADe6GahoINjs7-foUlrt7Z3ZrtnJSt9B7TxJC9gv8PXhY_dzv036Dblq662_gnp7wOs6XAOMM_p_dTRDHmw8MvOsGegaTjwHi4MGHzq0eXgfvJ4j7NsMye4jLEgd4HeMADuLYXRlcvNsCrC4EGCMsM8QlEQxu7kNVbAdeK_5Vag4CA5wu7Qv36ISHdQnRby3KSkPYT-3rsvUB3N6PS3vbw9gVRfRfI8QxTh6k4EwqKL-vsYQw_utbIeDVj5chtoZzOI_T1L546_3ZEE2I7kI0WkB5p8hgNHewfoCtcO58Lrpx6yYPZ9d5QMOZ4DU0dY5BLaR0EOK2XH37Yl1j3Alexz4OrSqmcfZwQ5FwiJasFJ_HSxC1STJCyWQ_DdeUVUMqwtjPwxuwRNqYn3IPy749aha8Zmj5A0C9zQADnVvbbdnnPuuM8x6fDaPC6x-D64_g4DtCCk5I8WzZ-axP-p6n-AaZ39Ownx6qOr8lwhTrMr0dkw2l0pIZCUrXxzAok41JTquY0aAayQyHmnNmDKhGMXs4DWsk1Nyypk4GeZ28yCkIUSUMCpkoUPLEiEIlARQm6aG0SZ6sJH-tKU4ZwqnMo3TiVUqSjhSkK8WRxuFuKOpIUVHCyhzpH5RGl48-9Kg19eEioJTWMkQD0jYMuQXZ1Nnq5FccGWID6ij0SABFGmPFj0JqULyhRNEylJityf4cpyThak48tSJe1ZBOjaSrOeWRrCW_lRRndMJJQzzSEK_MjZRaJ12ymP05TtSEQ0s8qIgXm3tbaPRp9LalB3WMHOfJCv0cvc722PvHJ5IH7rScKNIIQPuu0zDO7bb0tH_Smq31MZkcSoQAjrbufQXddwrJFMXZ9Z6WH6PdxUNV8aoOBW3KvNAqE5itMDAUVRMY6vDcbiy4m097nqV1nbY1o28zlKSwLT07auCVTPw2FGEd59SJ419VYSUD_IoWlm28jHN77493wbfLHp_xmDjEES81VddiQ4HjvOzxAwVlkDqjQlWpSoViGO8uG_Lz0MGRh61kzi15klZzaKkaNr96F1sUz6z6bb-FHCaO6qAcqhJO663VHL4sU8urmhQuAlL3qgplJbLI4ZQJjSp14CljPtSeFlaOlZWqA2gI0a_hiPzit7cWw730vJwIeF-T-pGj5D9o1zsMbeVvEJ8AiuDe4JgZKH__cGzC1fs1pOG4H-nphVVlAv1CHfvjyD7fDqK7eroePMcK3MWNM7i5p18f0P_vasESz9uyw-Ddlu8Y7xn_fN43PKUW_frdveMd5K_xa3y7X35u7urB5b6T3gMGlwXSWVKVxX8"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-before.jpg" width="200" alt="pendulum-wide: before"></a><br>[`pendulum-clock.reel`](../evals/edit-bases/pendulum-clock.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbNjuM2DL77KQjPsaqgP0tyAR96KPoA7QsothILcWzXknd2-vSFRSXZmV3MoicmNL_vI2ma0gv8PXpY_Tzs036Dflr662_gnp74GuZLhDCD_2d3E6Rw85GAd_2Iz2DyKUIaPfjYu9XD6-j9BGnfZlhmD2lZ0givIY3gIIX-SuDi3RZhdTFCSLDMkJZMMLp5iLTaDrxW7KvUDASPcLp0L8xzJzysS0x-67ikGuJ-6l6XbYjg9iEs3W2Poa-q5L8mSCFNHqRgRCqov6-xhhj-9Z0Q8OrDZUydYQzOYZq6F2-9PxukicldkEYLqO8UBczNHawfYCucO5-rPmz95OHseg_cMCJYA21TYrgWUjqIaVuuvnuxrjXuBK9hSGOnqinMHm5cZBznFq0Un8dLEI3JMkLJbD8N15hViyrC2M_DW7BI2pqfco_Lvj1qFqwh3LIHAHtbAAZ6t3bbss9D0Qnznp4Nw8KbH4Obj-Doe0QKhkjxbNn5rE_6nqf4Blne07ifHqq6vCXEVOsyvR2TDbXSkhgJSjfHMChTjMlOq4jRoFpJDIOGMWIMqFYRezgNaSU0zJK2yYazJns5wyDOVcZwITMFlywzcqGyABcm63Fpszxaif5GY5wyiFOFR-nMq5REHSlQV4ojjcPdYtSRosKElTnSPyiNrh99GLjW2IeLgFpaSzg3IG1LOLMg26ZYnf2KccJ5C-oo9EiAizzGih2FNKBYi4lyS7jkxZriL3FKIq5hyNMo5FUt6jQcdTXDPLK16LcS44zOOGmQRxrklaWRUuusi5YXf4kTDeK4RR6ukJe397bg6OPobcsA6hg5xrIV-jl6vR344B-fSBm403LCSCOA23edhjB32zLg_slrttHHZDKoOURwuHXvK-i-U1Cmqs5u8Lj8CO4uFilltIkVbsqy0KiJxFIeCRe0jYTr-NxuJLqbz3ue5HWdtzXBbzPWqLAtAzlqYFRmfhuruIY5d-L4RymnMsKvksGyhUuYu3t_vIu-W_b0jOeZQxzxmmF1HW8xMMzLnj5QYAa5MypSqqiK1RjuLhvL89jDkYelsuSWPVmrPbRUA5tfvUsdF8-shm2_xRImjuqgHmkNp_XWaQZflqljtEGFi4DcPUq5pKKIHE6Z0VzlDjxlzIfa88IqsZKqJoKGmPwaj8gvfnvreLyXXpYTAu9rUj9ylOwH7XqHwa38DeITQBXdGxwzA_XvH45NuHq_xjwc9yM9vzBaZ9Av2LE_juzL7SC5q8frwXOswF1cmMHNA_76gP5_VwuSed6WHUbvtnLHeM_45_O-4TG15Nfv7h3vIH-Fr-ntfvm5uasHV_qOeg8YXBbIZwmtq_8A"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbNjuM2DL77KQjPsVpBf5bkAj70UPQB2hdQbCUW4tiuJe_s9OkLi0qyM7uYoicmDL8f0QzlzfsJtGLfpGbg9rTA6dK9MM-d8LAuMfmt45JqiPupe122IYLbh7B0tz2GvnqBv0YPq5-Hfdpv0E9Lf_0V3DMTX8N8iRBm8H_vboIUbj4S8K4f8TeYfIqQRg8-9m718DoeltK-zbDMHtKypBFeQxrBQQr9lcDFuy3C6mKEkGCZIS2ZYHTzEGm1ui2B4PFh4ku2VVXJf0uQQpo8SMGIVFD_6L6GGP7xnRDw6sNlTJ1hDM5hmroXb70_G6SJyV2QRguo7xQFzM0drB9gK5w7n6s-bP3k4ex6D9wwIlgDbVNquBZSOohpW66-e7GuNe4Er2FIY6eqKcweblxkHOcWoxSf10sQjckyQskcPy3X6KpFFWHs5-UtWCRtzX9yj8u-Pc4sWEO4ZQ8A9rYADPRu7bZln4eiE-Y9PRuGB29-Dm4-gqPvESkYIsWzZeezPum7T_EdsjyncT89VHV5Soip1mV6O2YWaqUlMRKUbo5hUKYEk5NWEaNBtZIYBg1jxBhQrSL2SBrSSmiYJW2TA2dNznKGRZyrjOFCZgouWWbkQmUBLkzW49JmeYwS843GOmUQpwqP0plXKYk6UqCuFIeNI91i1WFRoWFlDvsHpdH1ow8D1xr7cBFQS2sJ5wakbQlnFmTblKhzXjFOOG9BHQc9DHCRx1ix4yANKNaiUW4Jl7xEU_KlTknENQx5GoW8qkWdhqOuZugjR4t5K7HO6IyTBnmkQV5ZGim1zroYecmXOtEgjlvk4Qp5eXtvC44-jt62DKCOkWMsR6Gfo9fbgQ_-8RcpA3daTlhpBHD7rtMQ5m5bBtw_eYE2-phMBjWHCA736X0F3XcKylTV2Q0elx_B3cUipYw2scKtXhYaNZFYyiPhgraRcB2f241Ed_N5g5O8iPMeJvjfjDUqbMtAjjMwKjO_jVVcw5w7cXyjlFMZ4YtksGzhEubu3h_vou-WPT3reeYQR71meLqOt1gY5mVPHyjQQe6MipQqqmI1hnvKxvJ77OHwYaks3nIma7WHlmpg86t3qePi6WrY9lssZeI4HdQjreG03jrN4OsydYw2qHARkLtHKZdUFJEjKTOaq9yBp4z5cPa8sEqtpKqJoCEmv8aj8qvf3joe70cvywmB9zWpHx4l-0m73mFwK3-H-ARQRfcGx8xA_duHaxOu3q8xD8f9ss4PjNYZ9At27PfDfbn3k7t6vPifYwXu4sIMbh7w0wf0_3tpIJnnbdlh9G4rbw_vGf94vkl4tJb8-sMbxTvIn-Fberu_1tzc1YMrfUe9BwwuC-S7hNbVvw"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −3 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbNjuM2DL77KQjPsaqgP0tyAR96KPoA7QsothILcWzXknd2-vSFRSXZmV3MoicmNL_vI2ma0gv8PXpY_Tzs036Dflr662_gnp74GuZLhDCD_2d3E6Rw85GAd_2Iz2DyKUIaPfjYu9XD6-j9BGnfZlhmD2lZ0givIY3gIIX-SuDi3RZhdTFCSLDMkJZMMLp5iLTaDrxW7KvUDASPcLp0L8xzJzysS0x-67ikGuJ-6l6XbYjg9iEs3W2Poa-q5L8mSCFNHqRgRCqov6-xhhj-9Z0Q8OrDZUydYQzOYZq6F2-9PxukicldkEYLqO8UBczNHawfYCucO5-rPmz95OHseg_cMCJYA21TYrgWUjqIaVuuvnuxrjXuBK9hSGOnqinMHm5cZBznFq0Un8dLEI3JMkLJbD8N15hViyrC2M_DW7BI2pqfco_Lvj1qFqwh3LIHAHtbAAZ6t3bbss9D0Qnznp4Nw8KbH4Obj-Doe0QKhkjxbNn5rE_6nqf4Blne07ifHqq6vCXEVOsyvR2TDbXSkhgJSjfHMChTjMlOq4jRoFpJDIOGMWIMqFYRezgNaSU0zJK2yYazJns5wyDOVcZwITMFlywzcqGyABcm63Fpszxaif5GY5wyiFOFR-nMq5REHSlQV4ojjcPdYtSRosKElTnSPyiNrh99GLjW2IeLgFpaSzg3IG1LOLMg26ZYnf2KccJ5C-oo9EiAizzGih2FNKBYi4lyS7jkxZriL3FKIq5hyNMo5FUt6jQcdTXDPLK16LcS44zOOGmQRxrklaWRUuusi5YXf4kTDeK4RR6ukJe397bg6OPobcsA6hg5xrIV-jl6vR344B-fSBm403LCSCOA23edhjB32zLg_slrttHHZDKoOURwuHXvK-i-U1Cmqs5u8Lj8CO4uFilltIkVbsqy0KiJxFIeCRe0jYTr-NxuJLqbz3ue5HWdtzXBbzPWqLAtAzlqYFRmfhuruIY5d-L4RymnMsKvksGyhUuYu3t_vIu-W_b0jOeZQxzxmmF1HW8xMMzLnj5QYAa5MypSqqiK1RjuLhvL89jDkYelsuSWPVmrPbRUA5tfvUsdF8-shm2_xRImjuqgHmkNp_XWaQZflqljtEGFi4DcPUq5pKKIHE6Z0VzlDjxlzIfa88IqsZKqJoKGmPwaj8gvfnvreLyXXpYTAu9rUj9ylOwH7XqHwa38DeITQBXdGxwzA_XvH45NuHq_xjwc9yM9vzBaZ9Av2LE_juzL7SC5q8frwXOswF1cmMHNA_76gP5_VwuSed6WHUbvtnLHeM_45_O-4TG15Nfv7h3vIH-Fr-ntfvm5uasHV_qOeg8YXBbIZwmtq_8A"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +2 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbNjuM2DL77KQjPsaqgP0tyAR96KPoA7QsothILcWzXknd2-vSFRSXZmV3MoicmNL_vI2ma0gv8PXpY_Tzs036Dflr662_gnp74GuZLhDCD_2d3E6Rw85GAd_2Iz2DyKUIaPfjYu9XD6-j9BGnfZlhmD2lZ0givIY3gIIX-SuDi3RZhdTFCSLDMkJZMMLp5iLTaDrxW7KvUDASPcLp0L8xzJzysS0x-67ikGuJ-6l6XbYjg9iEs3W2Poa-q5L8mSCFNHqRgRCqov6-xhhj-9Z0Q8OrDZUydYQzOYZq6F2-9PxukicldkEYLqO8UBczNHawfYCucO5-rPmz95OHseg_cMCJYA21TYrgWUjqIaVuuvnuxrjXuBK9hSGOnqinMHm5cZBznFq0Un8dLEI3JMkLJbD8N15hViyrC2M_DW7BI2pqfco_Lvj1qFqwh3LIHAHtbAAZ6t3bbss9D0Qnznp4Nw8KbH4Obj-Doe0QKhkjxbNn5rE_6nqf4Blne07ifHqq6vCXEVOsyvR2TDbXSkhgJSjfHMChTjMlOq4jRoFpJDIOGMWIMqFYRezgNaSU0zJK2yYazJns5wyDOVcZwITMFlywzcqGyABcm63Fpszxaif5GY5wyiFOFR-nMq5REHSlQV4ojjcPdYtSRosKElTnSPyiNrh99GLjW2IeLgFpaSzg3IG1LOLMg26ZYnf2KccJ5C-oo9EiAizzGih2FNKBYi4lyS7jkxZriL3FKIq5hyNMo5FUt6jQcdTXDPLK16LcS44zOOGmQRxrklaWRUuusi5YXf4kTDeK4RR6ukJe397bg6OPobcsA6hg5xrIV-jl6vR344B-fSBm403LCSCOA23edhjB32zLg_slrttHHZDKoOURwuHXvK-i-U1Cmqs5u8Lj8CO4uFilltIkVbsqy0KiJxFIeCRe0jYTr-NxuJLqbz3ue5HWdtzXBbzPWqLAtAzlqYFRmfhuruIY5d-L4RymnMsKvksGyhUuYu3t_vIu-W_b0jOeZQxzxmmF1HW8xMMzLnj5QYAa5MypSqqiK1RjuLhvL89jDkYelsuSWPVmrPbRUA5tfvUsdF8-shm2_xRImjuqgHmkNp_XWaQZflqljtEGFi4DcPUq5pKKIHE6Z0VzlDjxlzIfa88IqsZKqJoKGmPwaj8gvfnvreLyXXpYTAu9rUj9ylOwH7XqHwa38DeITQBXdGxwzA_XvH45NuHq_xjwc9yM9vzBaZ9Av2LE_juzL7SC5q8frwXOswF1cmMHNA_76gP5_VwuSed6WHUbvtnLHeM_45_O-4TG15Nfv7h3vIH-Fr-ntfvm5uasHV_qOeg8YXBbIZwmtq_8A"><img src="https://muskec06.github.io/tinyreel/media/edits/pendulum-wide-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +2 −2 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- spin rod 0.8s..1.3s -18 origin=470,100 ease=out
- spin rod 1.3s..2.3s 36 swing=19 ease=inout origin=470,100
+ spin rod 0.8s..1.3s -30 origin=470,100 ease=out
+ spin rod 1.3s..2.3s 60 swing=19 ease=inout origin=470,100

GPT-6.2 Sol
- reel 640x360 21s bg=#0e1a2e poster=13.6 sub=words audio=music
- spin rod 0.8s..1.3s -18 origin=470,100 ease=out
- spin rod 1.3s..2.3s 36 swing=19 ease=inout origin=470,100
+ reel 640x360 auto bg=#0e1a2e poster=13.6 sub=words audio=music
+ part 21s pendulum-clock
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FtSARUoghTuorsge0qiLNWKeEHy2tf9-kKkbBjXiZONKHLOmRnOg3ODL7PFaNflwfoneHeO9ncYPJgNqzUPNiAmwMlFgsmtq3vMR96ZccdvI5YYMDi_WR9gthEhulNAdBi9O8HgZPxgV5gIa4YZszsHWxXe2hVa0ovQFKytVEB_191Qywy3OLkQre8YRzj33aPzYyiKaC8RcYmrheCUCInyrfslwvKf7TjHo13u5tjVlGJa1rW7sY21U53VhGjushrNUaYLHkxWPzP1C7PhxkxT4e0Qcc_AG0qYpGCKXjSF7_SBY5IzYQ4cTzjOFFhNL80PcQItJUxQMEEv-_oGdzJxzhEv_9EUvKW45ZTiE5d5xxUFr49VUnxlapcqCsazhDEKQfN6KyXFJ3mcyiZZzqum-MrFLm0ouKZQNPOVyOutammJEL27t90N74VRCo_LGOeOHV5vbrP41y1bl-oj3zJFGFwTrjWEvMgGvpPHNWWvTC1yYsYVUhCu9FVW-HMqTFubvlgGt8GAM032SMzum81AwV-8O6BJrVkzljcoe3Nv_dN7inuImpKG_1xvv0JSRRqNMgyzc-v31cJsw-x8F6LxMdsYoJgkrFU_NzKsCcu5QLkuvTc_9D7BN6hGEdZQlPTACfm2HaZpZFoflDVxOJUoc7-GawtDM7LRFie3PqX3ofzINPnYotk_-6_Yvy3247Y8SKLpx6kpismMNrcuyZ1HQ1XRSoUi9fbRjrKqA6n3D2OVCoTJigXCdFWHoxpI6nGSM0hyxMkREjK6zZZFfqWSi7LSoarqSgfsLdSlFoquE-ID4tlvsCbYbtncOb6mtVUTqoqxSl7xVP0uj_Fkj13T6vZ9mqr4TtNXfl4xBrc6D4O6agKOfP9xJBEn705dLp0D2CPF8BeQA1Kc30XmLG3J-OvkoKSEEU5EWYTpkn07uVPaZPsvuwR_2aWchvMw2BCKIpgn7NWA8nN6yb85vy3bHUmj5nvDCI9LnBFnb-0xX0JVJjW_0UoElH_HN-OKpJAu210aRclOHlsHs05l9tfiQ0wzLFvPpXZA8pX2qbMlYS7AZ2EOyJ_bmGRHVT4LcxF_ee3x8-SyI3o7OW-xnrdhrsrifw"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-before.jpg" width="200" alt="van-wait: before"></a><br>[`delivery-route.reel`](../evals/edit-bases/delivery-route.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FOPAipQBCncRXdB9pREXalWRIHk9b3u1xciZcO4TpxsRJFzzsxwHpw7fJkMBrPMj8Y9wdlzML9D41GvWIx-NB4hAjYbCEa7LPaSjpzVw45fB8zBo7duNc5DrwN8sJtHsBic3aCxadebBTrA6H7CZM_eFJkzZkEp6VWUFKwplEd3au-oYZobbNYH41rG4c9de7Fu8FkWzDUgzGExEJwSIZG_dT-Hn_8zLee4mPk0hbaiFOO8LO2dqY0Zq6TGB31KakqOPF7wYLLqmVm-MGuu9ThmzvQBDwy8poRJCqbotaRwbXngmORM6APHI44zBVbRa_1DnEBDCRMUTNDrvr7BbTpMKeL5PyUFbyjuOaX4xGXacUXBq2OVFF-Z2qWKgvEkYYxC0LTeS0nxSR6nso6W01pSfOVil9YUvKRQNPGVSOu9amgOH5x9MO0d74RWCpd5CFPLDq9Xuxr8a-e1jfWRbhkjDF4SXpYQ8ipruFYe15Sd0pVIiRkWSEG4Km-ywp9ToZtKd9nc2xUanJVkj8Rkv5kEFPzFuwMa1eolYXmNvNMPxj29p7iDqCip-c_1dgskVaQukft-snb5vlrotZ-sa33QLiQbPRSThDXq50b6JWI5F8iXuXP6h95H-ApVK8JqipweOCHftsM4DqwsD8oSOZxK5Klf_a2Fvh7YYLLNLk_xfcg_spJ8bFDvn_1X7N8G-3GTHyRRd8NYZ9moB5Nal6TOo74oaKF8Fnv7aEdZVJ5U-4exQnnCVME8YfvJUQ0k9jhJGSQp4uQICRnsavIsvVLRRVmUviiqovTYW6iNLRRsK8QHhLNbYbQ37bzac3hNa4raFwVjhbzhqepdHhPRHlM3tKp5n1YWfKfd-nnD6O1iHTSqovY48v3HkURszm5tKp0D2CHG8BeQPWKc30WmLK3R-OvkIKeEEU5Envnxmnzb7BY3yf7LLsJfdjGn_tz3xvss8_oJezUg_xxf8m_WrfN6InHUfG8Y4TKHCWFyxhzzxRd5VPMbLYRH_nd4M65IDOm8nuIoinbS2DqYqcz-mp0PcYYl66nUDki60j511ihMBfgsTAH5cx2i7KjKZ2HS_uW1x8-TywzozGidwXJe-6nIs_8B"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>not landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVNb9w2EL3rVzzI6KmMwG9pDypQBC3cQ29G7pRErVQrokBy7XV_fSFSNoxN4vQiipz3ZobzwfHWLtCSXoWmMJfo0J3bO2qZ4RabC9H6lnGES9c-Oz-EYjM-gtNKBQx2mZ-sfymKOzxMFk9mxWLNkw2Ik8VgNxdh1gGDd1uAwWZ8bxeYCGv6CSG6rSqivUbEOS4WglMiJMqHxM7K4d0l2hJh_te2nOPZzucptjWlGOdlae9sY-1YZzUhmnNWoznK5MDBZPUrU78xG27MOBbe9hGPDLyhhEkKpuhVU_hWHzgmORPmwPGE40yB1fTa_BAncKKECQom6HVfv8FtJk7wzgwo_9YU_ERxzynFZy7zjisKXh-rpPjC1C5VFIxnCWMUgub1XkqKz_I4lU2ynFdN8YWLXdpQcE2haOYrkdd7daIlQvTu0bZ3vBNGKTzPQ5xadni9utXiHzevrXeXdci3zCnmmnCtIeRVNvCtPK4pO2VqkRMzLJCCcKVvssJfU2FOtemKuXcrDDjTZI_E5L7aDBT8zbsDmtSaJWN5g7Izj9a_fKS4g6gpafjP9XYLJFWk0ShDPzm3fF8tzNpPzrchGh-zjR6KScJO6udG-iVhORcol7nz5ofeJ_gK1SjCGoqSHjghv22HcRyY1gdlSRxOJcrce-HWQt8MbLDF5paX1L_lJ6bJpxOa_bP_iv17wn58Kg-SaLphbIpiNIPNrUty59FQVfvTUKS34mhHWdWB1PuHsUoFwlTFAmH7yVENJPU4yRkkOeLkCAkZ3GrLYnTL4p6Ti7LSoarqSgfsLdSmFoquFeIXxItfYU2w7by6S3xPO1VNqCrGKnnDU_WHPCaSPaZuaPXpY5qu-E679fOG0bvFeRjUVRNw5Pu3I4nYvNvaXDoHsEOK4f9A9khx_hCZs7Qm4--Tg5ISRjgRZRHGa_Ztc1vaZPtvuwR_26Wchkvf2xCKIpgXpEFR_pFe8q_Or_N6Jmk6fHdYPM9xQpy8tcesCFWZ1PxKKxFQ_hWRQ5xJe0RJCum8ntNYSXZ651frD2Yusz9nH2IaONl6LrUDkq-0T501CXMBvgpzQH5fhyQ7qvJVmLU_vPf4dXLZAZ0dnbdYLms_VWXxHw"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +12 −11 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FPSLaACRZDCXXQXZE9JlKVaEQWS177u1xciacO4TpxsRJFzzsxwHpwbfJkNRrMuD8Y9wdlzML9D40FvWI1-MB4hAnYbCCa7rvYxHTmrxwO_jViCx2DdZpyH3kb4YHePYDE6u0Nj124wK3SA0cOM2Z69qQpnzIpa0ouoKTitlEd_191QwzQ32K0PxnWMw5_77tG60RdFMJeAsITVQHBKhET51v0SfvnPdJzj0Sx3c-gaSjEt69rdmNaYqUlqfNB3SU3NUcYLZiZrnpn1C7PlWk9T4cwQcM_AW0qYpGCKXmoK19UZxyRnQmccjzjOFFhDL-0PcQInSpigYIJejvUNbtdhThEv_zmidaK45ZTiE5dpxxUFb_IqKb4ydUgVBeNJwhiFoGm9lZLik8ynso2W01pTfOXikLYUvKZQNPGVSOutOtESPjh7b7ob3gutFB6XMcwdy15vdjP41y5bF-sj3TJGGLwmvK4h5EW2cJ3M15S90o1IiRlXSEG4qq-ywp9ToU-N7otlsBs0OKvJEYnZfjMJKPiLdxka1eo1YXmLstf3xj29p7iHaChp-c_19iskVaStUfphtnb9vlrobZit63zQLiQbAxSThJ3Uz40Ma8RyLlCuS-_0D72P8A2qVYS1FCXNOCHftsM0jayuM2WNHE4lytSv_trC0I5sNMVu16f4PpQfWU0-ntAen-NXHN8TjuNTmUmi7cepLYpJjya1LkmdR31VHU1fxN7O7SirxpPm-DBWKU-Yqpgn7DjJ1UBij5OUQZIiTnJIyGg3UxbplYouyqr2VdVUtcfRQl1soWA7IT4gnN0Go73pls2ew2vaqWp9VTFWySueat7lMRHtMXVFa07v0-qKH7RrP68Yg12tg0ZTtR4533_kJGJ3du9S6WRgjxjDX0AOiHF-F5mytEXjr5ODkhJGOBFl4adL8m23e9wk-y-7CH_ZxZz68zAY74vC6yfEEVB-ji_5N-u2ZbsjcdR8bxjhcQkzwuyMyfPFV2VU8xuthEf5d3gzrkgM6bLdxVEU7aSxlZmpzP5anA9xhiXrqdQyJF3pmDpbFKYCfBamgPy5jVGWq_JZmLR_ee3x8-QyI3ozWWewnrdhrsrifw"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +10 −10 | <a href="https://muskec06.github.io/tinyreel/playground/#z=jVXLbt02EN3rKw5kZFVG4FPSLaACRZDCXXQXZE9JlKVaEQWS177u1xciacO4TpxsRJFzzsxwHpwbfJkNRrMuD8Y9wdlzML9D40FvWI1-MB4hAnYbCCa7rvYxHTmrxwO_jViCx2DdZpyH3kb4YHePYDE6u0Nj124wK3SA0cOM2Z69qQpnzIpa0ouoKTitlEd_191QwzQ32K0PxnWMw5_77tG60RdFMJeAsITVQHBKhET51v0SfvnPdJzj0Sx3c-gaSjEt69rdmNaYqUlqfNB3SU3NUcYLZiZrnpn1C7PlWk9T4cwQcM_AW0qYpGCKXmoK19UZxyRnQmccjzjOFFhDL-0PcQInSpigYIJejvUNbtdhThEv_zmidaK45ZTiE5dpxxUFb_IqKb4ydUgVBeNJwhiFoGm9lZLik8ynso2W01pTfOXikLYUvKZQNPGVSOutOtESPjh7b7ob3gutFB6XMcwdy15vdjP41y5bF-sj3TJGGLwmvK4h5EW2cJ3M15S90o1IiRlXSEG4qq-ywp9ToU-N7otlsBs0OKvJEYnZfjMJKPiLdxka1eo1YXmLstf3xj29p7iHaChp-c_19iskVaStUfphtnb9vlrobZit63zQLiQbAxSThJ3Uz40Ma8RyLlCuS-_0D72P8A2qVYS1FCXNOCHftsM0jayuM2WNHE4lytSv_trC0I5sNMVu16f4PpQfWU0-ntAen-NXHN8TjuNTmUmi7cepLYpJjya1LkmdR31VHU1fxN7O7SirxpPm-DBWKU-Yqpgn7DjJ1UBij5OUQZIiTnJIyGg3UxbplYouyqr2VdVUtcfRQl1soWA7IT4gnN0Go73pls2ew2vaqWp9VTFWySueat7lMRHtMXVFa07v0-qKH7RrP68Yg12tg0ZTtR4533_kJGJ3du9S6WRgjxjDX0AOiHF-F5mytEXjr5ODkhJGOBFl4adL8m23e9wk-y-7CH_ZxZz68zAY74vC6yfEEVB-ji_5N-u2ZbsjcdR8bxjhcQkzwuyMyfPFV2VU8xuthEf5d3gzrkgM6bLdxVEU7aSxlZmpzP5anA9xhiXrqdQyJF3pmDpbFKYCfBamgPy5jVGWq_JZmLR_ee3x8-QyI3ozWWewnrdhrsrifw"><img src="https://muskec06.github.io/tinyreel/media/edits/van-wait-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +10 −10 |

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
- # The delivery route: a van leaves the depot, follows the road round its corners and stops to drop a parcel at each house.
- reel 640x360 19.5s bg=#0e1a2e poster=12 sub=words
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ reel 640x360 auto bg=#0e1a2e poster=12 sub=words
+ part 20.5s delivery
+ # The van leaves the depot and drops a parcel at each stop.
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
- reel 640x360 19.5s bg=#0e1a2e poster=12 sub=words
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ reel 640x360 20.5s bg=#0e1a2e poster=12 sub=words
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
- reel 640x360 19.5s bg=#0e1a2e poster=12 sub=words
- words stage 4.7s,7.7s,11.5s,14.1s,16.7s "depot,route,bakery,school,library,done"
- follow van 12.6s..14s path=road to=79% turn ease=inout
- follow van 15.2s..16.6s path=road turn ease=inout
- color c 14.1s #8a97ab>#ffd166 prop=stroke
- words n 7.8s,11.5s,14.1s "0,1,2,3"
- sfx 14.1s pop
- sfx 16.7s success
- say 14.1s "And the library."
- say 16.7s "Three parcels delivered before lunch."
+ reel 640x360 20.5s bg=#0e1a2e poster=12 sub=words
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVVLjuM2EN3rFAX1MhyCP8nSBFpkk6yyCDAXoKXSB2GLBkm32jlVn2FOFpCU3bbTi6xos-q9evWh6gV-zM5uoNcBeh36-TuEGcHrV4SQLQEkI1Cz5KMqGHByiP5XcKgNnLTTR2u0J-AtyOxVMzDxDHbCMKO7QieLHsazCzP6QAuHaKBW7F3WDHhLKw_HqXthyLVAOFkf0HW8oTX487HbrBt8UQR8DxCWYBCkYEQqKJ9SKMEv_2AnBGy4THPoDozBuBjTvWCDOB4yhw96yhy1gPKaxw7mhyu4voEbofU4Fg77AJOz53UARkTbpBTU7iSlamRfLL1dcwHRQc2IqGs4e3SZvRLgg7N_Y_fSNwMfsDjpMIOWDMo_WwaiZfCXaBitgDcM1IHHq_IGUqjlOMK2DGHuRI682hVh0H7uKlLvfPV_-b6pL_iOqun_D5-q7vgkZ3BgUEn2SDaOA6_rnUx-RWaWFeGVRx1ENCqdktVPNbnKyd0yHFStiOQHKCX7-bHP2c-Pa8P2SFewXvvZug7XYQ8notIULp734R4EX8MJqCpBRMOgVNXPj--3sX2Ot6P3eD5oF3L3p1gWwlsG2jm7fRvstmasUrfY7TiwcSz6xfUG4aiNgTYOFYPmxt_o6licrLlkIig5i4kcgHN1dwrgQiVo-t82-ykh-beyfGCEZe1ivKIY9YD5RZH8JpinlNHKF-nJ7Q9F0caTA1WecEZbT3hFa__5bsjk9NsSLiQ2h8TGkFi3shic3tJkc1p5SiWVvhitMXbL6X5eQxyyLrqGs1sLP74nI2yztX6GN2s6RlWWOyU9lFZU-GJe0s0h_k7WV04Mh0PyaOJtTsRw4JIKnyeIPI7RLjR-iWJ-lHJJ-ZPUO8Mutr4XG83PajOrqiDVi1J-oPUT651hZ1XVHWuq81c1eBXECEi4BG99BiQif-579L4ovL5AbObtM5mikpT4EmA0C3pYVtDQn90bQq-NwQH07ctOy8TxC4stKv_IbYbT2RgfCdJYx52xzdYgbPryCPhx3SJhXly4XNfHTUBcFB5mdPiI-y2AX94_AZ9i52Wa0RE4nq_oJSt4Q3fJq8ufbHik-93G4OPyhjfCh20EdgRtDC2LfwE"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-before.jpg" width="200" alt="throw-no60: before"></a><br>[`projectile.reel`](../evals/edit-bases/projectile.reel) | does not compile | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZVNjuM2EIX3OkVBvYyG4J9keQBt06sACZIL0GLJEkKLBklZ7ZwqZ8jJApKy22709GJWtIt836tikZRDNNBI-iYaCqz2cDh2LxSZ4ghn6wO6jknSgl8O3Wqd9sUL_KlOCEYtcz-CPyPq7xBGBFn_9y-E0dkVjJq1h0G5MKKDMKo5rRD0toIURcC3AGEKBkFwWgkJ5V9JrGYNvQr9WIKf_sGOc1hxOo6h21EKw2RM94It4rADNfejdd1p0tpgJvqgjpnYcCh_V04drFEbiu1uqOaOarlSw_BD1Oud9erUZQrXn0cJemfFnfgCJFGJL0CyvoPipn8BGgbNmuYDyGEf4OjsMmugFd-36QDITSKEbEVfTL2dc6_QQUMr3jSweHTZq-bgg7N_Y_fSt5ppLM4qjKAEhfK3PQW-p_AHbympgbUU5I7FUHkXbQWukw5jx7PzbGcErfzY1VWz8WT9wBOMwo5CLegzbCsyw8RnMDPNCCcW86h4K9MoaPODdPJOGwaykZVgu-d2iU97hLPeXHhMMLnE8dHlKc-bC4e65hVvae7ldxiWeGt8-Oj33EoflAu5Sce4GxXbU1DO2fWbtuuctVLevfeDpsNQ9JPrDcJBGQP72HsK7Z3fqvpQnK25ZhCUjMZCdsCYfBg5MC6TNP3ft9soIK3fi_KJCNPcRb-iGJTGfOOrfEupJ4SS2hcne_l8BgZnTx2tOC20U2s6YIzUnhBBhC8Ga4xdcznvYYhnp4tLw-Lmwg9vaRLW0Vo_wsWajhJZjJPG7bmoSeNzevnOV8cUIjH8vuwVWrLbAsf8-10jaHVilWEpTsiesEdpTJsT_iiQdQ4Rwnj0yfU9RGVa_1jhw8RWo6wfaozTH4tMfideGQ5Jl-S1z4IE8kvfo_dF4dUV0p7f3uHkWqX3eAowmAk9TDMo6Bd3QeiVMahBwXl7ZEmZGL_Q2IPbcwnnxRgfAelcxs_AOlqDsKrrs2BzDRDGyYUraDw6RH9PIH9URnT4rPvVunD9NkwXvEngaNHfLxLYAZQxpCz-Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +23 −22 | <a href="https://muskec06.github.io/tinyreel/playground/#z=bVRLjts4EN3zFAX1MhqCP_0SaJusshhgLkBLJYkIWzRIutXOqXKGnGxASnbsRla0i_U-fCzxBf5bvNtAryMMOg7LZ4ipEEBHkCzXVQUjzh4xfAGP2sJZe31yVocSNhOX1DA7s84wXXxcMERKPKKFWrF3WTPgVYDT3L8w5FognF2I6HuuIFxO_eb8GAiJ-B4hmmgRpGClVFB8cFZAMD-xFwI2NPMS-4YxmIy1_Qu2iFOzc4So552jFlDcrB5g3tzA9R3cCq2niXgcIszeXdYRWCm6NttXR5OUqpUDMYNb94DQQ81KUddwCeh39kpAiN79wP5laEc-IjnruICWDIrvHQPRMfhXtIxWwFsGquGpVNxBCrWcJtjMGJde7MqrWxFGHZa-KuuDT1UPfJIzaBhUkj2TTdPI6_ogk38js2ZFeOXJRylalVfJ6g9nuNnZ07UcVK1KyRsoJPv965brIXDD6HVYnO9xHQ8VkQxmlbQ-qjz5vKkIqCpRipZBoarfvz7fJ-uj3oE-9ELUPu6XNKc0St4x0N677Z_RbeuOVequ3U0jmyYyGD9YhJO2Frp09wzaO3-rqxM5O3vdiaDgLB2kAc7VwyqAC5Wh-X_XHquE3N_J4okRzNonPUImPeI--OU-uixQymgVSP4yjnlWtA1lQ1UoOaNd-DPY5ez1m4nXMt1GmcIqyOj1lqeO0ypQKqkMZHLWum0_458ypIHqU2u8-JWE6T1vwrY4FxZ4c7ZnVO0e52yC0oqKQBaTK036nXdfeWk5NLmjTdXdhKogG6aUC9p9sPGwcRhR1YORfNC_OXkVpU1573CZ1DIgE4XLMGAIhAR9hZTj_SHJqmV-UEyEyRoMYFbQMFz8G8KgrcUR9P15o0Xm-MRSUMW3PWc4X6wNiSBPVFwwWbQIm74-Aw7VCHExPl5vb-jdgNXrGGBBj8-4ry51T-YNbxCYHYb7JwBuAm0tLcj_"><img src="https://muskec06.github.io/tinyreel/media/edits/throw-no60-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +8 −14 | no answer |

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
+ words stage 4.8s,7.4s,10.9s,15.6s "parabola,gravity,30°,45°"

GPT-6.2 Sol
- # Throw and catch: the same throw at 30, 60 and 45 degrees; real parabolas, so 30 and 60 land together and 45 goes furthest.
- reel 640x360 19.5s bg=#0e1a2e poster=18.6 sub=words
- text title 320,34 "Throw and catch" size=22 weight=700 fill=#e8eef7
- text stage 320,62 "parabola" size=17 weight=600 fill=#82aaff
- path a60 "M90 290 Q280.5 -40 471 290" stroke=#b48cff width=2 fill=none dash=5,6
- line m1 471,284 471,306 stroke=#c8d1de width=2
- text l1 464,317 "30° and 60°" size=13 fill=#c8d1de anchor=end
- words stage 4.8s,7.4s,10.9s,15.6s "parabola,gravity,30°,60°,45°"
- fade g 4.8s..5.2s
- hide g 7.2s
- fade m1,l1 7.8s..8.2s
- words l1 13.2s "30°,30° and 60°"
- draw a60 10.9s..13.1s
- follow ball 10.9s..13.1s path=a60 turn
- sfx 10.9s whoosh vol=0.4
- draw a45 15.6s..17.6s
- follow ball 15.6s..17.6s path=a45 turn
- sfx 15.6s whoosh vol=0.4
- fade m2,l2 17.6s..17.9s
- sfx 17.6s success
- say +0.3s "At sixty degrees it flies higher, but lands in the very same spot."
- say +0.3s "Forty five degrees goes furthest of all."
+ reel 640x360 15s bg=#0e1a2e poster=14.8 sub=words
+ # Same launch speed: the 45° throw lands farther than the 30° throw.
+ text title 320,34 "Throw and catch" size=22 weight=700 fill=#e8eef7 anchor=middle
+ text stage 320,62 "Parabola" size=17 weight=600 fill=#82aaff anchor=middle
+ text stageG 320,62 "Gravity" size=17 weight=600 fill=#82aaff anchor=middle
+ text stage30 320,62 "30°" size=17 weight=600 fill=#4ea3ff anchor=middle
+ text stage45 320,62 "45°" size=17 weight=600 fill=#ffd166 anchor=middle
+ line m1 471,284 471,306 stroke=#4ea3ff width=2
+ text l1 464,317 "30°" size=13 fill=#4ea3ff anchor=end
+ move title,stage 0s..0.5s from=0,20
+ hide stage 5.6s
+ fade stageG,g 5.6s..6s
+ hide stageG 8.7s
+ hide g 8.7s
+ fade stage30,m1,l1 8.7s..9.1s
+ hide stage30 12.2s
+ fade stage45 12.2s..12.6s
+ draw a45 12.2s..14.2s
+ follow ball 12.2s..14.2s path=a45 turn
+ sfx 12.2s whoosh vol=0.4
+ fade m2,l2 14.2s..14.5s
+ sfx 14.2s success
+ say +0.3s "Forty-five degrees goes furthest of all."

Gemini 3.8 Flash
- # Throw and catch: the same throw at 30, 60 and 45 degrees; real parabolas, so 30 and 60 land together and 45 goes furthest.
- reel 640x360 19.5s bg=#0e1a2e poster=18.6 sub=words
- path a60 "M90 290 Q280.5 -40 471 290" stroke=#b48cff width=2 fill=none dash=5,6
- text l1 464,317 "30° and 60°" size=13 fill=#c8d1de anchor=end
- words stage 4.8s,7.4s,10.9s,15.6s "parabola,gravity,30°,60°,45°"
- words l1 13.2s "30°,30° and 60°"
- draw a60 10.9s..13.1s
- follow ball 10.9s..13.1s path=a60 turn
- draw a45 15.6s..17.6s
- follow ball 15.6s..17.6s path=a45 turn
- sfx 15.6s whoosh vol=0.4
- fade m2,l2 17.6s..17.9s
- sfx 17.6s success
- say +0.3s "At sixty degrees it flies higher, but lands in the very same spot."
+ # Throw and catch: throws at 30 and 45 degrees; real parabolas, with 45 going furthest.
+ reel 640x360 15s bg=#0e1a2e poster=14 sub=words
+ text l1 464,317 "30°" size=13 fill=#c8d1de anchor=end
+ words stage 4.8s,7.4s,10.9s "parabola,gravity,30°,45°"
+ draw a45 10.9s..12.9s
+ follow ball 10.9s..12.9s path=a45 turn
+ fade m2,l2 12.9s..13.2s
+ sfx 12.9s success
```

</details>

### heart-100

> Make the heart beat faster, 100 beats a minute: the squeeze, the drum and the counter should all match.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9k-M2DO31KzDaMjwOSX3RN6PiZidFiuvSJB0lQRazsqiI1Hp9vz7DD3nPe7NdGsuk8B4eAAF4gj8nhAnV5jpU7isoWPfLCm5SDuy_O-IPtKCWATac1RtaAt1szACb2ZcB3IQw78s5mvhTZ4YbAQUXs2hnNnCb6pGAJ7f-Wi-7Q5ptiDPUJXsragZC0MpCd26fGHIlEFZjHW6tYGD3rr2abbCg9kGb9rJb3WeZwzcHTrsZoRCMFCXkD3HkYPUPbIWAK-rz5NqGMRj1PLdPKBHHJjJYp86RoRaQ-8ATkDcHsL4DpVBqHLNVuSk6gvy7YAxExeCZCwb-4J-8YMDrCriQ8MxlDVw08WWZjKoKnu8XvIwGRUIIGSn8M_AnH3_nRwRVKcshRtCtF29A-IlBzo6w5a9hj-MYEStuASG4gPwoyBG2uFsPp-GU9Xrr56PCZcOI11XKaLSYBcG6zbxg-1SiKsYRrnpwU1vAoOzUlqQ-GPxXEQhE-QlBDOpXgqB5nqGqvfcS8iDm0FslvadxYOMIaukns7XWqc2l_ESkKEvIvYiPwHHsiq54BCbNigfFUkCdjGOQ9_cipqSRnxh0kYCf3hlS6Q6DyCCk_GgQPrLQOpB_9x1yqmEqGMw1fKn9bw2ThLmCL0Xpj5UIBy5hEv-rVX4vUIXIpLoX6L2C_xi9tHEc9GqN_7JsVAPGDiWxy5illNHKZrGdU-vRkyXSEs5pbQkvKbeEN34ahG4kvpdJqDgJgyVNFbIph3lmezWnpgdGi-DgZIFRygGVxbZT_QuYTZ_10qYueQB595SWtLDAPVhKsFe9nNuyjgR6Mbv7yDBs-8UmrBAenL_Q3Ldi21TwauaW0TomIEqfZ6I4UQKkpVTS0mZ21QukOyospZxRYcEPww1XVK5tooBZL6i2Q0FqwcgdEtLNpOOkExAySCkXifx-633ygsoH9uozdlH6-NQ1fXyhIpTy2pfkJ0hSsF6IHyehYpTyhkqb9WZf4lziTZR08mBGaVNlmVU3YKG-f5l9S2XQNq0dAqrzCfeLxPcpmBFu3m7U1tE8oH9jIeN_vK8n4u2X9wWlzspndxniv0fc76qfwjYCi8tg0zZz02b28_TTPnMGVt2_wL6CebudcSEPNGndLeDlqvdleJ1MGnePbr-lUI-16HNsAV9xu0U1yufArvoFPwAdbGgdiRvZZypkyOIrLu4Go37Fj8s1z_4D"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-before.jpg" width="200" alt="heart-100: before"></a><br>[`heartbeat.reel`](../evals/edit-bases/heartbeat.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVVNj6Q2EL3zK0rMMV7LNh_tjsQhWkVKDnvLJbkZKBpnaJvYZntmf31kbHq2ZzW3vQCGeq9eVVFVT_DXjDCjcqFHFX4FBet2XSHMKoD_b0P8hh6UGcHhol7QE-gXa0dwdjMjhBlh2cwlmcRTb8dXAgqu1uhgHQSnBiQQyT1wxuInbbaAtHCIC7Q1e6laBkLQxkN_6Z4YciUQVusDuk4w8Fvf3awbPaht1La7bl4PRRHwJUDQYUGoBCNVDeVDLCV4_Q07IeCG-jKH7sQYTHpZuieUiNMpMfigLomhFVDG4DOQnw5gewdKodQ0FasKc3IE5RfBGIiGwWcuGMRDvPOKAW8b4ELCZy5b4OKUPtbZqGng8_0Fr5NBlRFCJop43_mzj3_KI4KmlvWYIujXazQg_MygZEfY8sewp2lKiBXdjhBcQHkU5Ahb3K3H83guBu2G5ahyfWIk6qplMjLWIPjg7DN2TzWqaprgpscwdxWMys9dTdqDIf4ZO4GoPyBIQf1IsGteFmja6L2Gchdz6G2y3vM0smkCZYbZus4H5ULOT0KKuoYyingPnKa-6qtHYNas-K5YCmizcQry_l2klJzkBwZ9IuDnN4ZcusMgMQgp3xvsP9nePlB-iR1ybmGuGCwtfGrjtYVZwtLAp6qOx0bsBy5hFj_VqrwXqEFkUt0L9FbBf602XRoJg1rTU1FMasTUoSR1GfOUMtr4IrVzbj169kR6wjltPeE15Z7wU5wGezeS2MtkrzjZh0ueLMSpgGXhB7XkpgdGq93B2QOjlAMqj12vhmewTl-06XKXPICie0qFoJUHHtFSgr9pc-lalhi0sVt4TzG67eofwOUzLWMvdnHKfbVLx2ibUpDELwtRnCgB0lMqae0Lv2oD-R0VnlLOqPAQx6HDFVXoTknBog0qd0jITZi495T0C-k56QXsOaSUi0x-fxt98orKB_bmI3ZRxwDVLf9-e00o5W0syneQrGC9kjhQ9ppRyk9U-mKwm0mTiZ-SpHMEx7IwVhRevQLbS_y33VyuhPZ5-xBQfUx53CexVcFO8BrtJu0DLXf0L2zP-Z9vW4pEe_O2p9RFxfSaMT094n5Xw7wvJfBoRp-XWpid3S7zd2stWFj18AzbCvbl9YKGPNDkrWcgylVvO_E22zzxHt3-lkM9tmNMsgf8iu41qVExB37Vz_gI_AMdEtAhL9KUn9h582ZGhyMEfY2L-liuZfE_"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>not landed · +5 −5 | <a href="https://muskec06.github.io/tinyreel/playground/#z=1VZLj6Q2EL7zK0rMMYxlm0fTkTgkq0jJYU_JJbmZxjTWACa22ZnZXx-VbejHZhLtZi65NO1y1VdP6sNIOUJV0Je8oiBWp6E9Nw9UMsElLNo6aRpOwa5t86xNZ0GsndLNtFp1Spx8ceCUGyXknGZ5Aelvg4RBCuNaKVwKVn2WDefwLNV5cM2BUujVODYPspayP4CYT4M2zaS6bpRJLzoZ8aglhJLSJskijAPGyMHCsk7Lo5i7x3Gdzza4R5n3XnFI8RCdssPmtNqd1lyIvr9z6lEw2h3lKvSvQ_Fh_erEWe5YXvS1YItwQ6gipB85pcBLCh8Yp4AHfLKcAqtKYLyGD6yugPFDuCyiUlnCh13AiqCQRwteBwh8evzo4490a09Z1EWXnJQ5jTLkBcWBZmhU1EFp1rME64x-ks1DIUXe9_CsOjc0OXTCDk2RVbEuI5QVGhd3BSmju2Pf0UsVrBPGbb4F845rDlVUDq72ex4CO9T3CmGc_Hzs0zSoTZSTow0aoffkaAkpCI86XlhHjau-1paQmhTxIvSIktzj1zaZ9Kd76dFCb_TU0IxTkMLKRq8ueYCfxGkIbpQFSiqw8qTnzn6PluA02D9XKT9LEHO3iYwcxQtJ7EmMm5tL4MB8EDXYZzWfG14Fb2rWqwNt1FnNDac0Y0eadGadbLQN71b6RFJol6lhlMInPTaUVFfZZ-OYCZYJfqmAXdQMUUY4AlGMAheJkYsUrmEhglHNUpgthDhGSWLFK2BTIP1dryamoywI36AMRIuBu0H6YQHdwyvq9co6koIRDjcL9TDfYbEh_cVtRbMZGs6hYHgSZ4HRzl34twGwW4AfR607WNTpycK6gH55PcsZhAXlYBHWSgtuMHo9Dz4uX5k9Fkq3ZYWjAK3uXv2ywtu4ZXT3erseUPJNq2bSs3La3KJF4TcBYpS3aCj5326uUO9lgjjxkNKNjeov2aj_-5os0nh7ziIr4HBOal4vheE7Qnfsjncg_319RgQcEw_AizcAQtrvuX9DBYMlL4rbWS33tNu8zd95cW9JBwB2vCDc0lIbEHhd3yv4MXRGnCSkHysK_FjBkFMYK3is8LeCoYaxhMe8wGPJ_YHVMPB31Ur3BpVS0lrsDbp08CSWxuh17iJhXZZEYK18Y6Rdznf-udkCKCaEk0M0uLksyUZmlxcdZYRUhNkbRtnc3vFJ_u98QgMJ1P_EJphG1o5Zy7KWR18bmUSZJxN-xyXFW1zCC3QvnmO_QxUKDOLKIPpepgzf6avET3qdw6KoLCEHNKOYxMZP1n_Szn7dh_IgOSENCHw7kC6E757XwOSu-eCKWn6I5rErYAf9jCFuHwECd4td1JN8A-BnaWR2FUfYRzhBwzp3Rnbg1CQvG2qnuJomfwE"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +48 −24 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9k-M2DO31KzDaMjwOSX2YzoyKzE6KFNelSTpKgixmZVEhqfPu_foMP-Q97812aSyTwnt4AATgCf6cEWZU1veo_K-gYNuvG_hZeXD_7ojf0YFaR7C4qFd0BPrFmBGs2dcR_Iyw7OslmYRTb8Y3AgquZtXeWPBWDUggkLtwrdfdIy0s4gJtzV6rloEQtHHQX7onhlwJhM04j7YTDNzedzdjRwdqH7XprrvTQ1F4fPXgtV8QKsFIVUP5EEcJTn_HTgi4ob7MvjsxBpNelu4JJeJ0SgzOq0tiaAWUIfAM5KcD2N6BUig1TcWm_JwcQflVMAaiYfDMBYNwCE9eMeBtA1xIeOayBS5O6WWdjZoGnu8XvE4GVUYImSjCM_JnH3-XRwRNLesxRdBv12BA-JlByY6w5c9hT9OUEBvaiBBcQHkU5Ahb3K3H83guBm2H5ahwfWIk6KplMlrNiuC8NS_YPdWoqmmCmx793FUwKjd3NWkPhvBVRAJRf0KQgvqZIGpeFmja4L2GMoo59DZZ73ka2TSBWofZ2M55ZX3OT0KKuoYyiPgInKa-6qtHYNaseFQsBbTZOAV5fy9SSk7yE4M-EfDzO0Mu3WGQGISUHw3iRxZbB8qvoUPOLcwVg6WFL234bWGWsDTwparDsRHxwCXM4n-1Ku8FahCZVPcCvVfwH6PXLo2DQW3pX1FMasTUoSR1GXOUMtq4IrVzbj16dkQ6wjltHeE15Y7wU5gGsRtJ6GUSK07iYMlThVjlsSzcoJbc9MBoFR2cHTBKOaBy2PVqeAFj9UWvXe6SB1BwT2lNhQMewFKCu-n10rWZQK9m9x8ZRrtfXcYKQSsH5QstQyt2nDH4ZpaO0TZlIGlfFqI4UQKko1TS2hVu0yvkOyocpZwFFWEaWtxQ-e6UFCx6RWUPCbkHE3fMSL-QnpNeQEwhpVxk8vtt8MkrKh_Ym8_YRR0CVLf89cWSUMrbUJMfIFnBdiVhnsSSUcpPVLpiMPuaBhM_JUnnAA5VYawonHoDFiv8l9ltLoR2efEQUH1IeVgloVPBTPAW7CbtPC0j-hcWc_7H-4IiwX59X1HqokJ61zH9e8T9roY57iNwuI4u7zM_W7Nf5h82mjew6eEF9g3M69sFV_JAkxfeCkGuel-Ht9nkgffo9rcc6rEYQ5Id4De0b0mNCjlwm37BD0APFp0naSeHTMUMhdab93W0OH7crmXxHw"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVU9k-M2DO31KzDaMjwOSX2YzoyKzE6KFNelSTpKgixmZVIhqfPu_foMRcp73pvt0lgmhffwAAjAE_w5I8yoXOhRhV9BwbpdVwizCuD_3RC_owdlRnC4qFf0BPrF2hGc3cwIYUZYNnNJJvHU2_GNgIKrNTpYB8GpAQlEch-vtdkC0sIhLtDW7LVqGQhBGw_9pXtiyJVAWK0P6DrBwG99d7Nu9KC2Udvuunk9FEXA1wBBhwWhEoxUNZQPcZTg9XfshIAb6sscuhNjMOll6Z5QIk6nxOCDuiSGVkAZA89AfjqA7R0ohVLTVKwqzMkRlF8FYyAaBs9cMIiH-OQVA942wIWEZy5b4OKUXtbZqGng-X7B62RQZYSQiSI-d_7s4-_yiKCpZT2mCPr1Gg0IPzMo2RG2_DnsaZoSYkW3IwQXUB4FOcIWd-vxPJ6LQbthOSpcnxiJumqZjIw1CD44-4LdU42qmia46THMXQWj8nNXk_ZgiF_FTiDqTwhSUD8T7JqXBZo2eq-h3MUcepus9zyNbJpAmWG2rvNBuZDzk5CirqGMIj4Cp6mv-uoRmDUrviuWAtpsnIK8vxcpJSf5iUGfCPj5nSGX7jBIDELKjwb7R7a3DpRfY4ecW5grBksLX9r428IsYWngS1XHYyP2A5cwi__VqrwXqEFkUt0L9F7Bf6w2XRoHg1rTv6KY1IipQ0nqMuYpZbTxRWrn3Hr07In0hHPaesJryj3hpzgN9m4ksZfJXnGyD5Y8VYhTAcvCD2rJTQ-MVruDswdGKQdUHrteDS9gnb5o0-UueQBF95TWVHjgESwl-Js2l64ViUAbu4WPDKPbrj5j0-gqX2gZW7HjjME3u3SMtikDSfuyEMWJEiA9pZLWvvCrNpDvqPCUchZVxGnocEUVulNSsGiDyh0Scg8m7j0j_UJ6TnoBewop5SKT32-jT15R-cDefMYu6higuuWvby8JpbyNYf4AyQrWK4nzZC8ZpfxEpS8Gu5k0mPgpSTpHcKwKY0Xh1RuwPWl_2c3lQmifFw8B1ceUx1USOxXsBG_RbtI-0HJH_xJrDeUf7wuKRHvzvqLURcX0mjH9e8T9roZ530fg0Yw-77MwO7td5h82WrCw6uEFthXs69sFDXmgyQvPQJSr3tfhbbZ54D26_S2HeizGmGQP-A3dW1KjYg78ql_wAzCAQx9I2skxU3uGYuvNmxkdjh-3a1n8Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/heart-100-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # The heartbeat: a pump that squeezes and relaxes, blood round the lungs and the body, a monitor trace, beats a minute.
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- count bpm 17.6s..19.5s 0..75
- say +0.3s "At rest, that is about seventy five beats a minute."
+ # The heartbeat: a pump that squeezes and relaxes, blood round the lungs and the body, a monitor trace, beats 100 a minute.
+ scale heart 3.9s..22.3s 1..0.88 swing=60 ease=inout origin=200,190
+ drums 3.9s..22.3s "k." bpm=100 vol=0.6
+ count bpm 17.6s..19.5s 0..100
+ say +0.3s "Here, it beats about one hundred times a minute."

GPT-6.2 Sol
- # The heartbeat: a pump that squeezes and relaxes, blood round the lungs and the body, a monitor trace, beats a minute.
- reel 640x360 22.5s bg=#0e1a2e poster=20 sub=words audio=music
- text title 320,34 "The heartbeat" size=22 weight=700 fill=#e8eef7
- text stage 320,62 "pump" size=17 weight=600 fill=#82aaff
- text bpm 200,190 "0" size=28 weight=700 fill=#fff
- text per 200,212 "a minute" size=12 fill=#ffd9d9
- path trace "M60 296 h30 l6 -6 l6 6 h8 l5 -34 l6 52 l5 -18 h20 l6 -6 l6 6 h8 l5 -34 l6 52 l5 -18 h20 l6 -6 l6 6 h8 l5 -34 l6 52 l5 -18 h20" stroke=#5ee08a width=3 fill=none join=round cap=round
- fade title,stage 0s..0.5s
- words stage 3.9s,8s,11.6s,14.1s,17.5s "pump,beat,lungs,body,monitor,rate"
- scale heart 0.3s..0.9s 0..1 ease=back origin=200,190
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- spin a1,a2 8.2s..10.2s 360 repeat=7 ease=linear origin=470,130
- fade body,bl,b1,b2 11.6s..12s
- spin b1,b2 11.8s..13.8s 360 repeat=5 ease=linear origin=470,240
- draw trace 14.1s..16.5s ease=linear
- fade bpm,per 17.5s..17.8s
- count bpm 17.6s..19.5s 0..75
- say 0.5s "Your heart is a pump, about the size of your fist."
- say +0.3s "It squeezes, then relaxes, again and again."
- say +0.3s "Each beat sends blood through the lungs to pick up oxygen,"
- say +0.3s "and then out around the whole body."
- say +0.3s "A heart monitor draws every beat as a spike."
- say +0.3s "At rest, that is about seventy five beats a minute."
+ reel 640x360 auto bg=#0e1a2e poster=20 sub=words audio=music
+ text title 320,34 "The heartbeat" size=22 weight=700 fill=#e8eef7 anchor=middle
+ fade title 0s..0.5s
+ part 11.7s pump-and-lungs
+ text pump 320,62 "pump" size=17 weight=600 fill=#82aaff anchor=middle
+ text beat 320,62 "beat" size=17 weight=600 fill=#82aaff anchor=middle
+ text lungsStage 320,62 "lungs" size=17 weight=600 fill=#82aaff anchor=middle
+ fade pump 0s..0.5s
+ hide pump 3.9s
+ fade beat 3.9s..4.2s
+ hide beat 8s
+ fade lungsStage 8s..8.4s
+ fade heart 0.3s..0.8s
+ move heart 0.3s..0.9s from=0,20 ease=out
+ # Each beat is 0.6 seconds: 0.3 to squeeze and 0.3 to relax.
+ scale heart 3.9s..4.2s 1..0.88 swing=26 ease=inout origin=200,190
+ drums 3.9s..11.7s "k." bpm=100 vol=0.6
+ spin a1,a2 8.2s..10.2s 360 repeat=1 ease=linear origin=470,130
+ say 0.5s "Your heart is a pump, about the size of your fist." rate=220
+ say +0.3s "It squeezes, then relaxes, again and again." rate=120
+ say +0.3s "Blood picks up oxygen as it passes through the lungs." rate=200
+ part 10.8s body-and-rate
+ text bodyStage 320,62 "body" size=17 weight=600 fill=#82aaff anchor=middle
+ text monitorStage 320,62 "monitor" size=17 weight=600 fill=#82aaff anchor=middle
+ text rateStage 320,62 "rate" size=17 weight=600 fill=#82aaff anchor=middle
+ path heart "M200 250 C120 200 120 130 165 128 C186 127 200 140 200 155 C200 140 214 127 235 128 C280 130 280 200 200 250 Z" fill=#e5484d
+ text bpm 200,190 "0" size=28 weight=700 fill=#fff anchor=middle
+ text per 200,212 "beats a minute" size=12 fill=#ffd9d9 anchor=middle
+ circle lungs 470,130 48 fill=none stroke=#4ea3ff width=3 dash=4,6
+ text ll 560,134 "lungs" size=15 fill=#9fd0ff anchor=start
+ circle a1 470,82 6 fill=#4ea3ff
+ circle a2 470,178 6 fill=#4ea3ff
+ path trace "M60 296 h30 l6 -6 l6 6 h8 l5 -34 l6 52 l5 -18 h20 l6 -6 l6 6 h8 l5 -34 l6 52 l5 -18 h20 l6 -6 l6 6 h8 l5 -34 l6 52 l5 -18 h20" stroke=#5ee08a width=3 fill=none cap=round
+ fade bodyStage 0s..0.3s
+ hide bodyStage 2.4s
+ fade monitorStage 2.4s..2.7s
+ hide monitorStage 5.8s
+ fade rateStage 5.8s..6.1s
+ scale heart 0s..0.3s 1..0.88 swing=36 ease=inout origin=200,190
+ drums 0s..10.8s "k." bpm=100 vol=0.6
+ fade body,bl,b1,b2 0s..0.4s
+ spin b1,b2 0.2s..2.2s 360 repeat=4 ease=linear origin=470,240
+ draw trace 2.4s..4.8s ease=linear
+ fade bpm,per 5.8s..6.1s
+ count bpm 6s..7.8s 0..100
+ say 0s "Then the heart pumps that blood around the body." rate=200
+ say +0.3s "A heart monitor shows each beat as a spike." rate=200
+ say +0.3s "Here, the heart beats one hundred times a minute." rate=180

Gemini 3.8 Flash
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- count bpm 17.6s..19.5s 0..75
- say +0.3s "At rest, that is about seventy five beats a minute."
+ scale heart 3.9s..4.2s 1..0.88 swing=61 ease=inout origin=200,190
+ drums 3.9s..22.3s "k." bpm=100 vol=0.6
+ count bpm 17.6s..19.5s 0..100
+ say +0.3s "At rest, that is about one hundred beats a minute."

Qwen 3.8 Flash
- scale heart 3.9s..4.3s 1..0.88 swing=46 ease=inout origin=200,190
- drums 3.9s..22.3s "k." bpm=75 vol=0.6
- count bpm 17.6s..19.5s 0..75
- say +0.3s "At rest, that is about seventy five beats a minute."
+ scale heart 3.9s..4.2s 1..0.88 swing=62 ease=inout origin=200,190
+ drums 3.9s..22.5s "k." bpm=100 vol=0.6
+ count bpm 17.6s..19.5s 0..100
+ say +0.3s "At rest, that is about one hundred beats a minute."
```

</details>

### orbits-10s

> Make one Earth year 10 seconds instead of 8, keeping every planet's period in proportion.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lZbLbus2EIb3foqBsmlRgSApU5JTaNFFl0EXLbqnpVHERiINkrKP-_QFL1KSkxQ4WRg2qE_zm_9cyAf4w56Vd4_gJ4TRrBaU1mjhMkuN3oE1qx7iwz9XDdKHn8qCRTnDBa0yA1jplXHwU9uWwLkooaoFSD1A3TYwyLv7FYxG-F1aP8EdpQXloAX3cxnjPhmj38hEjBws4gz1kX6ragpcEOHg_Nw90DPjnMPFOI-2Yxzceu5uxg7ucPD4zYNXfkaoOC2rIxRpcwU49S92nMMN1fPku4ZSGNU8dw_YIo7N4SL9BGaB4olXFFjD4beKQkWBAguf5pPFTBbgvDUv2D3wcyWFgJsa_NQxIpKENhpz_GuIL3gKJTgIvsU_th8XM_mF-BjiN3UK1dTQ1Ft8fvy4mMkvxJdQPFUsW8HCD7aZcfp0NcM_JNEr288IbtXAKS1DNFbnLI1jz47DhjzP5rYz_PiOAXPpKOFiYxe0_WrvIVkR3-jz6cxlu1FX1KsLhkem3muj543cGIzly5s6Mk1mjiircdzqh4cEtDmXjAPbc1kfP1lM5P-58-oNKN1F-X1XoWV42yYHNhsfhhHrkX6kpXUhFZEWu12NFKcNeVkQjoyWrdiB7FBsKh0ec1GeKBRPydFHaNvY3Lm52PZe3w5sQJC6n4ztnJfW7yrXpMLYq0w2OclckwzjFIq_Q04ew0D5sgzKJHN8lcl5SjLheZARFIo4bh7jyPqqzJJlGvG9q9m0LNMG16R1j_tA_BGVGONuowSvOBSU0DczdI_RfhxqabPvwx1GOWCejtQRQolwh9HMoZe2JmGOEE5OlYNQz51ZwOIFpe9YtaGpUwIo3oDXDRQbl7olcKcNwg3ag8UyDgwj9a7JN-zIdi4UcORqQndSbiA_9GbV0ay4A-GAEkpIRWja9cuCZSjhcIoQUru8esVSX7F8QVmGkmDBFpZ8SW_JMuSQ1UlZuMNlnd0-f7JUOgTjMFuU7iipDgcn7xACQfHX56eqnGfIZZSP1hLOqweU_RQOWeUdmJuGi-yRFDHeL5RUbm-_EvrZOHQelC7h2eB2UisN_6zOQ6yJe_qKNfc-TOwu8PIFHTi8oobFaD-5MpdYmDqhzEq4TSr_y3hQp3_tMuYnZT2iBq8W_E4ilHwJ42r9hBbM6kvQiEPY_GKcB38zb-v5_cvBt7hDCzK7BsqlC8Mk7YB2v5Nc1nl2ZbxwxDuMDFcDUB4m6cAbWMw1ePgf"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-before.jpg" width="200" alt="orbits-10s: before"></a><br>[`orbits.reel`](../evals/edit-bases/orbits.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbLbus2FNz7Kw7kTYsKAkk940KLLroMumjRPS0dRawl0iAp-7pfX_ClJDcpcLMwZJCjGZ05D_IIf-izsOYEdkaY1KZBSIkarguXaA1otcnRb_65SeDW_RUaNPIFrqiFGkFzK5SBn7ouB8bqHMqmBi5HaLoWRv4wv4KSCL9zbWd4INcgDFAC5ufcEz8rJd_oeFxx0IgLNBX5VjYESlp0bW3g_NIfyZkyxuCqjEXd0xrMdu7vSo_mcLD4zYIVdkEoGcnLCrIQXwZG_Is9Y3BH8TLbviUEJrEs_RE7xKk9XLmdQa2QPbOSAG0Z_FYSKAkQoO7XfrIYkRkYq9UF-yM7l7yu4S5GO_e0qIOEVBIj_83x1yxQ1Qxqlvir7uNiRH6BHx1_2wSqtoG2Sfys-rgYkV_g55A9lzRaQd0fmsx4-nQ1gn9IYhB6WBDMJoERkjs22sQsTdNAqzFBXhZ13zGseocBde1JweqEXVEPm364ZHl4Qp-fzox3CXVDuRlnuMc0e20MrOUJg76CWdt4TBsxFfJymlL9MJeALuaSMqB7Lpvqk8WA_D93Xr0BIXsvv0flmoZ1XXAg2XgcJ2wm8hHNtXGp8Oh6t6vl9VOCXFaEipK8q3dAdMg3lXTbrM6fCGTPwdETdJ3v79hcNL03dCMdEbgcZqV7Y7m2u8otqFD6KhNNDjK3IEMZgexvl5OTmylflkEeZKpXmZinIOP2nUxNIPMD5-Sn1ldl1ijT1t-7Gk2LMp1zjWtz2mfij6h4jof2EqxkkJGCvBmjO0f3caiFYN_THSY-YpyOxBQFKRpWm8OkFtdNqU1owWpTFGXRuF1wZd2rFTRekduelgkfGiai26Kir-hbQtcJHDongql_Riwm7E7sKztC2f4BLOEqugNdUScgKUi7k_IEZodBbdKbmOIK4qQgLkYSPLmsmLsCb_wp48JxvvidG-byhvkFee6KhrLCh1AWlO2Ylecu04yED_GuXrfFpDn1Rjccmb0_zmAVsidFeTgY_gBS1Aayvz4_hfmyQKy5eBTncN4sIB9mdygLa0DdJVz5gEXm-X4hRWn2Xs1hWJRBY0HIHF4UppNdSPhnMxZ8AT3CwxfoexrfimD5BQ0YvKGEVUk7mzzWoxtRriZzuM8ifqU_18NXmwizs9AWUYIVK34n4fojh2nTdkYNarM5SMTRBb8qY8He1dvif_-y881HqIFH10CYcL-YuR5R73eY67YsJvcXFH_n4e4eAcLCzA1YBau6OQ__Aw"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +13 −13 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVbLbus2FNz7KwbKsgJBUs8E0KKLLoNboEX3tHUUqZFJgaTs6359QeqR68YFbhaGjeOZM9Sch2iJRpQ5_56VHGr2Bse35okfhZQSk3GebCMk3Hxsrsa27jAp65EJVjgYexy8Ozzhmyb8pqzvcSNlMTgIDsfw-6g0eUxkB9M6KEuYrJmM9YPRaoQ3qOsUUhYpsrJIoXSLsq7QqptjB0_fPfzgR0ImeZrlSL5FyQRu-IcaKXGl4a33TcU5umEcmyeqibrqMCnfw5yRvMqMQ1QSv2YcGQeHCJ_qQXBFJnDemndqnuQxU0WB69D6vhGsWCS00bTmv4T8hVxSFRKF3PLn9efgivxCfgr5q3JJVZWoyi2_zD8HV-QX8iskr5lYrRDhh9jMeH4YXcE_JXEa7GkkuFlDcp6GbKJcq9R1J5G3G-RtNNcdI_M7DMzUcCaLDXsme5rtLRQrwjf08fkoVb2hLqRnFwyPmHLvjZOs1Iah2LCyKiOmWjE5qazrtv6RoQD1WkshIfZalvmD4IL8P3c-vMGgmyi_P5UxOtAXBzYbn9qOyo5_RivrQikiutjtqlTxvEHez4Rc8LQudsDqUBwqHf6WRfrMkbwujr6gruPcrcMlNt6pbkVLUPrUG9s4r6zfVS6LihAfMqvJi8xlkRGSI_kr1OQlDPuXZUgtMvmHzFqnRSb8H2QKjiTuoZewTr4sc15lquK_rq6mrTJ1cE1Z97Lvqp9RiTluNkrITCLhjP-wNfcc9eeltjzsfbpDp1patyN3jHFWuENnxjBL25AIx1jGciEcQkM35gxLEynfiAykHDXjoEnZjbeMTWBVTJT5xrpsrOIRaZmjQPrQoY3xUCZ2eySwqtiPJjdOLh6SQtNH0jOrpdxoamPJO9LJzDq6HS0QDpzx4AW_Tx0sfD9TGuahYIVjrHRr9EKpvlD6TioN_SWCx2IxeWGpNDSEKEO8DPFpHt2-zBxjMjxbfPXFzXgedMNZdjg4dUNIhOTPntCZ2WLQmiym-Lp0UOOItSd9T_hj1imOswepUw_lMXgHc9WY1IlYEvP9wlnm9llOcRqNI-cx6BRvhhysmXWLQePv2XnEBrstX8vL9i5NHFV49U4Oji6kcTba9y5d-zWssNCzKa79sJ7yNRR1ObVbYb4frCfS8MOZ_iMR5idFN1vfk4WZfQpNFC4J49k4D381Pw7HPTn4Fp_QQq2uYXBpPEevbEt2Mw7TPI5uuViEUKfCjQaDR69cuH-czSV4-C8"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +9 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZbLbus2EIb3foqBvGlRgSCpq1No0UWXQRctuqelUcRaIg2Sso_79AUvUpKTFDhZBDGoT_OL_1zII_xhztLZJ3ATwqhXA1IpNHCdhUJnwehVDeHhn6sC4fxPacCgmOGKRuoBjHBSW_ipbXPgvMqhqCsQaoC6bWAQD_sraIXwuzBuggcKA9ICo2B_zkPgZ63VG53AkYNBnKEu6beipsArUlk4v3RHemacc7hq69B0jINdz91dm8EeDg6_OXDSzQgFp3lRQhZ3l4GV_2LHOdxRvkyuayiFUc5zd8QWcWwOV-Em0Atkz7ygwBoOvxUUCgoUmP9rPllMZAbWGX3B7sjPhagquMvBTR0jVZRQWmGKf_PxKx5DVRwqvsUv24-LifxCfPTxmzqGampo6i0-Lz8uJvIL8QVkzwVLVjD_g21mnD5dTfAPSfTS9DOCXRVwSnMfjdUpS-PYs3LYkJdZ33eGl-8Y0NeOEl5t7IKmX83DJyvgG30-nbloN-qGarXe8MDUe230vBEbg6F-eVMHpklMiaIYx61-uE9Am3LJOLA9l3X5yWIk_8-dV29Aqi7I77vyLcPbNjqw2XgcRqxH-pEWxvpUBLra7WpEddqQy4JQMpq31Q4kh0JTKf-YV_mJQvYcHX2Ctg3dnZqLbe_17cAGBKH6SZvOOmHcrnKLKoy9yiSTo8wtyjBOIfvb5-TJT5Qvy6CIMuWrTMpTlPHPvUxFIQvj5inMrK_KLEmmqb53NZmWZFrvmjD2aZ-IP6ISYjxMkOAFh4wS-maI7jHaj0MtbvZ9uMMoBkzTkVpCKKnsYdSz76WtSZglpCAls-DrudMLGLyicB1jGxo7xYMNYfUG3jaw3LjYLZ5jezjcKL4L-zoOEGmqXZVvXFHsoC_hAJ5IyzdS7N936PWqgl0e4pUFSighnJRx35cFc1_E_hwhpLZp9Ya5umF-QZH7omDeGBadiW-J3GeR1X699uvXdbb7BEpS8RwM42yRqqOkOByseIAPBNlfnx-sYp4hFVI6XXM4rw5Q9JM_Z6WzoO8KrqJHkoV4v1BS2L0Bc-hnbdE6kCqHF43bYS0V_LNaB6EqHvFfqLr3YUJ_gRMXtGDxhgoWrdxk81Rkfu74QsvhPsn0leGojl9tE-YmaRyiAicX_E7CF30O42rchAb06nJQiIPf_KKtA3fXbyv6_cvet7BDAyK5BtLGK8MkzIBmv5Zc13m2ebhzhGuM8JcDkA4mYcFpWPTNe_gf"><img src="https://muskec06.github.io/tinyreel/media/edits/orbits-10s-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +7 −7 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 8 s), the Moon round the Earth.
- reel 640x360 25.5s bg=#0b1222 poster=12 sub=words
- fade title 0s..0.5s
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
+ reel 640x360 31.875s bg=#0b1222 poster=15 sub=words
+ fade title 0s..0.625s
+ follow mercury 1.25s..3.6625s path=om repeat=13
+ follow venus 1.25s..7.4125s path=ov repeat=5
+ follow earth 1.25s..11.25s path=oe repeat=3
+ follow moon 1.25s..2s path=om2 repeat=41
+ follow mars 1.25s..20.075s path=oa repeat=2
+ count yr 1.25s..31.25s 0.0..3.0
+ fade kme,nme 6.875s..7.5s
+ fade kve,nve,kea,nea 12.5s..13.125s
+ fade kma,nma 20s..20.625s
+ pulse glow 25s..31.25s period=1.875 min=0.3

GPT-6.2 Sol
- # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 8 s), the Moon round the Earth.
- reel 640x360 25.5s bg=#0b1222 poster=12 sub=words
- follow mercury 1s..2.93s path=om repeat=13
- follow venus 1s..5.93s path=ov repeat=5
- follow earth 1s..9s path=oe repeat=3
- follow moon 1s..1.6s path=om2 repeat=41
- follow mars 1s..16.06s path=oa repeat=2
- count yr 1s..25s 0.0..3.0
+ reel 640x360 auto bg=#0b1222 poster=12 sub=words
+ part 31.5s orbits
+ # One Earth year is 10 s. Planet periods are proportional to 88, 225, 365, and 687 days.
+ follow mercury 1s..3.411s path=om repeat=13 ease=linear
+ follow venus 1s..7.164s path=ov repeat=5 ease=linear
+ follow earth 1s..11s path=oe repeat=3 ease=linear
+ follow moon 1s..1.75s path=om2 repeat=41 ease=linear
+ follow mars 1s..19.822s path=oa repeat=2 ease=linear
+ count yr 1s..31s 0.0..3.0 ease=linear

Gemini 3.8 Flash
- # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 8 s), the Moon round the Earth.
- follow mercury 1s..2.93s path=om repeat=13
- follow venus 1s..5.93s path=ov repeat=5
- follow earth 1s..9s path=oe repeat=3
- follow moon 1s..1.6s path=om2 repeat=41
- follow mars 1s..16.06s path=oa repeat=2
- count yr 1s..25s 0.0..3.0
+ # Orbits: the four inner planets round the Sun at their real period ratios (88, 225, 365 and 687 days; one Earth year is 10 s), the Moon round the Earth.
+ follow mercury 1s..3.41s path=om repeat=11
+ follow venus 1s..7.16s path=ov repeat=4
+ follow earth 1s..11s path=oe repeat=2
+ follow moon 1s..1.75s path=om2 repeat=33
+ follow mars 1s..19.82s path=oa repeat=1
+ count yr 1s..25s 0.0..2.4
```

</details>

### seasons-march

> Add a stop at March: the Earth pauses a quarter of the way round, with a label March there.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLruQ0EN3nK0q5QiyILNtxutODIoQEC5CGDSPN2p1Ubsy47cblpm_4Kr6BL0N2HsO9lxlAWURyzjlVrsfJA7ybEAg1eUdvIE4I3-sQpy8J9JMhsKgd5WPSF4S7nkFbCzPq8DUYBz_eHObPzoc4bXB_12HIxz_fXJVw32GPlzMG0Hc9sxw0xwFD0FtPSDHLaXfTYa6APAyGonY9JojzMcuFnCgrAqKFg-JP9YGDPBKcH7sHfhZSSrh6ihg6cQS6nbu7DwMVRcSnCNFEi1BLXtUKyvfTDHS7XDCkCHcdLiWQ-R07KeGO5nGK3ZFzGI213QO2iOOxuOo4gQ9nE6F8q5oGRMvhW9E2cJDA89P-0-EKLYFi8B-we5DnWjcN3M0Qp06wZgnjvEMYNE2dqg5Fb0JvER6tv4M88SrJ1ltC49gLNYC_dpzJZsPSze1Q-Ry6lGDAPiVTyUML5daU9d5izeKhbwcx4EL45eagXfGp2Z_DOtQhq58UlGtX3wDqYOetsxtd7bkN4nAorHEIQc8C5HHJXvBTfm8FW4BrweRSpKZqdqaEWixMVYv_xFxLhnkMU9a5aFtiCnU9jot83gSl6kryFtThWIlG7vLLZOzyxnVZcWHir6DqphJHAeqYIpx2nhjU2OrXvKWSoI6iEqqG8qetZJ-cyhfcaGwEdZKVFBxKWf_5x6ZQr7TTeK77Ns_OR24x6gHXFeHEGGcNLWe5rQ1riLEDFZPZjgSn4nqztBZIcKaIMSGZIrhiMH7oBFyM6zirN3UbdxxnJypGb9N4L00QIgcRDasJ0qp1y6pF3zX8i0UiD4lYYc2azjI54oWcFMSYrFnzd7FdRUL-xJhUVBSkZ0g3XmzB0OYMyRa-gbfazXBFf7XJ7Iz78NEodwMLEP1meazMgl_xdJHyBwej7mMFJr6wu2erkX0yCVzMMFgEPy6misHB3biI4bnsu90Pk2oipvL-Pw9_lWha8epfDZ08mEhg0zjCqK0loIh4tTNoN8CgZwIdEKx3j69CbK7zOkz6N1RZYU92CaFDML8hgY6ggax2kZXFXw"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-before.jpg" width="200" alt="seasons-march: before"></a><br>[`seasons.reel`](../evals/edit-bases/seasons.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXNjuQ0EL7nKUoZIQ5Elu043elFEUKCA0jDhZX27E4qE7Nuu3G56WmeimfgyZDtpHdnZ1eA-hB1-avvK9efH-DtgkCoyTt6A3FB-FGHuHxNoJ8NgUXtKJtJnxCu-gbaWrihDt-CcfDzxWE-dj7EZYP7qw5TNv96cU3C_YAjno4YQF_1jWXRrAOGYLSekGKm0-6iw60B8jAZitqNmCDOx0wXcqCsCogWdoo_tzsOck9wfBoe-FFIKeHsKWIYxB7ochyuPkxUVRGfI0QTLUIredMqqN8tN6DL6YQhKVx1ONVA5k8cpIQrmqclDnvOYTbWDg_YI8776qzjAj4cTYT6UXUdiJ7D96LvYCeB51__OeMKrYFi8O9xeJDHVncdXM0Ul0Gwrsg47xAmTcugml01mjBahCfrryAPvEm07RbQPI9CTeDPA2ey27B0cXeofAktKZhwTME0ctdDvRVlvbdYo3gY-0lMWBx-uzjoV3wq9hewq_5Jh3GZfAS5540QPagX-Svh9oU5YwuQc6gf09_Ps4N24-LDcDLTZNe4HOqQb3JQUK8d9AZQB3vbumgjU_c8TGK3q6xxCEHfRNHuOQh-yN-tOAW4FkeWgnRNd_eU0IriqVrxnzzX9GBu-RR1LtAWmELdznOhz1OnVNtI3oPa7RvRyTv9msWN3rghMxZP_B1U2zViL0Dtk8Lh7icmNff6tV_JJKi9aIRqof5lS9kXJ-AT32hsBHWQjRQcatn-_dfG0K5uh_nYjn0u_AffatYTruPIiTHOOiq2XNaOdcTYjqrFbCbBqTpfLK0JEpwpYkxIpgjOGIyfBgEn4wbO2o3dxjuOswNVs7dplEoRhMgioiVIQz2UoY5-kN1XhaD0p2gziin6yJo6_OODF8RZsGOviDu-EufeE12BdestS0OKT8ikIMZky7qPye4sEvIRY1JRVZG-QUpk2WyGtuWWNtt38KjdDc7ozzbta-Pef9j19x0cIPpta7M6E37D00XqnxzMeowNmPjJxn4xcXnVJ4IyqeDn8i5gcHA1LmJ4Sfv2vtITa3JMVft_z9CrQNOWav71TSIPJhLY1OUwa2sJKCKe7Q20m2DSNwIdEKx3T68ktsX5WiY9b01muAdbJHQI5g8k0BE0kNUusrr6Bw"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +6 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nZbNbuM2EMfvfoqBcuihCkFSn15AKAq0hy6QXlqgZ1oaRdqlSJek13Gfqs_QJytISoqd9SbOIgfH9Mx_qJnfzMggSihz-pSVFMTBadg9Nnd0xzjnsNfWoWk4B3vYNUdtOru5g1-FccMPFsTTaEGiUBbcgGDFhHAUJxBSwgmFIfDngKDNbnQwWrDtgJNwY0s2Dp8cuNFJhIzTNMsh-Ws4gT1MExpvexRmSsCO_6APfsTxcXBNRSkI1Q7aNNPYdRKhH6Vs7rBG7KvNXrhhjpY85EUBrKbwM6sLKDnQ8FdfO5xNE7DO6M_Y3PFdJooCjmPnhoaRIoZRWiF0wg5NnpabdjStRHiU-gh8S1Mvm9H5Qn3fsrwDvW8o4cViaw9qNeWXpjEhHbb-Mikva0h-wRanHZo5C6y4-uht3bEOo_ung4J69v54UHiT52YvjAPGSW6hG60Tqp3lFAoTrrPNIWmltmjdB0Bh5Ak-CnUQ5rREyK9G6PuOlWum0ENz32F7b50P6ZVDJvLZPEeR9f1GjgoDWee2eZZyWkNeVikr-FqoWPi5UBxG1byIEtXw73OtrEhZxSCvfPztqsW6vK_Fa1oxK-dSFUtZnkHy-5KIC1TP4bym14sOY5ZLwi0hJansxooTUFLY2BC-a2JP-Ib4CR6EOsEe9V4iuGFUn0PjhX70tqFKBpwOx38cFEmC4I-UZBaS3xT0onUpxH6cawqjuqxq6k-8wFxN3YPSxg1oFBxH5dCQZOamtDAJ0w6x95y-D9--2X68osBYnZw11Jx-_39M8CRMmAmMFpA8eLlnji_IveBqmll9nahg9U6WJmFWioL_O_nx_jM5wf17mFk13ChdlNnylDMKCc_--3dRymb3bb_L2vrSfX-Q9iwLlOSWkND1ezSj7hoG06gaSrLI5RopWlKytZteSz_unjPOLCGZR8uXv1nLj8JiMyp9mBkPJSVZMK7sZtJfXp5Bb_TU0LSe-fe0-t1hUFitPKyeR3-nD8_E37KBFlC3hFs_IHEl1X-B5GFG8uqeeItTr3EbqwEgI07Mt0CAlNFt-FzwicNyxSfsmSItLin38YIAq1-hPFgVdcryEnjN0y19E_JPB7VCHt39Q23juuLVm5B7_xny4F6Xac3ex_gqEcgLmaVVyvL6Nsa9-wJb8KaB2twCI4Reorv8zEj5jG7g4SW5oWTejBAeZzPztPpJ6jdsGqgLw3GhUB-F6Zbxm4LVMDoL0j889EJKC9Yh7uUJhOqgEycLwiBIrR5XWOuwjOf9vwLr3w6Sh9ffYK7zutDHIWORvjxj76fPX6C-YWlDFSfs9uZlfb6moYzzldGb9_PZZgZGv28nn7EXZPg75qt3vwDMK3wFmD-8whf_Bl_L-9_XjImjOKUBn3XmRb6EMeMXtCAcCLBSKEeSzf8"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +48 −24 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXNjuQ0EL7nKUoZrTgQWbbjdKcXRQgJDiAtF1baszupTMy67cblpic8Fc_AkyE7P8vMwALqQ0vO91Mulz8_wPsJgVCTd_QW4oTwnQ5x-oJAPxkCi9pRXiZ9QbjrGbS1MKMOX4Fx8MPNYf7sfIjTBvd3HYa8_NPNVQn3LfZ4OWMAfdczy6bZBwxBbz0hxSyn3U2HuQLyMBiK2vWYIM7HLBdyoawIiBYOij_VBw7ySHB-7B74WUgp4eopYujEEeh27u4-DFQUEZ8iRBMtQi15VSsoP0wz0O1ywZAc7jpcSiDzG3ZSwh3N4xS7I-cwGmu7B2wRx2Nx1XECH84mQvlONQ2IlsM3om3gIIHnX_t3iyu0BIrBf8TuQZ5r3TRwN0OcOsGaxcZ5hzBomjpVHYrehN4iPFp_B3niVZKtt4LGsRdqAH_tOJPNhqWb26HyOXRpwYB9KqaShxbK7VDWfYu1ioe-HcSAC-Hnm4N2xafD_hz2ogPII6-OHMp3OvTT58AOdcilnBSU6wi8BdTBztsYbHS1b2QQh0NhjUMIehbZLG1V8FP-37q7ANfuyqWjTdXsTAm1WJiqFv-JufYX88ymqnOHt8IU6nocF_l8bZSqK8lbUIdjJRq5yy9jtMsb12XFhYm_gKqbShwFqGNyOO08Maix1a95SydBHUUlVA3lj1vL_nGEX3CjsRHUSVZScChl_cfvm0K90k7jue7bPGifuMWoB1zvEyfGOGtoWcvH2rCGGDtQMZltSXAqrjdLa4MEZ4oYE5IpgisG44dOwMW4jrN6U7dxx3F2omL0Nt2F5RCEyCZCspYg3ctuuZfRd7J58wJbszZhG1a_xDb8zWKXB0o0C6xZS1-mTLywloIYkzVr_iq2q0jInxiTioqC9AypO0veGNoiJ-XN1_BOuxmu6K82pahxHz8l8J6MAaLfspSVWfBLnjZSfu9g1H2swMQXOfrsGuUATgIXMwwWwY9LWmNwcDcuYngu-34P2qSaiOko_t_j8KrQlB3Vv74U5MFEAptGF0ZtLQFFxKudQbsBBj0T6IBgvXt8ZbHF2Wub9OhUWWEvdrHQIZhfkUBH0EBWu8jK4k8"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +3 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLjuw0EN3nK0oZIRZEVuw43emLIoQEC5CGDVe6a3dSmZjrthuXm57wVXwDX4ZsJ4GZubzUi6idOueU63HyAO9nBEJFztI7CDPCt8qH-XMC9awJDCpL6ZjUBeGuFlDGwILKfwnawvc3i-m1dT7MW7i7Kz-m4x9vtopx3-CAlzN6UHe1sCSadEATDMYRUkh0yt6UXyogB6OmoOyAMcS6kOh8SpQVHtHAQdbPzaEGcSQ4P_UP9ZkLIeDqKKDv-RHodu7vzo9UFAGfAwQdDEIj6qqRUH6YF6Db5YI-KtyVv5RA-lfshYA76qc59Me6hkkb0z9ghzgdi6sKMzh_1gHKR9m2wLsavuZdCwcBdfp1nzpcQ0ug4N1H7B_EuVFtC3c9hrnnrM0y1lmEUdHcy-pQDNoPBuHJuDuIU11F2mZLaJoGLkdw175mot1i6Wb3UPEyNJdgxCEmU4lDB-XWlPXefM3iYehGPmIG_HSz0K3xsdn_FGtR-cR-klCuXX0HqLxZts5ucLnnNvLDoTDaIni1cBDHnD2vT-m5FSwHrgUTuUht1e5IAQ3PSNnw_4RcS4ZpDGPWqWhbYhJVM02ZPm2ClE0l6g7k4VjxVuz0eTJ2em37xJiR-DPIpq34kYM8RoXTjuOjnDr1FpcrCfLIKy4bKH_YSva3U_kKG7QJIE-iEryGUjS__7YxNCvsNJ2boUuz8wp7UX6YUw86AeVj_PfphoOyw-x8f9HjaDBRFcWkRlyXrCbGatZSPkuD0bKWGDtQMevtiNdUXG-G1hLzmklijAsmCa7otRt7Dhdt-5o1G7sJe1zNTlRMzsQFyW3kPInwhiCuap9XNbhetJ8BKsJeW3cLmStflgvWJQgTr8mSSMvekLX1C7J0n5VMJpbInqaZt5miXW-dR5y_EhKcGBMNa_8qtLMISK8YE5KKgtQCsbDZvzRtFhb96yt4VHaBK7qria6s7cc_HX13Wg_Bbd7MykT4RR0vWX5nYVJDqECHV778YoeToUeCrflTdn_0Fu7aBvQvad_vxh1ZIzB28f99bN4kGr2o-tcvDznQgcDEvYFJGUNAAfFqFlB2hFEtBMojGGef3khs9vhWJn7EqsSwJ5sllPf6FyRQARSQUTawsvgD"><img src="https://muskec06.github.io/tinyreel/media/edits/seasons-march-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +5 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- follow earth 11.5s..15.3s path=orbit to=50%
+ circle marchdot 270,118 4 fill=#e8eef7 op=0.8
+ text march 270,100 "March" size=15 fill=#c8d1de anchor=middle
+ follow earth 11.5s..13s path=orbit to=25%
+ fade march 13s..13.4s
+ fade marchdot 13s..13.4s
+ follow earth 14s..15.3s path=orbit to=50%

GPT-6.2 Sol
- # The seasons: the Earth's axis leans the same way all year; in June the north leans toward the Sun, in December away. The Earth is closest in January, so distance is not the reason.
- reel 640x360 27s bg=#0b1222 poster=17 sub=words
- text title 320,34 "Why summer is warm" size=22 weight=700 fill=#e8eef7
- text dec 455,268 "December" size=15 fill=#c8d1de
- text jun 85,268 "June" size=15 fill=#c8d1de
- text near 455,94 "closest: early January" size=14 fill=#ffd166
- circle earth 455,180 24 fill=#4ea3ff
- line axis 443,208 467,152 stroke=#e8eef7 width=2 in=earth
- line eq 435,171 475,189 stroke=#1d4f8a width=2 in=earth
- text n 471,143 "N" size=12 weight=700 fill=#e8eef7 in=earth
- text tilt 492,210 "23°" size=13 fill=#9fb3c8 op=0 in=earth
- fade title 0s..0.5s
- fade near 5.5s..6s
- hide near 10s
- pulse axis 10.4s..12.4s period=1 min=0.3
- fade tilt 10.4s..10.9s
- follow earth 11.5s..15.3s path=orbit to=50%
- fade ray1 15s..15.5s
- hide ray1 21s
- follow earth 21s..23.5s path=orbit
- fade ray2 23.5s..24s
- say +0.3s "The reason is the tilt: the Earth's axis leans the same way all year."
- say +0.3s "In June, the north leans toward the Sun, so its light falls steeply and days are long."
- say +0.3s "In December, the north leans away, and the same light arrives at a slant."
+ reel 640x360 auto bg=#0b1222 poster=22 sub=words
+ # Earth's axis leans the same way all year. The orbit is schematic.
+ text title 320,34 "Why summer is warm" size=22 weight=700 anchor=middle fill=#e8eef7
+ text dec 455,268 "December" size=15 anchor=middle fill=#c8d1de
+ text jun 85,268 "June" size=15 anchor=middle fill=#c8d1de
+ part 12.4s distance
+ text near 455,94 "closest: early January" size=14 anchor=middle fill=#ffd166
+ circle earth-dec-start 455,180 24 fill=#4ea3ff
+ line axis-dec-start 443,208 467,152 stroke=#e8eef7 width=2 in=earth-dec-start
+ line eq-dec-start 435,171 475,189 stroke=#1d4f8a width=2 in=earth-dec-start
+ text n-dec-start 471,143 "N" size=12 weight=700 fill=#e8eef7 in=earth-dec-start
+ fade near 6.2s..6.7s
+ part 6s march
+ path to-march "M455 180 A185 62 0 0 0 270 118" fill=none stroke=none
+ text mar 320,105 "March" size=15 fill=#c8d1de
+ circle earth-mar 455,180 24 fill=#4ea3ff
+ line axis-mar 443,208 467,152 stroke=#e8eef7 width=2 in=earth-mar
+ line eq-mar 435,171 475,189 stroke=#1d4f8a width=2 in=earth-mar
+ text n-mar 471,143 "N" size=12 weight=700 fill=#e8eef7 in=earth-mar
+ text tilt-mar 492,210 "23°" size=13 fill=#9fb3c8 in=earth-mar
+ pulse axis-mar 0.4s..2.4s period=1 min=0.3
+ fade tilt-mar 0.4s..0.9s
+ follow earth-mar 1s..3.3s path=to-march ease=inout
+ fade mar 3.3s..3.7s
+ move mar 3.3s..3.7s from=0,8
+ say 0.3s "The reason is the tilt: the Earth's axis leans the same way all year."
+ part 9.2s june
+ path to-june "M270 118 A185 62 0 0 0 85 180" fill=none stroke=none
+ text mar-jun 320,105 "March" size=15 fill=#c8d1de
+ circle earth-jun 270,118 24 fill=#4ea3ff
+ line axis-jun 258,146 282,90 stroke=#e8eef7 width=2 in=earth-jun
+ line eq-jun 250,109 290,127 stroke=#1d4f8a width=2 in=earth-jun
+ text n-jun 286,81 "N" size=12 weight=700 fill=#e8eef7 in=earth-jun
+ text tilt-jun 307,148 "23°" size=13 fill=#9fb3c8 in=earth-jun
+ fade mar-jun 0s..0.4s 1..0
+ follow earth-jun 0s..1.6s path=to-june ease=inout
+ fade ray1 1.6s..2s
+ say 1.7s "In June, the north leans toward the Sun, so its light falls steeply and days are long."
+ part 8.4s december
+ path to-dec "M85 180 A185 62 0 0 0 455 180" fill=none stroke=none
+ circle earth-dec 85,180 24 fill=#4ea3ff
+ line axis-dec 73,208 97,152 stroke=#e8eef7 width=2 in=earth-dec
+ line eq-dec 65,171 105,189 stroke=#1d4f8a width=2 in=earth-dec
+ text n-dec 101,143 "N" size=12 weight=700 fill=#e8eef7 in=earth-dec
+ text tilt-dec 122,210 "23°" size=13 fill=#9fb3c8 in=earth-dec
+ follow earth-dec 0s..1.6s path=to-dec ease=inout
+ fade ray2 1.6s..2s
+ say 1.7s "In December, the north leans away, and the same light arrives at a slant."

Gemini 3.8 Flash
- follow earth 11.5s..15.3s path=orbit to=50%
+ text mar 270,70 "March" size=15 fill=#c8d1de
+ follow earth 11.5s..12.8s path=orbit to=25%
+ follow earth 13.8s..15.3s path=orbit to=50%

Qwen 3.8 Flash
- follow earth 11.5s..15.3s path=orbit to=50%
+ text march 270,82 "March" size=15 fill=#c8d1de anchor=middle op=0
+ follow earth 11.5s..13s path=orbit to=25% ease=inout
+ fade march 12.8s..13.2s
+ follow earth 14s..15.3s path=orbit to=50% ease=inout
+ hide march 14.2s
```

</details>

### tides-three-days

> Show three days instead of two.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=vVXLjus2DN37K4hk0UU1giW_kim8uIsuurhFgc4PMDYdC-NYhqhM7vTrC8l2Xne6LQwvJJGH5OFrC2-mJX4FJhqhc_YEeLAfBL4n-NM638NfdiARz9-tHYG9I9_0xPHKNoQjmNFb8BcLh_NwJP4tPv2OQduf3RhEnT0fezhY3wN9kPuEFj8FsAWEHt3Bnh30yBGkN8cecGzjYbAX8MFFmTiiAco8_ZGVKeg9w-FYb9OD0lrDZNmTq9Ue-HyoL9a1nCSefnjwxg8EmU5FlsPm7WJnOMDgwQbY_EO11nAhc-x9XaUpdGYY6i3tiLoqmdD3YN3BeNh8z_aZVKB1KXfwTVUVhD-NX1YUsoSqlHoTKLLvVG_1IcOigItpfV8rWczIox0JWuS-zkU54zt79hTxK1D79Cfsai8VKKVlfgWPKFe8hIbBTLzmQ-tUBJwqF4Ve4lFd0eEuaYxrBgKKyVnl8nwR0l3VFrgKNThdRZR-4AXsVKdyB2asI9SqsuZSl3lUW2Ledl2ryvLKzJK1GzPPOKdQatm-mm1nC0qza1VLiWnsCKggU1qoPAV0zl5eXEjgnM88vVqaDS8qeg7nKxVdfq2Sgcr_Q0Xlzyqx4KbzMMx20h1s1r75hePDa1QZjzASOgEXwnfo0G2uiPd0XUl9h7zQQuflE59rhbcEeVkKXSjYLBl4ndsovK3g5WMGcWx662r26HySdNjS0ispS5nKguc7VAK1wEzEuHJZspSFVJz05qdXlXIynYdrHapUapZSaakZJnLGtrWCkxnrVJYJT2ZcClEVsmAptZIFw0vob0cToa_17ET_LmKUqoj2VRkciF0-R68qmZYs1E6WioVOpapYaCUrzUJnUu9Y6Fzucha6lNmev6JJXK_WmSP-X6FN0tkhHGLxr5RUgZIwJeo4JWbWFnrvRV50CdaZoxnrpWeThPETQiZh89YTMCE4w2H2jS10OAxh3pqG5lko5pm7znkzD3hHyHaUm4j1ayozhs0fc5Fz6PaW2IMdoyyHVNjufvr36KHDhhiMnw0MhDeNDl3UesT_297tltu-edoyAsII9PaC7s7tYCLc4wU_531m_CP6N35eT-JuCU3ITI8L6_W2lZbV8bybbivt0dTb6tXJfhCHoBEG431YqGyBsOlvuNDYUwAfTpY94Ah98GdATy7wOBPW4iccqLMuUPYv"><img src="https://muskec06.github.io/tinyreel/media/edits/tides-three-days-before.jpg" width="200" alt="tides-three-days: before"></a><br>[`tides.reel`](../evals/edit-bases/tides.reel) | does not compile | <a href="https://muskec06.github.io/tinyreel/playground/#z=rZdNb-M2EIbv_hUD59CLlhCH-rAX0CFBW7RAFz10L-2NliiLWFkUSLra9NcXJGVbtuzEyQZBgIScD5LzzkNRC9FClsTfWRYD31sFm23xEG8oIkKvjBW6wATMflMMSldmYcV3C1baVgDDOGIJLL8OCqyshAEOFX9egpH_iQIRBiG3jS3yOIZatm3xIFZC1DnwrmyULnayqlqx6LltQOmNtLD8wtaMUEDMyAoeaZ6D-439D0tTkkGeEVyCsVp9E8UDbhhPUxhkZZuCkjTk6VQnoOKmKZIoWyx6ri1QRlID_b5tF6JtZW8EqFLwLgbEOKLrGPIkSnFcKK3Tmq8WpdRlK0BwbZuTYZKMVljnVcoPViXvTzYUz7es-iImx4AN1xu11zFglnjzceEPdV3RLDtub6zDcXsH_51SXQxsnYdcbPQuVxWtxEKWqgNOgVGMaBID11oNn7SrRShNEh8zhISjC4blX3PB7LoLA5rccKHJpYvXjivBH3wj2pAsXsHyayPgi1LdT6FAn71ftxUaOsF1BIPg34SGmuvlMfTZeZ0LquaVAE4jjhFn0SlfStaGkIwwszD8GWInCJ_bCA5aGifgroKat60BO8hSBEFDI7SI_JwdVwrS-L-14EZ1ZOkDZoQaWP4etmhckSthLKjOmxpZCVA1_OLEBLbhFmpeCgPShtit4CfrmmvvQZajfnO32s2-3QpzLuCnewX8dIeAn94m4KcfEfDTTQF7nYS9XioloIa34_RBD9kYYFWVZV1f08M0XGwIiUliFv2-PR2jGyEESWKgF1qqqqCwk10Rk2zUS2Jg-Zfy9fE-bpvClo0rYmcV2EGNeSJwCLJq4HoiGldlN84H_gy1VjuQ9ljgjGBqnNw-qW6EolZ7K6inYg7uoC6JuEaSAk3jCRI9-44UPJcKvVcq9A6p0FekArIrQrAL0dC3imYeycmHviyfij9TSFKMXKjlz49_A4U_fwV2IsjsdjoXj7Fc20PCb-IQLckulh3SNXLbUEiyLMKUwvK3sNXPftxfjpdKPb8KQzIfqVXDtUCtGu6OY3rZHQoZe-Q5aX1iOQOl5VZ2xaF0ghtRtNJhNniNOpl40RedatW6lYWCnLycfItRvlPzxkHQ7zA24Z9wcJSkGaZmYRo1hPnDyMmDEXo0CV7jyCROQrJVfhbnOOI7mBlYPpoDg_e6M5Fvz1Ga0HPjrgHbaLXfNrBRthk7-rPv7mM5w1Xhhg6FMVc62Q5q0snoO_nYsrNuzteEAqVIklvdHD6VXIlcLFyjc8gZSeAxTyBFXy0XiyY5WQPGGckup6Ze_yxvMwDvYADeywC8YAACZkjWEV3FhL6ZAzjlAAYMRuFMb7EAz1mAP8YCfJUF-FEswA9jAb6LBfguFuBVFuBVFuAZC3DGApyxAGcswBkLcMYCvMKCw5cn7NS_rqdb1W1BWhPeIxEYNbJitzfWAwM4tNK650_tJoQGq6Dktmxg319DQKPF9DpnDgKnTp8_cnL3yFmR7HUGuFC4yjxP8kmjYxYYkDKSAiJO8DBOTb1eYgC7gwHsXgawCwYwwHTtGjePSf5mBrApA1iAZxSO9BYD2DkD2I8xgL3KAPZRDGAfxgD2LgawdzGAXWUAu8oAdsYANmMAmzGAzRjAZgxgMwawGwzoubVCd6BFL7g1EWz2dnrZl2ongLc7ZSzwDhr3rdBy67q_4eHF5h6KG1Er7d5s_wM"><img src="https://muskec06.github.io/tinyreel/media/edits/tides-three-days-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +88 −26 · 3 warnings | <a href="https://muskec06.github.io/tinyreel/playground/#z=1VXLjus2DN37K4hk0UU1gh5-JFN4cRdddHGLAp0fUGw6FsaxDFGZ3OnXF5LtvO70A4ogC0vkIXko8mzhzbZIr0CII3TencAc3AdC6BH-dD708JcbkKXv786NQMFjaHqkdOQaNCPYMTgIFweH83BE-i1d_W6idzj7MZp6dz72cHChB_xA_wmt-WRADgz0xh_c2UNvKIH09tiDGdv0MbgLhJgizzziAGUufuhSgC4IDsd6Kw5SKQWTo4C-lnug86G-ON9SlgX8ESDYMCBoJZjOYfN2cTMcmJjBBsj-g7VScEF77ENdCQGdHYZ6izvErsomE3pw_mADbL7rveYSlCr5Dr7JqoL4F-mni4KXUJVcbSJF7h3rrTpoUxRwsW3oa8mLGXl0I0JrqK9zVs743p0DJvwK5F78jF3xEqSUPL-CJ5QrXobDYCda-6GUYBGnylmhlnpkV3RmlzXWNwMCpuasdnm-GKmuaguzGjVmuppI9cALuKkWfAd2rBPU6rL2UpV5cltq3nZdK8vyyszStRszzzin-NT0vppj6wWl2bWyxcw2bgQjQUvFZC7AeO8uLz42cO5nLq6R5sCLi5rL-cpFlV-7aJD5f7jI_NklPbjpPAxzHLGDzTo3v1C6eE0u4xFGNJ7BBc07dMZvroj3dF1JfYe8UEzl5ROf6wtvEfKyZKqQsFk68DqPUbxbwcvHDpqx6Z2vKRgfsqwzLS6zIohzwQuaz4xkRjGjWaor5yVxXnBJWW9_upWCsuk8XN-hFFwR51JxRTCht66tJZzsWAteZjTZcXmIsuAFca4kLwhe4nx7nNCEWs9J9O8sVSmLFF-WMYE05XP1suKiJCZ3vJTElOCyIqYkrxQxpbnaEVM53-XEVMn1npiq-L4gpva8EMS0TO5a8VLRVxSy69G6j9j_1WiTdW6IH2nEFuK1jsTHXVSnXTT3ZmnivcmL3oPz9mjHetkMWUbmE-J7gc1bj0BowFuKG3ZsoTPDELe6bXDeuGze7Kua2FlGPBpyI98krF8F1wSbP-ZRorhTWqQAbky2FBvuunuN6U2AzjRIYMMcYEBz8-iMT16P-H-7OwW7qdqTljGIiza4i_F3accQ8dxczOesmjY8on-jZxFkd1I3GSJ8lMXXm_YtAvWsgDfhfAz1tmZ1ch9IsWgDgw0hyjY5QNP0N1xo3CmCDydHAcwIfcxnMAF95HEmrDWfcMDO-UjZvw"><img src="https://muskec06.github.io/tinyreel/media/edits/tides-three-days-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +6 −6 | no answer |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # Tides: seen from above the North Pole, the Moon stretches the ocean into two bulges; the Earth turns through both every day, so a harbour has two high and two low tides.
- reel 640x360 29s bg=#0b1222 poster=19 sub=words
- spin earth 15.5s..21.5s -360 repeat=2
- words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
- follow moon 15.5s..27.5s path=route
- spin ocean 15.5s..27.5s -26 origin=220,190
+ # Tides: seen from above the North Pole, the Moon stretches the ocean into two bulges; the Earth turns through both every day, so a harbour has two high and two low tides. Over three days the pattern repeats.
+ reel 640x360 36s bg=#0b1222 poster=19 sub=words
+ spin earth 15.5s..24.5s -360 repeat=3
+ words tide 17.06s,18.61s,20.16s,21.71s,23.26s,24.81s,26.36s,27.91s,29.46s,31.01s,32.56s,34.11s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
+ follow moon 15.5s..33.5s path=route
+ spin ocean 15.5s..33.5s -39 origin=220,190
+ say +0.3s "Over three days, the same pattern repeats, and the highs drift later each time."

GPT-6.2 Sol
- # Tides: seen from above the North Pole, the Moon stretches the ocean into two bulges; the Earth turns through both every day, so a harbour has two high and two low tides.
- reel 640x360 29s bg=#0b1222 poster=19 sub=words
- text title 320,34 "Two tides a day" size=22 weight=700 fill=#e8eef7
- path route "M397 190 A177 177 0 0 0 379.1 112.4" stroke=none fill=none
- ellipse ocean 220,190 74,52 fill=#1f5fa8
- circle earth 220,190 44 fill=#2f7d5a
- circle cap 220,190 12 fill=#e8eef7 op=0.8 in=earth
- circle harbour 264,190 5 fill=#ffd166 stroke=#0b1222 width=1.5 in=earth
- circle moon 397,190 13 fill=#c8d1de
- text pull 220,108 "the Moon's pull: strong near, weak far" size=14 fill=#ffd166
- circle hk 452,246 5 fill=#ffd166
- text tide 466,251 "harbour: high tide" size=16 fill=#e8eef7 anchor=start
- fade title 0s..0.5s
- fade a1,a2,a3,pull 4.6s..5.1s
- hide a1,a2,a3,pull 10s
- pulse ocean 10.2s..12.2s period=1 min=0.6
- spin earth 15.5s..21.5s -360 repeat=2
- fade hk,tide 15.6s..16.1s
- words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
- follow moon 15.5s..27.5s path=route
- spin ocean 15.5s..27.5s -26 origin=220,190
- say 0.5s "The sea rises and falls twice a day, and the Moon is the reason."
- say +0.3s "It pulls hardest on the side of the Earth that faces it, and least on the far side."
- say +0.3s "So the ocean stretches into two bulges, one toward the Moon and one away from it."
- say +0.3s "As the Earth turns, a harbour passes through both: two high tides and two low tides every day."
- say +0.3s "The Moon moves on a little, so each high tide comes almost an hour later than the day before."
+ reel 640x360 auto bg=#0b1222 poster=24 sub=words
+ text title 320,34 "Two tides a day" size=22 weight=700 fill=#e8eef7 anchor=middle
+ part 13.5s pull
+ ellipse ocean0 220,190 74,52 fill=#1f5fa8
+ circle earth0 220,190 44 fill=#2f7d5a
+ circle cap0 220,190 12 fill=#e8eef7 op=0.8
+ circle harbour0 264,190 5 fill=#ffd166 stroke=#0b1222 width=1.5
+ circle moon0 397,190 13 fill=#c8d1de
+ text pullLabel 220,108 "The Moon's pull: stronger near, weaker far" size=14 fill=#ffd166 anchor=middle
+ fade a1,a2,a3,pullLabel 5.9s..6.3s
+ say 0.5s "The sea rises and falls twice a day here, and the Moon is the reason."
+ say 6.1s "It pulls hardest on the side of Earth that faces it, and least on the far side."
+ part 7.5s bulges
+ ellipse oceanB 220,190 74,52 fill=#1f5fa8
+ circle earthB 220,190 44 fill=#2f7d5a
+ circle capB 220,190 12 fill=#e8eef7 op=0.8
+ circle harbourB 264,190 5 fill=#ffd166 stroke=#0b1222 width=1.5
+ circle moonB 397,190 13 fill=#c8d1de
+ text bulgesLabel 220,108 "Two tidal bulges" size=16 fill=#8dccff anchor=middle
+ fade bulgesLabel 0s..0.4s
+ pulse oceanB 0.4s..2.4s period=1 min=0.6
+ say 0.4s "So the ocean stretches into two bulges, one toward the Moon and one away from it."
+ part 6.25s day-one
+ path route1 "M397 190 A177 177 0 0 0 392.5 150.2" stroke=none fill=none
+ ellipse ocean1 220,190 74,52 fill=#1f5fa8
+ circle earth1 220,190 44 fill=#2f7d5a
+ circle cap1 220,190 12 fill=#e8eef7 op=0.8 in=earth1
+ circle harbour1 264,190 5 fill=#ffd166 stroke=#0b1222 width=1.5 in=earth1
+ circle moon1 397,190 13 fill=#c8d1de
+ text day1 452,222 "DAY 1 OF 3" size=14 weight=700 fill=#8dccff anchor=start
+ circle key1 452,246 5 fill=#ffd166
+ text high1 466,251 "Harbour: high tide" size=16 fill=#e8eef7 anchor=start
+ text low1 466,251 "Harbour: low tide" size=16 fill=#e8eef7 anchor=start
+ spin earth1 0s..6.25s -373 origin=220,190 ease=linear
+ spin ocean1 0s..6.25s -13 origin=220,190 ease=linear
+ follow moon1 0s..6.25s path=route1 ease=linear
+ hide low1 0s
+ hide high1 1.5625s
+ show low1 1.5625s
+ hide low1 3.125s
+ show high1 3.125s
+ hide high1 4.6875s
+ show low1 4.6875s
+ say 0.3s "As Earth turns, the harbour passes through both bulges: two high tides and two low tides."
+ part 6.25s day-two
+ path route2 "M392.5 150.2 A177 177 0 0 0 379.1 112.4" stroke=none fill=none
+ path ocean2 "M292.1 173.4 A74 52 -13 0 0 147.9 206.6 A74 52 -13 0 0 292.1 173.4 Z" fill=#1f5fa8
+ circle earth2 220,190 44 fill=#2f7d5a
+ circle cap2 220,190 12 fill=#e8eef7 op=0.8 in=earth2
+ circle harbour2 262.9,180.1 5 fill=#ffd166 stroke=#0b1222 width=1.5 in=earth2
+ circle moon2 392.5,150.2 13 fill=#c8d1de
+ text day2 452,222 "DAY 2 OF 3" size=14 weight=700 fill=#8dccff anchor=start
+ circle key2 452,246 5 fill=#ffd166
+ text high2 466,251 "Harbour: high tide" size=16 fill=#e8eef7 anchor=start
+ text low2 466,251 "Harbour: low tide" size=16 fill=#e8eef7 anchor=start
+ spin earth2 0s..6.25s -373 origin=220,190 ease=linear
+ spin ocean2 0s..6.25s -13 origin=220,190 ease=linear
+ follow moon2 0s..6.25s path=route2 ease=linear
+ hide low2 0s
+ hide high2 1.5625s
+ show low2 1.5625s
+ hide low2 3.125s
+ show high2 3.125s
+ hide high2 4.6875s
+ show low2 4.6875s
+ say 0.3s "The Moon moves along its orbit, so Earth must turn a little farther to catch up."
+ part 6.25s day-three
+ path route3 "M379.1 112.4 A177 177 0 0 0 357.6 78.6" stroke=none fill=none
+ path ocean3 "M286.5 157.6 A74 52 -26 0 0 153.5 222.4 A74 52 -26 0 0 286.5 157.6 Z" fill=#1f5fa8
+ circle earth3 220,190 44 fill=#2f7d5a
+ circle cap3 220,190 12 fill=#e8eef7 op=0.8 in=earth3
+ circle harbour3 259.5,170.7 5 fill=#ffd166 stroke=#0b1222 width=1.5 in=earth3
+ circle moon3 379.1,112.4 13 fill=#c8d1de
+ text day3 452,222 "DAY 3 OF 3" size=14 weight=700 fill=#8dccff anchor=start
+ circle key3 452,246 5 fill=#ffd166
+ text high3 466,251 "Harbour: high tide" size=16 fill=#e8eef7 anchor=start
+ text low3 466,251 "Harbour: low tide" size=16 fill=#e8eef7 anchor=start
+ spin earth3 0s..6.25s -373 origin=220,190 ease=linear
+ spin ocean3 0s..6.25s -13 origin=220,190 ease=linear
+ follow moon3 0s..6.25s path=route3 ease=linear
+ hide low3 0s
+ hide high3 1.5625s
+ show low3 1.5625s
+ hide low3 3.125s
+ show high3 3.125s
+ hide high3 4.6875s
+ show low3 4.6875s
+ say 0.3s "The pattern repeats, but high tides come almost an hour later than the day before."

Gemini 3.8 Flash
- reel 640x360 29s bg=#0b1222 poster=19 sub=words
- path route "M397 190 A177 177 0 0 0 379.1 112.4" stroke=none fill=none
- spin earth 15.5s..21.5s -360 repeat=2
- words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
- follow moon 15.5s..27.5s path=route
- spin ocean 15.5s..27.5s -26 origin=220,190
+ reel 640x360 35s bg=#0b1222 poster=19 sub=words
+ path route "M397 190 A177 177 0 0 0 357.6 111.4" stroke=none fill=none
+ spin earth 15.5s..21.5s -360 repeat=3
+ words tide 17.06s,18.61s,20.17s,21.72s,23.28s,24.84s,26.39s,27.95s,29.50s,31.06s,32.62s "harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide,harbour: high tide,harbour: low tide"
+ follow moon 15.5s..33.5s path=route
+ spin ocean 15.5s..33.5s -39 origin=220,190
```

</details>

### eclipse-longer

> Make totality last two seconds longer.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZQEgu51cPBhHeGDT-MfUEPR4FUjQiW2p_31DvGamd7ZOQFSUpVkZYon-FbbfmT6Cq13VwgdAfcNifnub-cGGA0zMZwp3IiGef15GsAMzXz_zfjQzU99YODONO4GwU11RwxuIOCrsRZGE-ru962JCcvCmza1-0Get_LLBn-_w8URQ2P8971j7bwbDHDnbpwePJGFIseXrEAwU3BwvlRPeJZKKRgdB_KVPKYaeDpXN-cbPhxG4wNIyfOnQj9UrWnoEOglQOiDJcgUiiyH5A9gZ40HWkRKgPv_qFIKbtRfulCViND21lZPdCRqy0Pd-9oS8DRAiUIeEbRaEW1by7zZEDTLposFlG1lcjJZ226gaxQmL1GcCjitiPrYyI2s5dhFFQqS52lY2Un9EZLmXiorIJkn9in4OjctC0jiaD6GRtkiv8Po7H2be5KXJyHLDObrsQSdSSGParmWx2QtgRpLbMCNFe6SjS6scIT8A9zV_VgVkanmNNUMwVUojjmQYar6wU3hECe5shFLyQhNCz6Mk-W1TcFpKpFhJN-7ppJw7YcK0-zA5g4YKz9OHjozjjQw3Lo1A2-zQS-mDvb-eUbSZC7_G6YZQ_LXa1haY22MymNawLWvb4u5mBvsPa55gmbJxR3C5AcIDoboyDTZ3F0yXLybYi5Xf3uqwxwpFLgnZrWdOWFz2kaxBiyGQBYIRbE7uD0Svp_aNKgdqHEHNtmr1ePMFMiYhxxByxUkjVKZ3gtJOKEoEV7j0r7vpEArFAWCSvWvMNnq8k_K5CBzFEp_AtGQZyhyjEZ7xMwidn2cGIoMFyF3HbGRRqpXq6rZTWlazF6VGoXCxa3Rq7Wzzs8TyTfU6vjFxuscdHqMm3EbU61Xi0vBSnAmOBesZ0cXac7AwVwu5CtM39GQMlpe_0SjH96wWEA5w-aHNyzEQ8MFqxhwDU3OkPz5y9Odbd8Qg6m94_2Qf5-Ifx4PfBE_xjPU7krgpiD2PD1PwxeGi3W3frhsMsWAGs-PMYOewRtPX3cyXzjS6-JG6G2gRgA7uDoOcHVD6Bj6sCX734kDmHMU0nk4k40_t539_w"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-before.jpg" width="200" alt="eclipse-longer: before"></a><br>[`eclipse.reel`](../evals/edit-bases/eclipse.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncfWK4eDfFXK7-9tSEOVIocE_Majt9wva0jWINWAyBLBHKcndwdyR8P7XJqh1Y4A5ss1erx5kpkDEPOUIhV5DUSmXFXkjCCUWF8BqX7n0nBYVCUSKotPgVJltd_kmZHGSOQhWfQArIMxQ5RqM9YmYR-yFODEWGi5C7jthKLdWrVdXspjQtZ6_KAoXCxa3Rq40zzs8TyTfU6vjFxuscivQYN-M2pkWxWlwKVoIzwbngYnZ0meYMHPTlQr7G9B0NmUXLVz_RGOwbFgsoslj98IaFeGi4YHMGXEOTMyR__vJ0ZzO0xKAb73g_5N8n4p_HA1_Ej_EMjbsSuCmIPU_Pk_3CcDHuNtjLJlMMqPb8GDMYGLz29HUn84UjvT5uhMEEagWwg6vjAFdnQ88whC3Z_04cQJ-jkM7DmUz8ue3s_wc"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fZXLjuM4DEX3-QrCtejFCAYlv5IeeNGLbmAWs6r5AcWmY08rliHKncp8_UDyo6qC6lrZka5JijxXcUQGyhxfshJBz97C-VI_4VkqpWCy7MnV8pgWwPO5vlnX8uEJvjdmmJi-QufsFXxPwENLIr79be0Ik2YmhjP5G9EY15_nEfTYxvfv2vk-_ho8A_e6tTfwdm56YrAjAV-1MTBp3_R_bkm0XxbepGnsL3K8hV82-OcdLpYYWu1-7hkb6-yogXt74_RwmLTzICXHumEY6063dPD04sEP3hBkCkWWQ_IN2BrtgJYTJ8DDf1QrBTcaLr2vK0ToBmPqJzoSddWhGVxjCHgeoUIhjwiFWhVd18i83RQUe1CUiyjbwuSks67bRNdwyrxCcSrhtCqaYyu3Yg2HLKpUkDzP41qdLD5SUsylshKS2P5PxdeYtCohCX3-WBraFuo7TNbctyEmeXUSssogPo8VFJkU8qiWZ3VM1hBYYIUt2KnGvWWT9ascIf9Ad7W_1o7ItOA0LRi8rVEccyDNVA-jnf0hTHKtRiwhgzQt-TDNhtc0JaepRIaJ3GDbWsJ1GGtMswPrO2CI_Dh56PU00chw61eg34JOL7rx5v458GkSw_-BacaQ_PVKfqeNCdw_og-2e_1axGB2NPew5gjaBfI7-NmN4C2Mgcg02eg-MVycnYPJVr4dNT76AwXunl-x0ydsT9soVrcEE8gSoSx3grsj4fupzaPahQXuwjZ7RT3MTIEMfsgRCrmKpFYqK_ZAEk4oKoRXu3TvMykoFIoSQaXF7zTZSvknYXKQOQpVfCIpIM9Q5BhAe9TEJvZDmBiKDJdG7n3EVmqpXlFVkaY0LSOrskChcKE1sNpYY12cSL6pVuIXjNc5FOkxbIZtTItiRVwKVoIzwbngIhJdpjkDe325kKsxfVeGzALyFcfbdCvE2zrDeNDVQG8qWj4IFa1svKlIPCRftDkDrgbKGZIfv7222QwtMejGWd5v7_fu-OfxJhfhYI6hsVcCO3uxe-t5Hr8wXIy9DeNla1kwq3b8aDkYGJx29HUv5guH8vqw4QfjqRXAFq6WPVzt6HuGwW8u_3dmD_ocmmodnMmEf629-v8B"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncfWK4eDfFXK7-9tSEOVIocE_Majt9wva0jWINWAyBLBHKcndwdyR8P7XJqh1Y4A5ss1erx5kpkDEPOUIhV5DUSmXFXkjCCUWF8BqX7n0nBYVCUSKotPgVJltd_kmZHGSOQhWfQArIMxQ5RqM9YmYR-yFODEWGi5C7jthKLdWrVdXspjQtZ6_KAoXCxa3Rq40zzs8TyTfU6vjFxuscivQYN-M2pkWxWlwKVoIzwbngYnZ0meYMHPTlQr7G9B0NmUXLVz_RGOwbFgsoslj98IaFeGi4YHMGXEOTMyR__vJ0ZzO0xKAb73g_5N8n4p_HA1_Ej_EMjbsSuCmIPU_Pk_3CcDHuNtjLJlMMqPb8GDMYGLz29HUn84UjvT5uhMEEagWwg6vjAFdnQ88whC3Z_04cQJ-jkM7DmUz8ue3s_wc"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −4 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLkqQ2ELz3V1Qwhz1YQZTEq3sdHHxYR_jg0_gH1FA0eNUSoRLb0_56h3jNTO_snAApqUqyMsUTfGvMMDJ9hc67K4SegIeWxHz3t3MWRs1MDGcKNyI7rz9PFrRt5_tv2od-fhoCA_e6dTcIbmp6YnCWgK_aGBh1aPrftyY6LAtv2jTuB3neyi8b_P0OF0cMrfbf946N885q4N7dOD14IgNlji9ZiaCn4OB8qZ_wLJVSMDoO5Gt5TAvg6VzfnG_5cBi1DyAlz58Kg6073dIh0EuAMARDkCkUWQ7JH8DOaA-0iJQAD_9RrRTcaLj0oa4QoRuMqZ_oSNRVh2bwjSHgyUKFQh4RCrUiuq6RebshaJatKBdQtpXJSWddt4GuUZi8QnEq4bQimmMrN7KGYxdVKkieJ7uyk8VHSJp7qayEZJ7Yp-Dr3LQqIYmj-RgaZYv8DqMz923uSV6dhKwymK_HCopMCnlUy7U6JmsJLLDCFtxY4y7Z6MIKR8g_wF3dj1URmRacpgVDcDWKYw6kmerBuikc4iRXNmIpGaFpyYdxMry2KTlNJTKM5AfX1hKug60xzQ6s74Cx8uPkodfjSJbh1q8ZeJsNetFNMPfPM5Imc_nfMM0Ykr9ew9JpY2JUHtMCrnt9W8zFnDX3uOYJ2iUXdwiTtxAc2OjINNncfWK4eDfFXK7-9tSEOVIocE_Majt9wva0jWINWAyBLBHKcndwdyR8P7XJqh1Y4A5ss1erx5kpkDEPOUIhV5DUSmXFXkjCCUWF8BqX7n0nBYVCUSKotPgVJltd_kmZHGSOQhWfQArIMxQ5RqM9YmYR-yFODEWGi5C7jthKLdWrVdXspjQtZ6_KAoXCxa3Rq40zzs8TyTfU6vjFxuscivQYN-M2pkWxWlwKVoIzwbngYnZ0meYMHPTlQr7G9B0NmUXLVz_RGOwbFgsoslj98IaFeGi4YHMGXEOTMyR__vJ0ZzO0xKAb73g_5N8n4p_HA1_Ej_EMjbsSuCmIPU_Pk_3CcDHuNtjLJlMMqPb8GDMYGLz29HUn84UjvT5uhMEEagWwg6vjAFdnQ88whC3Z_04cQJ-jkM7DmUz8ue3s_wc"><img src="https://muskec06.github.io/tinyreel/media/edits/eclipse-longer-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −4 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- part 17s ground in=fade
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ part 19s ground in=fade
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0

GPT-6.2 Sol
- part 17s ground in=fade
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ part 19s ground in=fade
+ move moon2 13s..17s from=150,20 to=300,40 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0

Gemini 3.8 Flash
- part 17s ground in=fade
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ part 19s ground in=fade
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0

Qwen 3.8 Flash
- part 17s ground in=fade
- move moon2 11s..15s to=150,20 ease=in
- color sky 11s..14s #4a90d9
- fade corona,s1,s2,s3,s4,s5 11s..12s 0
+ part 19s ground in=fade
+ move moon2 13s..17s to=150,20 ease=in
+ color sky 13s..16s #4a90d9
+ fade corona,s1,s2,s3,s4,s5 13s..14s 0
```

</details>

### refraction-glass

> Change the water to glass (n = 1.5).

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLjuM2ELz7KwoaBEgQgSApUZIT6BDkOnsJAuRMSZRFjEwaJL2y81X5hnxZQEq2Z7y7wOZku13V1S92v-APNTrZB23NL5j1YQpQJiinzQGLDMpBBpQCgzo4pTwOVnlYE62ys-eAguNHgxaMFMVPkGaAn-3iMdjF_IowKXh5VOiUGXCUb8pDwgcnF8zWvqFz9k0ZsnNKzahKeikqCl4S4dEd2hfaMc45TtYH5VrO4M9du1g3-N0uqEtA0GFWKDjNixLZX9N1SyLq-Qxe_61azrGoaG1rSjHqeW5fVKPUWO-c6sOWZ0lz1lDwPb2wO4xVJa263ayNgj-7UfbqBiyK9dOHmEL7Uo9doSoseghTy9foZqkdBM9Z1SCT2m0BsXJzvx-7om8gTT9Z1_ogXdiIa0yC55xSZOnX95BToMa6o5zBGpHXNH3wprzHudHWOBkRGKSf2jIXsKeWbqkGJ1MZIzlVpRY5rx_JjuPAqurZSXFzcpJhgpNXhuxTI9BQvLJGgDU0-7qLYs3JWKPuZI7s08bCKy8rUoDXNam-w0WvXT8rnCYbrEEj8oZCbGUbx7EaxFpmycAqmjPGkZXi339uJX5go8CG5eCU51xwZAX_JnYdqcMsvUfJaR5niRX0ErO4B3jPoG8GNqjb0KzFWx1sQ8l5zvYUjFeXpvkwlE_tWlCWNOZZ7mmiPIrUSNFtEhV6eWqdPZvhPV8pA0GbxBNFmfOK_x--U3K-6wpefJvPnwZlN8pBbY-YekIoEX43xGzS9DBPCPe70c6zXW7tXI2IY9JG1B3PwT0hBSmeGTfzncNX3e2hCBIBgtTPvMoTUr9TwujssaU_PMFqT0jzwf0DGGUer4kmJUaTVPwrDiBbjexh5GBFNBWxGsmU5ilfhyJP7c5T01hJ9hEp7sjUCx5ryVMxd15eEb8he01BBCc_q9lDm0dgsYs-x9kEPUMH9M56r3xKA3GHaRPsuidJljz-TGPC2W9hXfHbatTb4kWwi3QDwqR96rgakkaOTvXy7NW2pbVP10JFga-5_90e4yHS6d6M1oUrRv1Z3a5RHgW_uEhh0hEYFvvR2Z-TTIrLdL3foOh5e6zxHPntHkVn7_L66GctYypNxJykCzibQbntkKwVsAY6eCzyCnsOObzF1Z7jU4tBa5O4i7PmgNO8avwH"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-before.jpg" width="200" alt="refraction-glass: before"></a><br>[`refraction.reel`](../evals/edit-bases/refraction.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXBjuM2DL3nKx48KNCihiDJlu208KHodfZSFOhZtuVYGEcKJGWd9Kv6Df2yQrKTzGR3ge0pCcPHRz5S5Av-UKOTfdDW_IJZH6YAZYJy2hxwmKX3kAGlwKAOTimPg1Ue1kSr7Ow5gDf40aAFI-InSDPAz3bxGOxifkWYFLw8KnTKDDjKN-Uh4YOTC2Zr39A5-6YM2TmlZlQlvRQVBS-J8OgO7QvtGOccJ-uDci1n8OeuXawb_G4X1CUg6DArFJzmRYnsr-m61RD5fAav_1Yt51hUtLY1pRj1PLcvqlFqrHdO9QF-lh1KmrOGgu_phd29WFXSqtvN2ij4sxtlr26ORbF--hAraF_qsStUhUUPYWr5mtwstYPgOasaZFK7LR9WbuH3Y1f0DaTpJ-taH6QLG3BVXvCcU4os_foecErUWHeUM1gj8pqmD96U9zw32JonIwKD9FNb5gL21NKt1OBkUjGCkyq1yHn9KHYcB1ZVz0GKW5CTDBOcvDJknxqBhuKVNQKsodnXQxRrTcYadQdzZJ82FF55UZE9eF2T6jtC9Nr1s8JpssEaNCJvKMQm2ziO1SBWmSUDq2jOGEdWin__uUn88I0Emy8HpzzngiPjzTd914la21dymsdZYgW9xCruCd4r6JuBDeo2NKt4a4BFBuVQcp6zPQXj1aVpPgzlU7sWlCWNdZZ7miAPkRopuo2iQi9PrbNnM7zHK2UgaJNwoihzXvH_g3dKzndewYtv4_nToOxGOajtDVNPCCXC74ZYTZoe5gnhfjfaebbLrZ2rEXFM2uh19-fgnpCCFM-Im_mO4Svv9lAEiQ6C1M-4yhNSv2PC6OyxpT88udWekOZD-IdjpHm8JpqYGE1U8a84gGw1soeRgxXRVEQ1kinNU74ORZ7anaemsZLso6e4e6Ze8KglT2LuvLwifkP2mpIITn5Ws4c2j8RiF32Oswl6hg7onfVe-VQG4g7TJtg1CZKliD_TWHD2W1g3_LYa9bZ3Eewi3YAwaZ86robEkaNTvTx7tS1p7dOxUJHga-F_t8d4hnS6NqN14YpRf1a3W5RHwi_uUViUCVekhf8x3J-TTJzLdL0foRh7e652xPrq4mHy22WKcd-V-DHgqmhSKfqcpAs4m0G5LdAqhjXQwWORV9hzyOEtrvYcX13MX5uEXZw1B5zmleM_"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVa7bus4EO39FQOlXF6CpKxXoWLLBZJ6y4ASR7EQWhRIOo73q7bb_n7ZghSlRL4PXNzKMDln5sxwzrEtoobyyN7zkoG8eAPdS_vAOi6EgNk4j7YVHNyla6_GKneYpfXAj7RwYHGwsvejmQ4e3z340WuEXDCS15D9fbqBHl9OHjqclINxghctncvAjf9gK0q4YrhuK8ZATv3J2PY8KqURhlHr9gFrxKE6WOz9goSGEV4zOJbsnfMihfEmH4rioMcJwV3sIHtcA4ti-XTemldsH2qlKqzgOip_asVCWsvRAmc14WUJmRxt4rfl71ifqzIFLzxCuGAVZMvXr__BBC1wWnyDbVAOYuE2GXuWOo6nLOOHaIqN2lIlUeO0ACXdqT2StTFvZZxlwMUZ8JqIqt7ww6BCA3f4nBSHWfoTWHnjkD0JwaBm8JgLBrxm2ffh-cJ-MhNuaAHZU0LBY14JegRR1b-QoB9trxHO0r6iBSEYCQ-T5jMMQ6mKZbaSg2hqwnkF2bH4-u86y3JdDpzUBgvFEkxAnhdElAwyUX8HttuphBykwrSuzFHKaOEOZ_N2fwaDNeeWES4OysrrMkVGS0cpp6Vb0qTOlmNGa3cYjNbmur8I8RCG2YYkWzoBPF7nlN_jPi42nNhVzKmIAaUDTilb7tKWBX3S0FU83LanoMdwTJt0ITk0MUuztSMFcB7PeOzRyVtsAbLHmMJpc3WgzHWC6wknGD3M0jlchgVBTePkzaJYmkX8H4zmDrK_Vivw5iqtAn_CuKaoIC75jHbGSY39RUsL3sSAJOl9pieU7mJRLTX9SfqYgcBgrL99GcY3BIUvFtFBh705owPZmYsHf8XJ375E56HZIdkZcyDnWVqc_LPC2Z9gnNowjmXH4tHzt_YW-FmjQBvzGgpN_rfMrdOmfwXOC8KLoGz2zo8MbLt3uJ-6WEzxrGWHGnheEF6t7vQzS8L32ThUIHhNqgpExSKDD003fZWnQiX0cm6tuUxqAa8D22B5wYgQxa_Ce3-Reg8uxSdwp5phbfLODbe30ihVUELJY-W8Fj9mwJNfbNg4rLxhROQMsq0dP873MxuGbpDyM-9d5VIslX9Ef62ckB91ywqyNIfvVlWDSrKO70s-vTJZ327xqk29axfJde6OE21yN4Rj1PuRVmt45ER2rZId_ZC83NvDnx82EzQRhKVvgOcOlUK1_fxDL6comKiXvawfP_1dkC5Yi0b5hi4KLaIJuMUW_Dgn2fXaOLy3i-AJ0ZssSq1vMAYr-h8"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +45 −36 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXLbus2EN37Kw4UFGhRQSApUZJbaFF0m7spCnRNSyOLiEIaJB3F_ap-Q7-sICXbSe4NcLuyPT5nzrw484A_aHSqD9qaXzDr4xRAJpDT5ojjrLyHCqgkBjo6Io-jJQ9rolUd7DlAtPjRoAMv5E9QZoCf7eIx2MX8ijARvHomHMgMeFZP5KFwItPrGbO1Tzg4-0Sm2DmiGXXFXsuaQVSF9Dgcuwd24EIInKwP5DrB4c-HbrFu8LtdoNeAoMNMKAXLywrZX9NlSyIK-gxe_02dEFgoWruGMYx6nrsHaonGZueoD1ueFct5yyD27JXfYLwuB9nvZm0I_uxG1dMVWJbrpw8xhe6hGQ8l1Vj0EKZOrNHNSjtIkfO6Raa02wLi1eZ-Px7KvoUy_WRd54NyYSOuMUmRC8aQpV_fQ06BGuue1Qzeyrxh6UO01S3OjbbGyQuJQfmpq3IJe-rYlmpwKpUxklNVGpmL5p7sOA68rj86Ka9OTipMcOrCkX1pJVqGR95K8JZl33ZRrjkZa-hGFsi-bCw8irIpBETTFPV3uOi162fCabLBGrQybxnkVrZxHOtBrmVWHLxmOecCWSX__eda4js2CmxYAb5vcyEFMtF-it1G6jDb_gmVYDmPPSjZK-fvh-qTwXnThe2dVBWL8Vf71dc9-VbJw0ar0atT5-zZDG_bSGQgWZt4sqxyUYn_w3ek5puuFOXnfPFhAHajGmh7nMwXBSuk3w1OLetUcF8Uwu9GO892ubZpNSK2v4uoG15A-KIoi_Ij42q-ccSquz0AWUSALJqPvNoXRfNGCaOzzx374QOs8UXRvnN_B0aZ-ythSYmzJBX_ioPFVyO_GwV4GU1lrEYyrXOSr53OU794VewjSN5AqQ0illGkOu68uiB-Q_aY9INTLzR7aHOPKTbQ5ziboGfogN5Z78mnDBDXkjbBrquvyJLHn1nMNfstrGt723Z626UIdlFuQJi0T82mIWnkOFCvzp62xat9ugAUBb7l_nf7HG-LTidktC5cMOoXuh6YPAp-dWTCQiZckJb4e3d_TippLtPlflleNC0UQ3X2fJygtg2_vsl4dvx2d6JCTJaGI733uxY2FSsCTsoFaON1nOqJrg5TYayBDh6LusCeQw5vcbHn-PhiLtokwuKsOeI0qz4K_Qc"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +15 −16 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVBjuM2ELz7FQUNAiSIQJCUKGkS6BDkOnsJAuRMWy2bGJk0SHo1zqvyhrwsICXbM95dYHOyTXdVdXU32U_4g0avd9E4-wsmsz9EkI3kjd1jP-kQoCNqhYH2nihg7yjA2XSqt-4cITv8aNFDMPUTtB0QJjcHDG62vyIeCEEfCVuyA476lQI0QvR6xuTcK7bevZJlG080oan5W9VwyJqpgO2-f-JbIaXEyYVIvpcC4bztZ-eHsNlEeouIJk6ESvKyqlH8dbisHpJeKBDM39RLiZnSad9yjtFMU_9EHdHYbjzt4mLzSIM5H1HzUnQc8pm_iVuwrKu6HuFOPWet2kzGEsLZj3pHV0BVLZ8hJkP9UztuK2owmyEeernkOmnjoWQpmg6FNn5NT9SrzPO4rXYdtN0dnO9D1D6uwKURSpaScxT51_eAc6LW-aOeIDpVtjx_yK6-5bnCljwFUxh0OPR1qbLb1Wr0Ohc1gXN1WlXK9m52HAfRNI8k1ZXkpOMBXl8Eik-dQsfxIjoF0fHi6xTV4sk6SzewRPFpReFFVi2TkG3Lmu-g2Bm_mwing4vOolNlx6HWso3j2AxqKbMWEA0vhZAoavXvP9cS32OTwBorIbkqpZIoZPet2Gs7jmYYJtq8GzfUkpdpwkTF35KnW7o3P7tuEANdR2gp5UJwZZCleOYQsnnrui9H9d68GXXNk-v6mWfIvWSdVttVosFOn3rvznZ4jyeyULzLOFXVpWzk_8F70tNNV8nq23j5MDabUQ-0XnAeGONMhc2Q3ORZEoExGTajmyY3X5u7HCINTZ-ibvESMjBWseoRcT2-YeSiu14bxVKAYu0jrgmMte-UMHp37PkPD2FtYKz7QH8PTDL3u8WzkuBZKv2VxlEsh-J-KCGqdFSlauSjPA3lMhRlbneZmyZq9pwi1S0y90KmWspczE3QF6RvKF5yEtHrzzQFGHtPLHUxlDjbaCaYiJ13IVDINpBeNGOjW5JgRWb8mSfDxW9xef7Xh9KsjzKim7UfEA8m5I7TkDVKbGmnz4HWF9yEvEkoCXyN_nd3TDvK5FU0Oh8vGM1nui6qMgl-saziTDZekLfBR7o_DzprzofLbUMl7vW6pmUV1m2V6N45-8izFDIXJ8WctI8424H8SrTUwFmYGDDrC9w5lggOF3dOly2lbWzGzt7ZPU7TovEf"><img src="https://muskec06.github.io/tinyreel/media/edits/refraction-glass-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +11 −11 |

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
- say +0.3s "That is why a straw in a glass looks broken at the surface."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same bend makes a straw look broken.
+ rect slab 40,180 290x100 fill=#16406b
+ text lglass 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L236.9 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 202,252 "28°" size=15 fill=#ffd166
+ say 0.5s "Light travels in straight lines, until it crosses from air into glass."
+ say +0.3s "At the surface it bends toward this dashed line, because light is slower in glass."
+ say +0.3s "Coming in at forty five degrees, it goes on at about twenty eight."
+ say +0.3s "That is why a straw in a glass of water looks broken at the surface."

GPT-6.2 Sol
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- reel 640x360 24.5s bg=#0b1222 poster=21 sub=words
- text title 320,34 "Why light bends" size=22 weight=700 fill=#e8eef7
- rect water 40,180 290x100 fill=#16406b
- line surface 40,180 330,180 stroke=#7fb3e6 width=2
- text lair 52,168 "air" size=14 fill=#9fb3c8 anchor=start
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- line normal 185,70 185,284 stroke=#9fb3c8 width=1.5 dash=4,5 op=0
- line straight 185,180 275,270 stroke=#ffd166 width=1.5 dash=3,5 op=0
- path ray1 "M85 80 L185 180" stroke=#ffd166 width=3 fill=none
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- circle photon 85,80 5 fill=#fff6d5
- text a1 160,112 "45°" size=15 fill=#ffd166
- text a2 202,252 "32°" size=15 fill=#ffd166
- rect glass 420,100 130x180 fill=none stroke=#c8d1de width=2 op=0
- rect gwater 422,190 126x88 fill=#16406b op=0
- line straw 440,80 490,190 stroke=#ff8a5b width=6 cap=round op=0
- line seen 508,190 534,262 stroke=#ff8a5b width=6 cap=round op=0
- line real 490,190 523,262 stroke=#ff8a5b width=2 dash=3,5 op=0
- draw ray1 1s..2s
- follow photon 1s..2s path=ray1
- draw ray2 2s..3.3s
- follow photon 2s..3.3s path=ray2
- fade normal 5.2s..5.7s
- follow photon 6s..7s path=ray1 from=0%
- follow photon 7s..8.3s path=ray2 from=0%
- fade straight 10.2s..10.7s
- fade a1 11.2s..11.7s
- fade a2 13s..13.5s
- fade glass,gwater,straw,seen 14.9s..15.5s
- fade real 20s..20.5s
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
- say +0.3s "That is why a straw in a glass looks broken at the surface."
- say +0.3s "Light from the part under water bends on its way out, so you see it in the wrong place."
+ reel 640x360 auto bg=#0b1222 poster=21 sub=words
+ part 14.5s refraction
+ text title 320,38 "Why light bends in glass" size=26 weight=700 anchor=middle fill=#e8eef7
+ rect glass 90,180 460x115 fill=#193f55
+ line surface 90,180 550,180 stroke=#8dd7e7 width=2
+ text lair 108,166 "air" size=15 fill=#b0c3d6
+ text lglass 108,207 "glass · n = 1.5" size=15 fill=#b9eaf2
+ line normal 320,66 320,295 stroke=#b0c3d6 width=1.5 dash=4,5
+ line straight 320,180 418,278 stroke=#ffd166 width=1.5 dash=3,5
+ path ray1 "M220 80 L320 180" stroke=#ffd166 width=3 fill=none
+ path ray2 "M320 180 L372.4 278" stroke=#ffd166 width=3 fill=none
+ circle marker 220,80 5 fill=#fff6d5
+ text a1 298,117 "45°" size=16 anchor=end fill=#ffd166
+ text a2 335,260 "28°" size=16 anchor=middle fill=#ffd166
+ move title 0s..0.5s from=0,12
+ draw ray1 0.6s..1.6s
+ fade marker 0.6s..0.8s
+ follow marker 0.6s..1.6s path=ray1
+ draw ray2 1.6s..3.1s
+ follow marker 1.6s..3.1s path=ray2
+ fade marker 3.2s..3.6s 1..0
+ fade normal 4.5s..5s
+ fade straight 5.4s..5.9s
+ fade a1 9.2s..9.6s
+ fade a2 11.2s..11.6s
+ say 0.6s "Light slows down when it passes from air into glass."
+ say +0.3s "It bends toward the dashed line perpendicular to the surface."
+ say +0.3s "Measured from that line, forty-five degrees becomes about twenty-eight."
+ part 10s apparent_depth in=fade
+ text depth_title 320,38 "Why the rod looks bent" size=26 weight=700 anchor=middle fill=#e8eef7
+ rect block 115,150 410x140 r=5 fill=#193f55 stroke=#8dd7e7 width=2
+ text block_label 135,177 "glass" size=15 fill=#b9eaf2
+ line exposed 218,77 270,150 stroke=#ff9c73 width=6 cap=round
+ line apparent 270,150 350,225 stroke=#ff9c73 width=6 cap=round
+ line actual 270,150 350,262 stroke=#ffbd9f width=2 dash=4,5
+ line apparent_leader 361,225 382,225 stroke=#ff9c73 width=1
+ text apparent_label 390,230 "apparent tip" size=15 fill=#ffbfaa
+ line actual_leader 361,262 382,262 stroke=#ffbd9f width=1
+ text actual_label 390,267 "actual tip" size=15 fill=#ffdfd0
+ fade block,block_label,exposed 0s..0.6s
+ fade apparent 0.6s..1s
+ fade apparent_leader,apparent_label 4.2s..4.7s
+ fade actual,actual_leader,actual_label 6s..6.6s
+ say 0.6s "A straight rod partly embedded in glass can look bent."
+ say +0.3s "Light bends as it leaves the glass, so the tip looks closer to the surface than it really is."

Gemini 3.8 Flash
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- rect water 40,180 290x100 fill=#16406b
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- text a2 202,252 "32°" size=15 fill=#ffd166
- rect glass 420,100 130x180 fill=none stroke=#c8d1de width=2 op=0
- rect gwater 422,190 126x88 fill=#16406b op=0
- line straw 440,80 490,190 stroke=#ff8a5b width=6 cap=round op=0
- line seen 508,190 534,262 stroke=#ff8a5b width=6 cap=round op=0
- line real 490,190 523,262 stroke=#ff8a5b width=2 dash=3,5 op=0
- fade glass,gwater,straw,seen 14.9s..15.5s
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
- say +0.3s "That is why a straw in a glass looks broken at the surface."
- say +0.3s "Light from the part under water bends on its way out, so you see it in the wrong place."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same bend makes a pencil look broken.
+ rect glass 40,180 290x100 fill=#163d5c
+ text lglass 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L237.2 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 198,252 "28°" size=15 fill=#ffd166
+ rect gblock 420,170 130x110 fill=#163d5c stroke=#7fb3e6 width=2 op=0
+ line pencil 440,80 490,170 stroke=#ff8a5b width=6 cap=round op=0
+ line seen 508,170 534,242 stroke=#ff8a5b width=6 cap=round op=0
+ line real 490,170 523,242 stroke=#ff8a5b width=2 dash=3,5 op=0
+ fade gblock,pencil,seen 14.9s..15.5s
+ say 0.5s "Light travels in straight lines, until it crosses from air into glass."
+ say +0.3s "At the surface it bends toward this dashed line, because light is slower in glass."
+ say +0.3s "Coming in at forty five degrees, it goes on at about twenty eight."
+ say +0.3s "That is why a pencil viewed through a glass block looks broken at the edge."
+ say +0.3s "Light from the part inside the glass bends on its way out, so you see it in the wrong place."

Qwen 3.8 Flash
- # Refraction: light entering water at 45 degrees goes on at about 32 (n = 1.33) and slows down; the same bend makes a straw look broken.
- rect water 40,180 290x100 fill=#16406b
- text lwater 52,200 "water" size=14 fill=#9fb3c8 anchor=start
- path ray2 "M185 180 L246.3 277.6" stroke=#ffd166 width=3 fill=none
- text a2 202,252 "32°" size=15 fill=#ffd166
- rect gwater 422,190 126x88 fill=#16406b op=0
- fade glass,gwater,straw,seen 14.9s..15.5s
- say 0.5s "Light travels in straight lines, until it crosses from air into water."
- say +0.3s "At the surface it bends toward this dashed line, because light is slower in water."
- say +0.3s "Coming in at forty five degrees, it goes on at about thirty two."
- say +0.3s "Light from the part under water bends on its way out, so you see it in the wrong place."
+ # Refraction: light entering glass at 45 degrees goes on at about 28 (n = 1.5) and slows down; the same bend makes a straw look broken.
+ rect glassmedium 40,180 290x100 fill=#24344f op=0.75
+ text lglass 52,200 "glass" size=14 fill=#9fb3c8 anchor=start
+ path ray2 "M185 180 L237.2 277.6" stroke=#ffd166 width=3 fill=none
+ text a2 205,252 "28°" size=15 fill=#ffd166 anchor=middle
+ rect gglass 422,190 126x88 fill=#24344f op=0
+ fade glass,gglass,straw,seen 14.9s..15.5s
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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXNcrM2FN3zFGfIsoSRxI9xOiy-XTfddaZrGS5GExkRSQSnL9IH6ot1hHBqp99kBRbnnHvuj6-e8MdI0PRO9gUrqfPo4dWFHHrlvJw6Qk-d6snBj4ST1OEsh8DrGdKD4wKvZgcJR-TkCnmWanLhyyfi1_AUATlSPN91HJTP8QOdNetJWixuj-PkhWAXTXliiTTqkl2LmkFUDqdz-8ROXAiB2ThPtuU13HJqV2N7lySeriEHrwmFYFlRIv3MMYVTf1ErxJ5re2AMg9K6faKGaDgks9EfmNW78UgFKzJRC4jiEJ-CZaIQ6c44DqeiaxJLnceJ5AUHlglRomDs2sC2Ysd1jSxrirhxBS9ZxpsSJbuWDLYtd9gwNLI6QU1tEItpjBq8ZpngDGko-e6fF__3v5dETe24xlh6hairjB8bFOwq6rtYJcliGB5jaQ3RhFg1Un4Xi38XS6-RTG8cvGIZZ7tT_PP3NhwtxE2oekzUzC27kQXEcSfzBzL_St6db-TYrGHRnV0uSCteZ6IRqMoyPgsW2valXaS1mh3Bmu4VVVNloqhRlJm41aY-HUTDEq2mMO8WZZBhDDULcjWct-aVQlt73hNW1fuxrdDJubVmmfpEdWbCvLgRpSgzXteQ1pr1uTfrFLMp2KfKMPQBEfMZZE_76DKX5yyvXOJmNcXx4nnl8lzklcMzZzBWndXUbkMpGpB01KrJLD7K0BvPQmGLjVW65GLeKczEMa9dnnOe1w7etDXL2D35Lh6PyMLh23Db_25rIo8Wo_bXTma332Ifi-hzKxQ_5iIQg7dkXrT7zz8vw4fGYSarTN8KXNTUsrzcnUoLwWJlhMNzczO6d__e6FaBre93DG9alj3zB2Di5AcCBOmP217btpw3q7T9tqJGku-KLJzqKU83xi8sLxzS38gS_GrwqrQ5W3lxcMrDTIQLeUsYrIm7cNszGeTUb19v-DuomTag8eNPQ_0eMgoAvW3ufYGbxcObzcKm4mKIbbHGZG7791Htz1F6dGaZvINyP78OXjbZeBZs0tsidXyNh341j6rfrfeXcG9cpNZxDAZpvxQHWg0-3C6h3B9b8_I0-Rc"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-before.jpg" width="200" alt="lever-three-metres: before"></a><br>[`lever.reel`](../evals/edit-bases/lever.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLcqQ4ELzzFRn4OJiQxMPYGxzmNpe9bcSe1VA0CgvESMLY-yP7QftjG0K0t7tnwycFUmZlVpUoPeCPkaDpjewLNlLn0cOriRx65bycO0JPnerJwY-Ek9RhL4fA6xnSg2OCV4uDhCNycoM8SzW7cPKJ-C2sRUCOFPfN6ncxB-Uh5z7GCMfGj2SxyY8c39FZs52kxeoOfScngl015Ykl0qhL9l7UDKJyOJ3bB3biQggsxnmyLa_h1lO7Gdu7JPH0HnLzmlAIlhUl0s_cUzj1F7VCHDVonxjDoLRuH6ghGp6SxegPLOrNeKSCFZmoBUTxFFfBMlGI9GA8D6eiaxJLnceJ5IQnlglRoqjZewPbigPXNbKsKeLGDbxkGW9KlOy9ZLBtecCGoZHVCWpuQ7CYxqjBa5YJzpCGVhz-efGr_6Mkam7HLWrpDaKuMv7coGDvor7SKkkWw3CrpTVEE7RqpPxKi3-lpbdIpp8cvGIZZ4dT_PP3fmlaiEug6jZRs7TsQhYQzweZ35D5PflwvpNjs4ZVd3adkFa8zkQjUJVlXAsW2nbXLtJaLY5gTfeKqqkyUdQoykxcalOfnkTDEq3m8B9YlCEMY6hZCFfDeWteKbS15z1hU70f2wqdXFpr1rlPVGdmLKsbUYoy43UNaa3ZHnuzzTGbgn1GGYY-IGI-g-zpuLrM5TnLK5e4Rc3xevG8cnku8srhkTMYq85qbvdLKRqQdNSq2aw-hqGfPAuFLXZW6ZLJvFG4E8957fKc87x28KblgmXsmn0lyCO0cBBf6e0_3t5FHj3G4PetzC7fxf5dpNHoXin-nItADOaSZdXuvwR4GQ4ah4WsMn0rMKm5ZXl5OJUWgsXSCIfH5mL0aP-10b0Ee-OvGN60LHvkN8DEyQ8ECNLvl4EXR5fZpO33GTWSfFNk4VRPebozvrG8cEh_kCX4zeBVaXO2cnJwysPMhIm8JQzWxCG5D5psn4zh9IK_gpr5alz-KvV7yCgA9D7Sj8luVg9v4EdLRxwXRfbZep3OzSS-ifznKD06s87eQbn_fzNedqNxL4oph8mE7Ec57yWIh2a-8_3VzH8Jj8wktY5XY5D2rmDQavDhKQot-NgbmqfJvw"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +7 −7 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVZLjuM2EN37FAXNMrLAj34eQIu5QDYZIGtaKllEU6KbpFrduUiOkn1ysYCkpLFnBmgP0CvCQtWrelXvkTaICsqcvPKSgJidhvOl-UTOlDEGV20dmoaWYOdzs2jT2YPDVwdOOoXAGUl5DcnXAUHhC5oErPwLG5bDgvIyuKYiBMTUDto0o-w6hdBLpZpPWCP21eFwFcZBbQGfZ6GOnbROTC0erlq9wVW-aAcJJyxlZQ6c1_FkJGU8T1akU3_mbX0w2Do4oxiBcpIyVgKvyWsNpmFrYFuLvMQYOCzACpLSuoScvOYETJOvYX1fi-IMcmo8WmQ7KGAVSRllkDB4uqw0KX-P5jpGOTXDEiurBXhRpIwQ4OSVlTeVcxS87-8rKwU8VK4hoTeV6eOV1RKh8JkCI0VKaRlZwH9_A4URGvC__v1n3MDLnyLGwWxYDHK-YtE7LPoIVqR66EWHq5SIzTKSFfZgr3KKi2QZs1nGM2bhSAloIy9yauL6CaCw2MhJzy7C4DNNfVt8zarswYo38JiQfHFRYbApzKbgBoQBxYtEA1aGRq4WOr1MWRJSfyMZt5B8XTQ8SaUvRowWhAM9IYzoDIKeXViDDd-2IB_jwa0YcS-YJavYKbGg9HRBcxRm9Avy7d8onv-y5PmDmucPip5vqucfIHu-6Z4_KHy-KZ9_gPQ3MOwd_zD1G1-efoQBvsHxH-F4gOO_DId2Vi7ezYSsl7Mv8ROdr6CnB6_rUb9g2CTJam8yC043lJD0zo6DL7LOiNvozpUjD9bMb1wev-Xe5O97fKWWB4vn9xb_XS9gVeA3oPfjcfdjJOfdCk6DGwyuBrb3Tv8zxjk5ot2NC9LCxaDw49NTAA9kPq9AZxTOglt0ClZH3yNascQxh17cgAYW8bbfAZWF1ujlLMy9__tZtWYeIeElT1l1An6q4lmTlBXldxcAKiWvFsHo9gny0s-sAJ6nbDNWea5YTQ5KTgi-GC3qlJ7qGFvUYJ3RT-iviY52CIvs3NAU0IprY_Q8dTHzOtshpuY8njXfU_u-o2W5puY3qYGQMEYvkND8lNKqAFpW8QwgVbJ7y2OsThVnVDGAlZD8MQqlQgebVqv3tLqiBcH4xDQ0kUZgkp1sltGMbxIUZhVgYeFY7wL0887ZrQCD9sOk93inG5IeKb0Nu3lz9h3PFu23F8HMCj-DALtTg14Y6I0eQ1D829OKCZTsHYjwSL2F0lly-B8"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +44 −29 · 1 warning | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXLcqQ2FN3zFafwcjAliYdpp1jMbjbZpSprdXNpVFYjRhLGzo_kg_JjKUm00-1JeUUhzrnn3AdXD_hjImh6JfuMjdR58vDqQg6Dcl7OJ8JAJzWQg58IR6nDWQmBlzOkB8cFXi0OEo7IyQ3yLNXswpcPxG_hWQXkROk8UpSPB8ZPZLHJ9xLfcbJmO0qL1e2KTl4IdtVUZpZIo63ZW9UyiMbheO4f2JELIbAY58n2vIVbj_1m7OCyzNNbyMZrQiVYUdXIP7LN4dRf1AuxZ90_MYZRad0_UEc0PmWL0e9Y1KvxyAWrCtEKiOopPQUrRCXynXEYj9WpyyydPI4kLxBNIUSN6sDeOthe7LhTJ-uWEm7awGtW8K5Gzd5qBtvXO2wcO9kcoeY-BEtpTBq8ZYXgDHko_u6fV7_630ui5n7akpbeINqm4IcOFXsT7Y1WTbIax3strSG6oNUi5zda_CstvSUy_eTgDSs4253in7_jmPQQ10DNfaJm6dmVLCAOO5nfkfln8u48klOzxlWf7HpB3vC2EJ1AU9fpWbHQtk_tIq3V4gjWnF7QdE0hqhZVXYhrbdrjk-hYptUcJt-iDmEYQ8tCuBbOW_NCoa0DHwibGvzUNzjJpbdmnYdMncyMZXUTalEXvG0hrTXb42C2OWVTsY8o4zgERMpnlAPto8tcWbKycZlb1JzGi5eNK0tRNg6PnMFYdVZzH4dSdCDpqFezWX0KQz95EQpbRVbtsot5pTATh7J1Zcl52Tp403PBCnbLvhHkCVo5iK_04o8Xu8iTxxT8cyuL63sV36s8GY2V4odSBGIwly2rdv8lwOvwoXNYyCoz9AIXNfesrHen0kKwVBrh8Nhdje7tvzUaSxAbf8PwpmfFI78DZk6-I0CQf7-uuLi9vNmkHeKOmki-KrJwaqAyj4xvrKwc8h9kCX4zeFHanK28ODjlYWbChbwljNaktRgXTQE5D_HrFX8DNfPNuvxV6veQUQDouMT3XW5WD2_gJ0t7HJdE4m69TeduE99F_nOSHiezzt5Buf-_JZ6j0XSWxI4kvYu5p1MzfzL81bJ_DvfJRWqdZmKU9lOloNXow60Tav8eO1nm2b8"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +7 −7 | <a href="https://muskec06.github.io/tinyreel/playground/#z=fVXNcrQ2ELzzFF34GExJ4sesUxy-Wy65pSpn7TIsKmsRloSx8yJ5oLxYShLr7PpL-UQhTU93zwzDA_6YCJreyD5jI3WePLy6kMOgnJfziTDQSQ3k4CfCUepwVkLg5QzpwXGBV4uDhCNycoM8SzW7cPMZ8Wt4ViFyonQeIcrHA-MnstjkR4kfOFmzHaXF6nZGJy8Eu2oqM0uk0dbsvWoZRONwPPcP7MiFEFiM82R73sKtx34zdnBZ5uk9uPGaUAlWVDXyT7c5nPqLeiF21_0TYxiV1v0DdUTjU7YY_YFFvRmPXLCqEK2AqJ7SU7BCVCLfEYfxWJ26zNLJ40jygidWCFGjatl7B9uLPe7UybqlFDdt4DUreFejZu81g-3rPWwcO9kcoeY-JEs2Jg3eskJwhjwUf9fPq5_17yVRcz9tiUtvEG1T8EOHir2L9oarJlmN4z2X1hBd4GqR8xsu_h2X3hKYXjl4wwrOdqX45-84Jj3ENVFzb9QsPbuCBcRhB_M7MP8K3pVHcGrWuOqTXS_IG94WohNo6jo9Kxba9qVdpLVaHMGa0wuarilE1aKqC3GtTXt8Eh3LtJrD5FvUIQ1jaFlI18J5a14otHXgA2FTg5_6Bie59Nas85Cpk5mxrG5CLeqCty2ktWZ7HMw2JzcV-8wyjkOISH5GOdA-usyVJSsbl7lFzWm8eNm4shRl4_DIGYxVZzX3cShFB5KOejWb1ac09MqLUNgqomqXXcwbhZk4lK0rS87L1sGbngtWsFv0DSFPoZWD-I4vfnixizxp5FHk11YW1_cqvld5EhorxQ-lCMAgLltW7f4zwOtw0TksZJUZeoGLmntW1rtSaSFYKo1weOyuQvf23wqNJYiNv0F407Pikd8FZk5-gEUTP64rLm4vbzZph7ijJpJviiycGqjMI-IXVlYO-W9kCX4zeFHanK28ODjlYWbChbwljNaktRgXTQE5D_H2Gn8Tauabdfkz1e_BUQjQcYnvu9ysHt7AT5b2PC6RhOUbbdxt4LuMf_7f7-A52klnQRu9rlK7cFjguCZr6TZxXu_Dy33675b9c_ifXKTWaSZGab9UClqNPvx1Qu0_YifLPPsX"><img src="https://muskec06.github.io/tinyreel/media/edits/lever-three-metres-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +7 −7 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- rect beam 70,224 300x8 r=2 fill=#c8a46e
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
+ # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 3 m the 1 kg outweighs it and tips the other way. A crowbar uses the same rule.
+ rect beam 70,224 360x8 r=2 fill=#c8a46e
+ move lw 9.6s..11.6s to=120,0 ease=inout
+ spin beam 11.6s..13s 20 origin=220,228 ease=inout
+ words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 3 m = 3"
+ say +0.3s "Move the light weight out to three metres, and the seesaw tips the other way."
+ say +0.3s "What counts is weight times distance: one times three is more than two times one."

GPT-6.2 Sol
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- reel 640x360 25s bg=#0b1222 poster=16 sub=words
- text title 320,34 "The lever" size=22 weight=700 fill=#e8eef7
- poly pivot "203,262 237,262 220,232" fill=#9fb3c8
- rect beam 70,224 300x8 r=2 fill=#c8a46e
- rect hw 140,184 40x40 r=4 fill=#ff8a5b in=beam
- text hl 160,210 "2 kg" size=13 weight=700 fill=#0b1222 in=hw
- rect lw 265,198 30x26 r=4 fill=#4ea3ff in=beam
- text ll 280,216 "1 kg" size=11 weight=700 fill=#0b1222 in=lw
- text eq1 150,100 "2 kg × 1 m = 2" size=15 fill=#ff8a5b op=0
- text eq2 290,100 "1 kg × 1 m = 1" size=15 fill=#4ea3ff op=0
- poly fulcrum "516,282 544,282 530,262" fill=#9fb3c8
- ellipse rock 585,236 34,24 fill=#6b7280
- line bar 430,200 600,266 stroke=#c8d1de width=5 cap=round
- icon push 424,166 arrow-down size=30 stroke=#ffd166 op=0
- spin beam 1.5s..2.5s -10 origin=220,228 ease=inout
- fade eq1,eq2 3.5s..4s
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- fade push 19.2s..19.6s
- pulse eq1,eq2 14s..18s period=2 min=0.4
- spin bar 20.5s..22s -8 origin=530,262 ease=inout
- move rock 20.5s..22s to=0,-12 ease=inout
- say 0.5s "A seesaw tips toward the heavier side."
- say +0.3s "Here two kilograms sit one metre from the pivot, and one kilogram one metre on the other side."
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
- say +0.3s "A crowbar uses the same rule: a small push far from the pivot lifts a heavy rock."
+ reel 640x360 auto bg=#0b1222 poster=16 sub=words
+ text title 320,38 "The lever" size=24 weight=700 anchor=middle fill=#e8eef7
+ part 8s equal-distance
+ poly pivot "302,264 338,264 320,234" fill=#9fb3c8
+ rect beam 130,226 380x8 r=2 fill=#c8a46e
+ rect hw 250,186 40x40 r=4 fill=#ff8a5b in=beam
+ text hl 270,212 "2 kg" size=13 weight=700 anchor=middle fill=#0b1222 in=hw
+ rect lw 355,200 30x26 r=4 fill=#4ea3ff in=beam
+ text ll 370,218 "1 kg" size=11 weight=700 anchor=middle fill=#0b1222 in=lw
+ text eq1 205,116 "2 kg × 1 m = 2 kg·m" size=16 anchor=middle fill=#ff8a5b
+ text eq2 435,116 "1 kg × 1 m = 1 kg·m" size=16 anchor=middle fill=#4ea3ff
+ spin beam 2.2s..3.2s -10 origin=320,230 ease=inout
+ fade eq1,eq2 3.2s..3.7s
+ say 0.5s "At equal distances, the heavier side tips down."
+ say +0.3s "Two kilograms at one metre outweighs one kilogram at the same distance."
+ part 10s longer-arm in=fade
+ poly pivot3 "302,264 338,264 320,234" fill=#9fb3c8
+ rect beam3 130,226 380x8 r=2 fill=#c8a46e
+ rect hw3 250,186 40x40 r=4 fill=#ff8a5b in=beam3
+ text hl3 270,212 "2 kg" size=13 weight=700 anchor=middle fill=#0b1222 in=hw3
+ rect lw3 355,200 30x26 r=4 fill=#4ea3ff in=beam3
+ text ll3 370,218 "1 kg" size=11 weight=700 anchor=middle fill=#0b1222 in=lw3
+ text left3 205,116 "2 kg × 1 m = 2 kg·m" size=16 anchor=middle fill=#ff8a5b
+ text right1 435,116 "1 kg × 1 m = 1 kg·m" size=16 anchor=middle fill=#4ea3ff
+ text right3 435,116 "1 kg × 3 m = 3 kg·m" size=16 anchor=middle fill=#4ea3ff
+ text result 320,300 "The lighter side tips down." size=19 weight=700 anchor=middle fill=#e8eef7
+ move lw3 0.8s..3s to=100,0 ease=inout
+ hide right1 3s
+ fade right3 3s..3.4s
+ spin beam3 3s..4.2s 10 origin=320,230 ease=inout
+ fade result 4.2s..4.7s
+ say 0.5s "Now slide the one-kilogram weight out to three metres."
+ say +0.3s "Weight times distance is greater on the right: three beats two, so the seesaw tips the other way."
+ part 7s crowbar in=fade
+ poly fulcrum "363,279 397,279 380,256" fill=#9fb3c8
+ ellipse rock 460,235 34,24 fill=#6b7280
+ line bar 158,198 460,258 stroke=#c8d1de width=5 cap=round
+ line push 158,143 158,183 stroke=#ffd166 width=4 cap=round
+ poly arrow "149,175 167,175 158,187" fill=#ffd166
+ text label 158,126 "Small push" size=17 weight=700 anchor=middle fill=#ffd166
+ fade push,arrow,label 0.9s..1.3s
+ spin bar 3s..4.5s -8 origin=380,242 ease=inout
+ move rock 3s..4.5s to=0,-11 ease=inout
+ say 0.5s "A crowbar uses the same rule: a small push far from the pivot can lift a heavy rock."

Gemini 3.8 Flash
- # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 2 m the 1 kg balances it. A crowbar uses the same rule.
- rect beam 70,224 300x8 r=2 fill=#c8a46e
- move lw 9.6s..11.6s to=60,0 ease=inout
- spin beam 11.6s..13s 10 origin=220,228 ease=inout
- words eq2 11.5s..11.6s "1 kg × 1 m = 1,1 kg × 2 m = 2"
- say +0.3s "Move the light weight out to two metres, and the seesaw balances."
- say +0.3s "What counts is weight times distance: two times one equals one times two."
+ # The lever: weight times distance decides the balance. 2 kg at 1 m tips a seesaw against 1 kg at 1 m; at 3 m the 1 kg tips it the other way. A crowbar uses the same rule.
+ rect beam 25,224 390x8 r=2 fill=#c8a46e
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
+ words eq2 11.5s..12.5s "1 kg × 1 m = 1,1 kg × 3 m = 3"
+ say +0.3s "Move the light weight out to three metres, and it tips the other way."
+ say +0.3s "Weight times distance: two times one equals two, but one times three equals three."
```

</details>

### doppler-three-semitones

> Make the pitch drop three semitones instead of two.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh12kcclx_wALbVGRGRRIKXxOF8fkJI99u6OgfXFBorVxWa1SNQL_ukJv9tpGsiBuo6a-VdoeONohLfL2Hr05rUnB-1hZjT2SB56bDHYEznYsaGA99pj0t5Tm-BAjV48Ye4JjXY4LGPTk8cyReik34JET7qNQn5ypFsf1o6wy4wD9WZs2c4RDcgVf09zDqk8Dq_1Cz8IKSUm62dytRDwy6E-Wdd66KU1tj4u3jS7md5nzGYeCKnkSaqw__6oe3jzH9VS4kTmtZ_rgnN0ZhjqFyqJumLnqJnhrG7BE5nx2I1SG0d0skqL3WBGwqBHCpxCBk7897Oz_1L9UnWHtClxMu3c1xKt9n0tVCLkzjR2xNkuUJwnUigsntzaU6qu9Vsr8URnuwyRLSqJ_dku2xFEuvW0brZrjGsGwkmg4onMJWSxnWy0I12li7ZNu2ZrLYWdan4tlRBp-WRtClHmT9YqyFQ9WZtBlvLJ2hxp-qxXBdLiWa9KKPmsVxVU8axXgiOTP2tWvA_hTodvPJPI-buUcHX2g2vT6AOyPJFKQZbvItDSOxrMWDfaXToa9HFCwROpBC5XrOsynekLMV6B3iDLeSIKjv36NF3uQP79Ne66VuT52nusHiyE3KrjC_agWJFOu24t7nRL23vCPWOcZX53tG_rA6c8Y6LwmG2dSZ5wkPZUh3dBu920DH473IU3kTO2rTnLcDRjzZlc9U8CimWeMcVyD86qnW_0cINXAeWCMXG3xaW4uJI2SCJjhWcsY-Wd3gUXnMlHkhLlLW9DU-Ss8owVd5oXVAimHmmmqG55G6pQMuEZK9eGrqoXXMjVks9UFYS4JW5whoqlwZO1p6vsBRfp6sxnshmEvCVucA7Bo9eCfzOpj5XskW4OkX7QNrAIZyhWa-7n9bGSPx5YAaFuiRtchmNE09M73Q-8eDy0EiK7JW5wFbaLrqtv5vaxUj4eXAVR3BIvHzMPO0bns29md7NUPZ5eYJa3zBXvDar4TWR-BcKjoC7j2I12Jg_l8VUlf6nkqV9wpmLQqWdn8GaHmjMhN2khg1lfVPKnSh7-fqLi9RnhI8P-b-NnGjHba2ZbU1rrTMhYk_YxMrB9rPmFs9Rj_4duejgzvsJ4hAc_7ADbrXkvgadxjjmsc_aIU0_uI8qdtIeeMfd6xtEeaZzvtb-EVJdc6U2vPYWOPOxpXJNfAm8D4bzmwpAKYwoMm29Z817za4yDyVqzhsXQXtT5UfwMm09mbnq0zk7-XiyEwNWpkd4odji-kv8NdhzON_E0ntBRsCoEtNay_e5_"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-before.jpg" width="200" alt="doppler-three-semitones: before"></a><br>[`doppler.reel`](../evals/edit-bases/doppler.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh2yyGIvOeYHaKk1IiKLAimNx_n6gJTssXd3HMQXGyhWF5vVIlEv-Ksn_GGnaSAH6jpq5l-h4Y2jEd4uY-vRm9eeHLSHmdHYI3noscVgT-Rgx4YC3muPSXtPbYIDNXrxhLknNNrhsIxNTx7LFKGTfgsSPek2CvnJkW59WDvCLjMO1JuxZTtHNCBX_D3NOaTyOLzWL_wgpJSYrJ_J1ULAL4f6ZF3roZfW2Pq4eNPsZnqfMZt5IKSSJ6nC_sej7uHNP1RLiROZ136uC87RmWGoX6gk6oqdo2aGs7oFT2TGYzdKbRzRySotdoMZCYMeKXAKGTjx38_O_k31S9Ud0qbEybRzX0u02ve1UImQO9PYEWe7QHGeSKGweHJrT6m61m-txBOd7TJEtqgk9me7bEcQ6dbTutmuMa4ZCCeBiicyl5DFdrLRjnSVLto27ZqttRR2qvm1VEKk5ZO1KUSZP1mrIFP1ZG0GWcona3Ok6bNeFUiLZ70qoeSzXlVQxbNeCY5M_l-z4n0Idzp845lEzt-lhKuzn1ybRh-Q5YlUCrJ8F4GW3tFgxrrR7tLRoI8TCp5IJXC5Yl2X6UxfiPEK9AZZzhNRcOzXp-lyB_Ifr3HXtSLP195j9WAh5FYdX7AHxYp02nVrcadb2t4T7hnjLPO7o31bHzjlGROFx2zrTPKEg7SnOrwL2u2mZfDb4S68iZyxbc1ZhqMZa87kqn8SUCzzjCmWe3BW7Xyjhxu8CigXjIm7LS7FxZW0QRIZKzxjGSvv9C644Ew-kpQob3kbmiJnlWesuNO8oEIw9UgzRXXL21CFkgnPWLk2dFW94EKulnymqiDELXGDM1QsDZ6sPV1lL7hIV2c-k80g5C1xg3MIHr0W_LtJfaxkj3RziPSDtoFFOEOxWnM_r4-V_PHACgh1S9zgMhwjmp7e6X7gxeOhlRDZLXGDq7BddF19N7ePlfLx4CqI4pZ4-Zh52DE6n303u5ul6vH0ArO8Za54b1DFbyLzKxAeBXUZx260M3kojy8q-aaSp37BmYpBp56dwZsdas6E3KSFDGZ9e1HJV5X8998nWl6fET417P80fqYRs70mtzWrtc6EpDVpH4MD28eaXzhLPfZfddPDmfEVxiM8-2EH2G5NfQk8jXNMY52zR5x6ch-B7qQ99Iy51zOO9kjjfK_9e8h2yZXe9NpT6MjDnsY1_yXwNhDOazoM2TBmwbD5ljjvNb_EUJisNWtkDO1FnZ-F0LD5ZOamR-vs5O_FQhRcnRrpjWKH4yv532DH4XwTUuMJHQWrQkxrLdvv_gU"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKgXAh2yyGIvOeYHaKk1IiKLAkmNx_n6gJLssScZL-KLBBSrq7urSYKOaECu-Huac0jlcXitX_hBSCkxWR_I1ULAz4f6ZF3roefW2Po4e9PsAr0HBBMGQip5kirs_-wJv9tpGsiBuo6asIc3f1MtJU5kXvtQF5yjM8NQv1BJ1BU7R02As7oFT2TGl2qU2jiik1Va7AYzEgY9UuQUMnKWvw_O_kX1S9Ud0qbEybShryVa7ftaqETInWnsiLOdoThPpFCYPbm1plRd47dSlo7Odh4Wtqgk9mc7by2IdKtpTbZrjGsGwkmg4onMJWSxdTbaka7SRdumXbOVlsJONb-GSoi0fDI2hSjzJ2MVZKqejM0gS_lkbI40fdarAmnxrFcllHzWqwqqeNYrwZHJ_2vWch4a7RD3eCaR83cp4ersP45Now_I8kQqBVm-i0hL72gwY91od6lo0McJBU-kErgcsa7LdKYvxOUI9AZZzhNRcOx789qTu5yB_N_HuOtakedr7Uv0YCHkFj3Y08NgRTrtujW40y1t9wn3jHGW-d3RvtFqhmdMFB7B1pnkCQdpT3W8F7TbTfPgt-YuvImcsW3NWYajGWvO5Kp_ElAs84wplntwVu18o4cbvIooF4yJuxSX4OJK2iCJjBWesYyVd3oXXHAmH0lKlLe8DU2Rs8ozVtxpXlAhmHqkmaK65W2oQsmEZ6xcC7qqXnAhV0u-UlUQ4pa4wRkqlkZP1pqushdcpKszX8lmEPKWuME5BF-8FvzTpD5Wske6OUT6QdvAIvZQrNbcz-tjJX88sAJC3RI3uIxtLKand7ofePF4aCVEdkvc4CqmW1xXn-b2sVI-HlwFUdwSL5uZx4yL89mn2d0sVY-nF5nlLXPFe4Nq2ROZX4F4KajLOHajDeShPL6p5IdKnvqCM4WTfqM6OIM3O9ScCblJCxnN-vGiku8q-fnvCy2vz4hbDfs_jA80IlhoeONohPYwAa0zb-Qxab88HNh-ifmFs9Rj_103PZwZX2E84rUfM8B28HYe2wSexgA7B3TOHnHqyRFCv953J-2hA0KvA472SGO41_6tJ90mV3rTa0-xIg97GpdEPoG3kXDGYR6bHvMEPbZrcqzX-r3mN-rNuIqe4SdHuo3lLTp2bCg23OulW09b8smEpkfr7OTvxeJTcHVqpDdaKhxfyf8KOw7nJXQpcu3QUbQqPtNay_a7fwA"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +1 −2 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh2yyGIvOeYHaKk1IiKLAimNx_n6gJTssXd3HMQXGyhWF5vVIlEv-Ksn_GGnaSAH6jpq5l-h4Y2jEd4uY-vRm9eeHLSHmdHYI3noscVgT-Rgx4YC3muPSXtPbYIDNXrxhLknNNrhsIxNTx7LFKGTfgsSPek2CvnJkW59WDvCLjMO1JuxZTtHNCBX_D3NOaTyOLzWL_wgpJSYrJ_J1ULAL4f6ZF3roZfW2Pq4eNPsZnqfMZt5IKSSJ6nC_sej7uHNP1RLiROZ136uC87RmWGoX6gk6oqdo2aGs7oFT2TGYzdKbRzRySotdoMZCYMeKXAKGTjx38_O_k31S9Ud0qbEybRzX0u02ve1UImQO9PYEWe7QHGeSKGweHJrT6m61m-txBOd7TJEtqgk9me7bEcQ6dbTutmuMa4ZCCeBiicyl5DFdrLRjnSVLto27ZqttRR2qvm1VEKk5ZO1KUSZP1mrIFP1ZG0GWcona3Ok6bNeFUiLZ70qoeSzXlVQxbNeCY5M_l-z4n0Idzp845lEzt-lhKuzn1ybRh-Q5YlUCrJ8F4GW3tFgxrrR7tLRoI8TCp5IJXC5Yl2X6UxfiPEK9AZZzhNRcOzXp-lyB_Ifr3HXtSLP195j9WAh5FYdX7AHxYp02nVrcadb2t4T7hnjLPO7o31bHzjlGROFx2zrTPKEg7SnOrwL2u2mZfDb4S68iZyxbc1ZhqMZa87kqn8SUCzzjCmWe3BW7Xyjhxu8CigXjIm7LS7FxZW0QRIZKzxjGSvv9C644Ew-kpQob3kbmiJnlWesuNO8oEIw9UgzRXXL21CFkgnPWLk2dFW94EKulnymqiDELXGDM1QsDZ6sPV1lL7hIV2c-k80g5C1xg3MIHr0W_LtJfaxkj3RziPSDtoFFOEOxWnM_r4-V_PHACgh1S9zgMhwjmp7e6X7gxeOhlRDZLXGDq7BddF19N7ePlfLx4CqI4pZ4-Zh52DE6n303u5ul6vH0ArO8Za54b1DFbyLzKxAeBXUZx260M3kojy8q-aaSp37BmYpBp56dwZsdas6E3KSFDGZ9e1HJV5X8998nWl6fET417P80fqYRs70mtzWrtc6EpDVpH4MD28eaXzhLPfZfddPDmfEVxiM8-2EH2G5NfQk8jXNMY52zR5x6ch-B7qQ99Iy51zOO9kjjfK_9e8h2yZXe9NpT6MjDnsY1_yXwNhDOazoM2TBmwbD5ljjvNb_EUJisNWtkDO1FnZ-F0LD5ZOamR-vs5O_FQhRcnRrpjWKH4yv532DH4XwTUuMJHQWrQkxrLdvv_gU"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +1 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVbLjuM2ELz7KwqeYwSCpKhXAh2yyGIvOeYHaKk1IiKLAimNx_n6gJTssXd3HMQXGyhWF5vVIlEv-Ksn_GGnaSAH6jpq5l-h4Y2jEd4uY-vRm9eeHLSHmdHYI3noscVgT-Rgx4YC3muPSXtPbYIDNXrxhLknNNrhsIxNTx7LFKGTfgsSPek2CvnJkW59WDvCLjMO1JuxZTtHNCBX_D3NOaTyOLzWL_wgpJSYrJ_J1ULAL4f6ZF3roZfW2Pq4eNPsZnqfMZt5IKSSJ6nC_sej7uHNP1RLiROZ136uC87RmWGoX6gk6oqdo2aGs7oFT2TGYzdKbRzRySotdoMZCYMeKXAKGTjx38_O_k31S9Ud0qbEybRzX0u02ve1UImQO9PYEWe7QHGeSKGweHJrT6m61m-txBOd7TJEtqgk9me7bEcQ6dbTutmuMa4ZCCeBiicyl5DFdrLRjnSVLto27ZqttRR2qvm1VEKk5ZO1KUSZP1mrIFP1ZG0GWcona3Ok6bNeFUiLZ70qoeSzXlVQxbNeCY5M_l-z4n0Idzp845lEzt-lhKuzn1ybRh-Q5YlUCrJ8F4GW3tFgxrrR7tLRoI8TCp5IJXC5Yl2X6UxfiPEK9AZZzhNRcOzXp-lyB_Ifr3HXtSLP195j9WAh5FYdX7AHxYp02nVrcadb2t4T7hnjLPO7o31bHzjlGROFx2zrTPKEg7SnOrwL2u2mZfDb4S68iZyxbc1ZhqMZa87kqn8SUCzzjCmWe3BW7Xyjhxu8CigXjIm7LS7FxZW0QRIZKzxjGSvv9C644Ew-kpQob3kbmiJnlWesuNO8oEIw9UgzRXXL21CFkgnPWLk2dFW94EKulnymqiDELXGDM1QsDZ6sPV1lL7hIV2c-k80g5C1xg3MIHr0W_LtJfaxkj3RziPSDtoFFOEOxWnM_r4-V_PHACgh1S9zgMhwjmp7e6X7gxeOhlRDZLXGDq7BddF19N7ePlfLx4CqI4pZ4-Zh52DE6n303u5ul6vH0ArO8Za54b1DFbyLzKxAeBXUZx260M3kojy8q-aaSp37BmYpBp56dwZsdas6E3KSFDGZ9e1HJV5X8998nWl6fET417P80fqYRs70mtzWrtc6EpDVpH4MD28eaXzhLPfZfddPDmfEVxiM8-2EH2G5NfQk8jXNMY52zR5x6ch-B7qQ99Iy51zOO9kjjfK_9e8h2yZXe9NpT6MjDnsY1_yXwNhDOazoM2TBmwbD5ljjvNb_EUJisNWtkDO1FnZ-F0LD5ZOamR-vs5O_FQhRcnRrpjWKH4yv532DH4XwTUuMJHQWrQkxrLdvv_gU"><img src="https://muskec06.github.io/tinyreel/media/edits/doppler-three-semitones-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +1 −1 |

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
- notes 12.2s A4,F4,A4,F4,A4,F4,A4,F4,A4,F4,A4,F4 0.4 wave=tri vol=0.12
+ notes 12.2s G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4,G#4,E4 0.4 wave=tri vol=0.12
```

</details>

### dns-wikipedia

> Look up wikipedia.org instead of example.com.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=nVa7kuM2EMz1FVPcwIG5KAAEHzoXMwd2comvyjFIDlcokQQLA60kf70LgB6rO90Gl7GAnu5G4zF8gT-__gOTtfvD-gU0LHpGmMweAU96XidkvZ2hw97OSGH-MHfoQA-DQyLozqBpb5Y38DsEZ63P41esInTv6Aj0MsRBMh5_I7DHJcmk-T_inF7oiA4MQa_7HQ4wWgcLnjx4MyPbOMQJKsVPRcVB1gTdW_vCOyGlhNWSR9eKCujQtUfrBtr4VOonhELyvFCQ_WWP1wWOZhkIjKfrQjIg8x-2UsIRzdvOtzXnMJppal-wQRzrjcPeQ-fskdBBwfNagqj5qanAtc0FKipZFBrIO7vH9kWhLsYRjmbwu1YmS90EQpT5toLsQnaRFsWFZDt2Rd8k9MEluCg4ZB825FpTf243RhnMSs6j25r_3G3SvbqFQdOuLXOVjPTJR0g7i6yfue7NmtClhGxbMNEoJkXJhLpWlT_6rhG5FmDXlifzDglkyXNRchCSn8oH74PslLp5H8dBVNVj0m6CQvBcNBwyh2Sn93vWT_QTRSrVC8VaWUjINO1vh_tarx6KPpq21oOqeV5xEIqf1CfHo2-0qvA709b6CUrF86aB7KNk-Wx_7RzFYkS_oNbbOYmJuoHs4539THWhKCrVr4kulDRl1UC2kGBPzrV6lO2N6yeEmd7SltYl1LcdGKuhTDsw6gEvd54TY5yVtPHnFdM1IsYkUwT9wZF1CRwYS9YQYxVtZvueRipirCYYnZ3bVyF4_lpxQE3YmsUe_B1YM0WMNYHV21ZUPH_dyqfIhgXSLasi8jVAH5HRTjh32wtyS5v4ksVBoSgXFSspHccQVR4-vosvf7xsd3kh4iKFZM3d6nOnoghAdff5E5hiEViy4sbYNM-hJSsDNPq_sr7-DBx9bpm8QH9MPyYVn5htjF9sWUP37Yy1cbQk4Jv1MBFeHkIpoxGpwtSKztihFTCbpeVMbUifgceI_93hAmd7gHh4nvREGGy8PHlAufC1Hjw6GI0jDwvipbmkZsmyyP07D1Flf_vQMUMrvT5KORx3pt8Bee1CR_K35-Z6G7-EkTOQPueh-Cr_SPxtd_N167yrNYsHbz9pv_mlPWsPdkF4M-9IEf7M_LfbOKQfgk73-8Afc7g0tMRoCPa4ejAL6JT_I9XXa2_PP_b_xEre6fA8xysYpyNBDkfjd7BY8M6sISg9TSzb_A8"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-before.jpg" width="200" alt="dns-wikipedia: before"></a><br>[`dns.reel`](../evals/edit-bases/dns.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVY9b-M4EO39KwZKscUpBElRH96Duiv2mm1ugatpaWQTlkWBQ8fx_foDScuOEyfFdgL55r3HmSFHT_DXz39gtHZ_nL-DhkkfEEazRziZvZmxN5pZt4UNdvaAFBDHwwYd6L53SASbM2jam2kLfofgrPV5_IpRhO4FHYGe-rhIxuM3AnuaklDa_zPu6YlO6MAQdLrbYQ-DdTDhqwdvDshWDnGESvHXouIga4LNtn3iGyGlhNmSR9eKCui4aU_W9bTyKdSPCIXkeaEg-2FPyxEHM_UExtNykAzI_IetlHBCs935tuYcBjOO7RM2iEO9cth52Dh7InRQ8LyWIGr-2lTg2uYCFZUsCg3knd1j-6RQF8MAJ9P7XSuTpc0IQpT5uoLsQnaRFsWFZD1siq5J6KNLcFFwyO5KskTVXxuOyQx2JefRb80_95uUF7_Qa9q1Za6SlS45CfnOIutXvjszJ3QpIZO8YQ1nolRMSrWElR-N14hcC7Bzy5N7hwSy5LkoOQjJX8s7873cKHU1Pwy9qKr7ZLsRCsFz0XDIHJIdX27pfqCfKFKonijGykJCpml_7e8lXt0FvTVtrQdV87ziIBR_VV90SNdoVeE709b6EUrF86aB7K1k-ajA9hDFYop-Q62zhyQm6gayt9f2K9WJoqhUvyc6UdKUVQPZRJyF1j68b211L9wZ140IB9qmotYl1NcaDFVfphoMusfLxefEGGclrfx5xnSXiDHJFEF3dGRdAgfGkjXEWEWrg31JKxUxVhMMzh7aZyF4_lxxQE3Ymske_Q1YM0WMNYHV21ZUPH9ey4fIhgXSNasi8jlA75HRTui89QW5plV8zuKiUJSLipWUGjKkKg8fHxKYv7txNwdCxHMKyZqb28dmRRGA6mb1E5hiEViy4srYNI-hJSsDNB5hYX3-DBx9rpm8QD8WICYrPjTrWAGxZg3dKhpj42pJwFfzcSS8PIdSRiNSha0ZnbF9K-BgppYztSJ9Bh6z_O8OJzjbI8T-eTgdobceQsoDzoXbNB89OhiMIw8T4mXMpLHJssj-Bw_Jyv72YXaGobq8TTmcdqbbAXntwmzy11dnuZTfw8oZSJ_zELzI3xP_2uGycZ3BszWTB2-_GMT5ZVBrD3ZC2JoXpAh_ZP7XdR3Sr8FGd_vAH_NwGW2J0RDscfZgJtCpAvdUP5cpn7_9E0is5J0Or3S8h3E7EuRwMn4HkwXvzBwSpceRZav_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +9 −9 | <a href="https://muskec06.github.io/tinyreel/playground/#z=rVZNb-M2EL37VwyUQw-VCZL6TAEdCuyhe2kLtMCeaWlkEZZFg0PHSX99QUqyZcfJpttcBIjivHnkvDcai9hDnvLnJOegjs7AZls98I2QUsLBkENbiRzouKlOxja0eoAvv_8FvTG74-EXcB2CNcbBwejBETgDzNhtHJ6LxW96p_fYaPUTwaD2CIT2CS3FoIZmREEy_RNaqFXdIYU1NdAJLVs5fHbgtOsREsnjJIXoN3MCNUK1emgItCNQTWORKALS_2AlJZxQbztXFZxDq_u-esASsS1ADXVnbLXXTdPjymLtYGPNidBCwuNCgij4c5mDrcopUOQySRSQs2aH1UOKKmlbOOnGdZUcCW56ECKLH3OIJrCJiEgmkMd2k9Tlvezh0D635DwkL_jbySeYKTk0iroqi9ORRT2y8OWLAurHSVgkkBmPRcZBSP6cXXFo5CZNzxzathF5fn0BtodE8FiUHKK5nHP27HUtJoh7RLyi0oLHOQeR8uf0nUrUpUpzvCFijOshS3lclhD5twuN7-nA69anDpfwA7mN3Y6pRVFCFGwwaf3jHAYKFGT6YxQGGhnIvIRoIM5Os_s8nVs93KVxUNaB4BSucm2xRWtVP8IfbS-CxkTCIfLYh1vs4oPOC3iKdqHgXjsykRAp2p0by4yYvieaWtu6R9jTVowKLDIozgFt3mQr93LAkTlnGTEmCeqjJWNXrWqm0DR8SVlBq715ulrMWEbQWrOv1kLweJ1zcKbiMQdUhJUezNGNSPNpsimuXILlTBJjhc8ewDyAM5XIebx-lEusS0wZYh7PMfPm1_lJvYTTQfStwwFezBHCsb_NJYLGBIHG_ps9t7wBsSFQA3z9c26hLApoP3OWEES_Xrqzoh2BGh066jqGU6frbm722vl-78s3JZvlz6KLqtTRdcZqp5x-wvXY5s_ikp8sLs_hSltLsHd1NSMMdA3wpqc-gBbOeoGTvGQlZyJLmZTpO92yQORK3IOs9WG8Mpn9b8CLk-RbTpqVKScnibM1lmq-K2YJkiXEWOJVdRHzPS13evRSKB5L6GwuX4sJJKcFcsLKYN7yNZmyvE8mYzkxlrN8QaYs3yEzEPjdE5exkvkE8rgkUwSGJUuvyZx7x23TCEF-uw8qCPi4HCrrF7z_BU0GTwmiL5O3vj9hMfhjQDCtt-QeLLqjHd41-9_LYYxwnK1go-rdbOy5b_jRjdQThg16CCNYGDlmqxfTe3Nr8eQzLV7rQ_JZ-g-AnV78jMbJrNOLP9F_tdLELklvrRSK7LOJ0OO9k1aHY084nSmsJr7zH9Bq01QC9nqoOEvPsvG78hC7EKBffPSh1_Lj8brI72kvgbMr-eIv8jWIZirhrHdNQE73PbQWqYtvZ_cBLB4JvSJO2nXmGBqoHrbgOkNnVYLaKj2waPUv"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +53 −35 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVY9j-M2EO39KwbaIkW0BElRH75AXYqkuSYHpKalkU1YFgUOvV7n1wckLXt963VxnUC-ee9xhsPRC_z5_R8Yrd0f52-gYdIHhNHsEU5mb2bsjWbWbWGDnT0gBcTxsEEHuu8dEsHmDJr2ZtqC3yE4a30ev2IUoXtDR6CnPi6S8fgbgT1NSSjt_xH39EQndGAIOt3tsIfBOpjw3YM3B2QrhzhCpfh7UXGQNcFm277wjZBSwmzJo2tFBXTctCfrelr5FOpHhELyvFCQ_WVPyxEHM_UExtNykAzI_IetlHBCs935tuYcBjOO7Qs2iEO9cth52Dh7InRQ8LyWIGr-3lTg2uYCFZUsCg3knd1j-6JQF8MAJ9P7XSuTpc0IQpT5uoLsQnaRFsWFZD1siq5J6KNLcFFwyO5KskTVzw3HZAa7kvPot-Zf-03Ki1_oNe3aMlfJSpechHxnkfWZ787MCV1KyCRvWMOZKBWTUi1h5WfjNSLXAuzc8uTeIYEseS5KDkLy9_LOfC83Sl3ND0Mvquo-2W6EQvBcNBwyh2THt1u6H-gnihSqJ4qxspCQadpf7_cSr-6CPpq21oOqeV5xEIq_qyc3pGu0qvAn09b6EUrF86aB7KNk-aDAoc-CWEzRL6hZt01iom4g-9i2z1QniqJS_ZroRElTVg1kEwn28Gqre-HOuG5EONA2FbUuob7WYKj6MtVg0D1eGp8TY5yVtPLnGVMvEWOSKYLu6Mi6BA6MJWuIsYpWB_uWVipirCYYnD20r0Lw_LXigJqwNZM9-huwZooYawKrt62oeP66lg-RDQuka1ZF5GuA3iOjnXDz1hfkmlbxOYuLQlEuKlZSupAhVXn4-JTA_KeOuzkQIp5TSNbc3D42K4oAVDerX8AUi8CSFVfGpnkMLVkZoPEIC-vrV-Doc83kBfq5ADFZ8aFZxwqINWvoVtEYG1dLAr6ajyPh5TmUMhqRKmzN6IztWwEHM7WcqRXpM_CY5X93OMHZHiHen4fTEXobeygPOAedPcxHjw4G48jDhHgZM2lssiyy_85DsrK_fZidYagub1MOp53pdkBeuzCb_PXVWZryW1g5A-lzHoIX-XviHztcNq4zeLZm8uDtk0GcXwa19mAnhK15Q4rwR-Z_XNch_RpsdLcP_DEPl9GWGA3BHmcPZgKdKnBP9X2Z8vnHP4HESt7p8ErHPozbkSCHk_E7mCx4Z-aQKD2OLFv9Dw"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +10 −10 | <a href="https://muskec06.github.io/tinyreel/playground/#z=nVY9b-M4EO39KwZKscUpBElRH96Duiv2mm1ugatpaWQTlkWBQ8fx_foDScuOEyfFdgL55r3HmSFHT_DXz39gtHZ_nL-DhkkfEEazRziZvZmxN5pZt4UNdvaAFBDHwwYd6L53SASbM2jam2kLfofgrPV5_IpRhO4FHYGe-rhIxuM3AnuaklDa_zPu6YlO6MAQdLrbYQ-DdTDhqwdvDshWDnGESvHXouIga4LNtn3iGyGlhNmSR9eKCui4aU_W9bTyKdSPCIXkeaEg-2FPyxEHM_UExtNykAzI_IetlHBCs935tuYcBjOO7RM2iEO9cth52Dh7InRQ8LyWIGr-2lTg2uYCFZUsCg3knd1j-6RQF8MAJ9P7XSuTpc0IQpT5uoLsQnaRFsWFZD1siq5J6KNLcFFwyO5KskTVXxuOyQx2JefRb80_95uUF7_Qa9q1Za6SlS45CfnOIutXvjszJ3QpIZO8YQ1nolRMSrWElR-N14hcC7Bzy5N7hwSy5LkoOQjJX8s7873cKHU1Pwy9qKr7ZLsRCsFz0XDIHJIdX27pfqCfKFKonijGykJCpml_7e8lXt0FvTVtrQdV87ziIBR_VV90SNdoVeE709b6EUrF86aB7K1k-ajA9hDFYop-Q62zhyQm6gayt9f2K9WJoqhUvyc6UdKUVQPZRJyF1j68b211L9wZ140IB9qmotYl1NcaDFVfphoMusfLxefEGGclrfx5xnSXiDHJFEF3dGRdAgfGkjXEWEWrg31JKxUxVhMMzh7aZyF4_lxxQE3Ymske_Q1YM0WMNYHV21ZUPH9ey4fIhgXSNasi8jlA75HRTui89QW5plV8zuKiUJSLipWUGjKkKg8fHxKYv7txNwdCxHMKyZqb28dmRRGA6mb1E5hiEViy4srYNI-hJSsDNB5hYX3-DBx9rpm8QD8WICYrPjTrWAGxZg3dKhpj42pJwFfzcSS8PIdSRiNSha0ZnbF9K-BgppYztSJ9Bh6z_O8OJzjbI8T-eTgdobceQsoDzoXbNB89OhiMIw8T4mXMpLHJssj-Bw_Jyv72YXaGobq8TTmcdqbbAXntwmzy11dnuZTfw8oZSJ_zELzI3xP_2uGycZ3BszWTB2-_GMT5ZVBrD3ZC2JoXpAh_ZP7XdR3Sr8FGd_vAH_NwGW2J0RDscfZgJtCpAvdUP5cpn7_9E0is5J0Or3S8h3E7EuRwMn4HkwXvzBwSpceRZav_AQ"><img src="https://muskec06.github.io/tinyreel/media/edits/dns-wikipedia-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +9 −9 |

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
- reel 640x360 27s bg=#0b1222 poster=16 sub=words
- text title 320,34 "How a name finds its address" size=22 weight=700 fill=#e8eef7
- text bl 115,96 "browser" size=13 fill=#9fb3c8
- text url 115,130 "example.com" size=17 weight=700 fill=#e8eef7
- text cl 115,222 "cache" size=13 fill=#9fb3c8
- text cip 115,252 "93.184.215.14" size=15 weight=700 fill=#7ee0a1 op=0
- text rl 310,180 "resolver" size=15 weight=700 fill=#ffd166
- text ans 310,232 "ask the root" size=14 fill=#ffd166 op=0
- text rootl 540,88 "root" size=15 fill=#e8eef7
- rect com 470,150 140x46 r=8 fill=#16233a stroke=#c8a46e width=2
- text coml 540,178 ".com servers" size=15 fill=#e8eef7
- text nsl 540,268 "ns1.example.com" size=14 fill=#e8eef7
- circle msg 310,175 7 fill=#fff6d5 op=0
- fade title 0s..0.5s
- type url 1s..2.4s cursor
- fade msg 5.8s..6s
- move msg 6s..7s from=-110,-60 ease=inout
- move msg 7.4s..8.4s to=160,-92 ease=inout
- move msg 8.6s..9.6s to=-160,92 ease=inout
- fade ans 9.6s..9.9s
- words ans 14s,16.5s "ask .com,ask ns1.example.com,93.184.215.14"
- move msg 11.8s..12.8s to=160,-2 ease=inout
- move msg 13s..14s to=-160,2 ease=inout
- move msg 14.3s..15.3s to=160,88 ease=inout
- move msg 15.5s..16.5s to=-160,-88 ease=inout
- move msg 18s..19.2s to=-110,-60 ease=inout
- fade cip 19.4s..19.8s
- fade msg 19.2s..19.5s 0
- pulse cache 22.5s..24.5s period=1 min=0.4
- say 0.5s "When you type a name like example dot com, your computer first needs its number."
- say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot com."
- say +0.3s "The dot com servers point to the site's own name server, and that one gives the number."
- say +0.3s "The number comes back to your browser, and is kept in a cache."
- say +0.3s "Next time, the answer comes straight from the cache, with no trip at all."
+ reel 640x360 auto bg=#0b1222 poster=16 sub=words
+ # DNS lookup: the root points to .org, .org points to Wikimedia's name servers, and the resolver caches the answer.
+ text title 320,34 "How a name finds its address" size=22 weight=700 fill=#e8eef7 anchor=middle
+ text bl 115,96 "browser" size=13 fill=#9fb3c8 anchor=middle
+ text cl 115,222 "cache" size=13 fill=#9fb3c8 anchor=middle
+ text rl 310,180 "resolver" size=15 weight=700 fill=#ffd166 anchor=middle
+ text rootl 540,88 "root" size=15 fill=#e8eef7 anchor=middle
+ rect org 470,150 140x46 r=8 fill=#16233a stroke=#c8a46e width=2
+ text orgl 540,178 ".org servers" size=15 fill=#e8eef7 anchor=middle
+ text nsl 540,268 "ns0.wikimedia.org" size=13 fill=#e8eef7 anchor=middle
+ part 10s root-referral
+ text url1 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7 anchor=middle
+ text askroot 310,232 "ask the root" size=14 fill=#ffd166 anchor=middle
+ circle msg1 310,175 7 fill=#fff6d5
+ type url1 0.5s..2s cursor
+ fade msg1 4.5s..4.7s
+ move msg1 4.5s..5.5s from=-110,-60 to=0,0 ease=inout
+ fade askroot 5.5s..5.8s
+ move msg1 6.2s..7.2s from=0,0 to=160,-92 ease=inout
+ move msg1 8.2s..9.2s from=160,-92 to=0,0 ease=inout
+ say 0.5s "When you type Wikipedia dot org, your browser needs an IP address."
+ say +0.3s "A resolver asks a root server, which points it to the dot org servers."
+ part 10s authoritative-answer
+ text url2 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7 anchor=middle
+ text askorg 310,232 "ask .org" size=14 fill=#ffd166 anchor=middle
+ text askns 310,232 "ask ns0.wikimedia.org" size=14 fill=#ffd166 anchor=middle
+ text answer 310,232 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 anchor=middle
+ text cip2 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 anchor=middle
+ circle msg2 310,175 7 fill=#fff6d5
+ move msg2 0.5s..1.5s from=0,0 to=160,-2 ease=inout
+ move msg2 2.3s..3.3s from=160,-2 to=0,0 ease=inout
+ hide askorg 3.3s
+ fade askns 3.3s..3.6s
+ move msg2 3.8s..4.8s from=0,0 to=160,88 ease=inout
+ move msg2 5.6s..6.6s from=160,88 to=0,0 ease=inout
+ hide askns 6.6s
+ fade answer 6.6s..6.9s
+ move msg2 7.3s..8.4s from=0,0 to=-110,-60 ease=inout
+ fade msg2 8.4s..8.7s 0
+ fade cip2 8.7s..9.1s
+ say 0.4s "Dot org points to Wikimedia's name servers. One of them returns an IP address."
+ say +0.3s "The resolver sends it back to the browser and saves it in its cache."
+ part 7s cached-answer
+ text url3 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7 anchor=middle
+ text cip3 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 anchor=middle
+ text hit 310,232 "cache hit" size=14 weight=700 fill=#7ee0a1 anchor=middle
+ circle msg3 115,234 7 fill=#fff6d5
+ fade hit 1.2s..1.5s
+ pulse cip3 1.2s..3.2s period=1 min=0.4
+ fade msg3 1.6s..1.9s
+ move msg3 1.9s..3s from=0,0 to=0,-76 ease=inout
+ fade msg3 3s..3.3s 0
+ say 0.5s "If the cached answer is still fresh, the resolver can reuse it without asking those servers again."

Gemini 3.8 Flash
- # DNS lookup: a name like example.com becomes a number address by asking the root, the .com servers and the site's own name server; the answer is cached for next time.
- text url 115,130 "example.com" size=17 weight=700 fill=#e8eef7
- text cip 115,252 "93.184.215.14" size=15 weight=700 fill=#7ee0a1 op=0
- rect com 470,150 140x46 r=8 fill=#16233a stroke=#c8a46e width=2
- text coml 540,178 ".com servers" size=15 fill=#e8eef7
- text nsl 540,268 "ns1.example.com" size=14 fill=#e8eef7
- words ans 14s,16.5s "ask .com,ask ns1.example.com,93.184.215.14"
- say 0.5s "When you type a name like example dot com, your computer first needs its number."
- say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot com."
- say +0.3s "The dot com servers point to the site's own name server, and that one gives the number."
+ # DNS lookup: a name like wikipedia.org becomes a number address by asking the root, the .org servers and the site's own name server; the answer is cached for next time.
+ text url 115,130 "wikipedia.org" size=17 weight=700 fill=#e8eef7
+ text cip 115,252 "208.80.154.224" size=15 weight=700 fill=#7ee0a1 op=0
+ rect org 470,150 140x46 r=8 fill=#16233a stroke=#c8a46e width=2
+ text orgl 540,178 ".org servers" size=15 fill=#e8eef7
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
+ text nsl 540,268 "ns0.wikimedia.org" size=14 fill=#e8eef7
+ words ans 14s,16.5s "ask .org,ask ns0.wikimedia.org,208.80.154.224"
+ say 0.5s "When you type a name like wikipedia dot org, your computer first needs its number."
+ say +0.3s "It asks a resolver, which starts at the root servers: they say, ask dot org."
+ say +0.3s "The dot org servers point to the site's own name server, and that one gives the number."
```

</details>

### market-demand-falls

> Make demand fall instead, so the price drops to four dollars.

| before | Claude Haiku 5.5 | GPT-6.2 Sol | Gemini 3.8 Flash | Qwen 3.8 Flash |
| --- | --- | --- | --- | --- |
| <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLk6M2EL77V3QxuYWoJIEAT4pD7kku2ao9y6YxqmWAqOXB3l-_pQceO7Ob2jmpSvr6e9BC_QT_nJdlvIKeOujwRU_dM7gBYbHmiEDo3IgE64AWw36vx9FMp4SF0UwIL4iOwqk15A8pcvrD333ttMFPdl4pD9BYOb8igTWnwQUHb8rWEBLbWcQRqpJfioqDrAgOp_aJH4SUEpaZHNpWFkDnQ7vOtqOdw4sDZ9yIUEieFxyydwEzIPMVWylhRa_c1pxDb8axfcIGsa93wdtVXwzBnuey5n5RFZCz8xdsn_b9oTg2sJrODa2M8Ms9XFVx_UFBcHkd9QH2Va4kZCFz8iWKZCYV6ek4zLYlp62LlRdfqVSVyz2H7N-znpxx1_8vx6nbLdoNWyeyv0TBoVHwZ1lzkEplN7Ml6qLvk9kysk3zhFG88-Jl3eRSccgevuhNOjE8OA_i6WJEcamSenMn3veNVocfidMm7oNHsv9qJ4IH7dCgQfjuiJpDweO6acauJ03BFHSahrbMFcxLy2P1q7iV-VX-fPnR2OMYf5IbRXMz24mqirgQcBHQyFzUCrJf1BZNvb-oqfCtuXdWBxmCKg5FGdcPBZW3Mr9-IGgMIEMA5QNUHw_Q6w7T_8uJMc4U7Tqr1-3alqwixiomKELDbVSsCZsyYdMtE55BCE8RsOHyCMFk3K7SdmiMKFntt9WNeRD5q8gXAULFCsXqd0d7VvqjPWsIOJNq5x-0zavYB7NSMEHg5rbhOQfUhK2Z5rNL2GDqZ5DBp-TBzA1Z8vw3-YCNDmX-KvNFQgAGfEU70lfwXxSyP777vq-DdrDgvIwIq55cetjDNuE4oiWY-x4tywLXr5wVBNmnAR_GgR8RFKfIYE4D2rdnPT39SLTpHM7X92x38yMOgmfQG1c0frBmOhG8zH4szcHdI83nbWJd4WhnSkPnRdsv6LbYOQSQdtAb34p5HLWlR56_5zWq3H8X4563xHcTLP_eCAvuzIVlu28"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-before.jpg" width="200" alt="market-demand-falls: before"></a><br>[`supply-demand.reel`](../evals/edit-bases/supply-demand.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXJjtw2EL33VxQ0vkUhSErUMoEOvju5JEDO7FapJYxGklnsUbe_3uCiXjJ24DkRIF-9hVs9wd-nZRkvoKcWWnzVU_sMtkdYzHBAILR2RIK1R4N-vtPjOEzHiIVxmBBeES35VTOQW6TA6Rb_cLXTBqfeDNMLpR4cauc3JBixs97CTbo180JsZxBHKHJ-zgoOsiDYH5snvhdSSlhmsmgamQGd9s06m5Z2Fs8W7GBHhEzyNOOQvEuYAA3fsJESVhyOvW1KzqEbxrF5wgqxK3fe2kWfB4Kap7LkblAFkDXzCzZPdbfPDhWsQ2v7Rgb4-R6uijD-pMC7vIx6D3WRKgmJzxx9iSyaiUV6OvSzachqY0Pl2VUqVaSy5pB8PenJDvby_-U4tbtF2347iuRPkXGoFHzJSw5SqeRqNkeddV00mwe2aZ4wiLdOPC-rVCoOycOOXqUjw4NzLx5vRhCXKqpXd-JdV2m1_5k4beIueCD7r3YkeND2B9QLdzqi5JDxMG6a4dSjpmAKWk19k6cK5qXhofpNXMvcKH-9_DCYwxheyZWiupptRVEEnA-4CKhkKkoFySe1RVPvL2osvB3undVe-qC1ezBh_FBQeS2TxYeChgDSB6hdgPzjATrdYny_nBjjTNGuNXrdrm3OCmKsYIIC1N9GxSo_KSM23jLhGIRwFB7rL48QTIbpIk77gxE5K920ujL3In0T6SJAqFChWPluqWa5W6pZRcCZVDv3n21eRe3NSsEEgZ2b3yueckBN2AzTfLIR7F39EtQ7ldzbuUFznsoHbPAo0zeZLhI80OML2pG-gNtTSD7_8Itfe21hwXkZEVY92fi3-2nCcURDMHcdGpZ4rt84ywiSf3p86AiuS1BoJP1w7NHcPvb49yPRprM_Xd6z3bUQ11WQnkFvXMH43gzTkeB1dp1p9u4eaf7dmtYFDmam2HVetXlBu8VOwYO0hW5wZzGPozb0yPPXvEKHqxO-25jBPm-Rbz0s_VETc-66-eS27Ds"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=pVRNj9s2EL37Vwy0PSoESYmSHED_oNtLA_RMW6MVEVpUOfRXf31BUnbsFAk23RMFaua9N8OZ5xEtNDW_VA0HfQwOdm_9C98JKSUsjgL6XlZAx11_dn6gTcBLgGCCRagkLysOxZ_HZbFX0PMAAx70PBRA5h_spYQzmrcp9C3nMBpr-xfsEMcW9LyfnO8PZhgsbqyZEa76Ygi2vJQtj4dqgIJ3X7F_2Y67at_B2Qxh6mUOvzyGqyafP0hImq9W72DblEpCsXizx1WlqFZpa9IqjYL2IWdeYqZSTSm3HIq_j3oOJlx_no7zsBn1gGurODHGmaLNon0AUTNFsD_6E8abMK19g-JVtBwEV_B73XKQShX3mmrU1TiuNdWZdHYzZo1D1Fi3XSkVh-LpGe4KV4SnAhM75QcsXkWVSDN790A-jp1Wux-R04089ieDfc-9AjxxD16fb5XXrCHGGiYoty3Vo1iXLiXl2FXnlm2JMSFYvQYnfiGYyNeKNqSvEPsNxav2XzFAenGCARecB3AznCcdYHe8oic46zmk8SW0Nl64cUTPigRTs5ag-DLhTWoav1FbS58hTAiTeZvQp8_EUqZPi0SwoFssRpoVLErPYGstCcwbQvoM-gaVYGDnzfxGcHAeIbikjRXrAMUiwboz-k9Z1eMYyQ_OkfzgIMmPTZL8H6OU2jiJ6Aex8orn80a6uk4mFUzBoGnq61LlxJO4Z8RTvisz6V0EdLIUrYLiN3UTqv5re-M4iKZ5NIesWCbFWw6yyed7Fct7hmx-TbFMirdRcf1LivfG7y3CATHc29U9RedtTAGcyWR5zbqikyhPolwEcNbGLY07_fyjTlutWEUxWW0O7oT3gVZptxvWEATXf-p4yQE1YW9mdwxrbJqd90Qmhd8F1ryUT5FZnSxPslwkNMmf2uhP2VskQfHXhHE347abGQn23hGV35wACEOwSKADjCZKdNZqT0_O8oe7m2AyFQZfVkCgyYyBwOIYyuRP35AH75YoHEZ39A-4_wI"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>not landed · +30 −25 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVXJjuM2EL37Kwrq3KIQJCVq6UCH3JNcEiBn2ipZwqhFhUW37Xx9wEVe0jPB9IkA-eot3OoF_jit63wFvfTQ45te-ldwI8JqpwMCoXMzEpxHtBjmBz3P03JMWJinBeEN0VFYtRP5RYqcfvFnX7tscF9NeYDGSvOOBDMOLhi4C_fWrMR2FnGGquSXouIgK4L9sXvheyGlhNWQQ9vJAui0787G9rRzeHHgJjcjFJLnBYfsQ74MaPoHOynhjNNxdF3NOQzTPHcv2CAO9S5Yu-rLRNDyXNbcD6oCctZ8we6lHfbFoYHz1LuxkxF-eYSrKo7fKAgur7PeQ1vlSkIWMidfokhmUpFeDqOxHTltXay8-Eqlqly2HLK_T3pxk7v-fzku_W7VbtwOIvtNFBwaBb-WNQepVHYzW6IuhiGZLSPbYhaM4r0XL-sml4pD9rSjN-nE8OQ8iKd7EcWlSurNg_gwNFrtvyVOm7gPHsn-q50InrTDAY3Cn46oORQ8jptmPPWkKZiCXtPYlbkCs3Y8Vr-LW5kf5feXHyZ7mOMbuVE0N7O9qKqICwFXAY3MRa0g-0Ft0dTHi5oK74f7YHWUIWjrH0wcPxVU3spk9amgMYAMAVofoPx8gEH3mN4vJ8Y4U7TrrT5v17ZkFTFWMUERGm6jYk2YlAmbbpnwDEJ4ioANl0cIJuN0labDwYiS1X5a3ZhHkb-LfBUgVKxQrP6w1LLSL7WsIeBMqp3_zzavog1mpWCCwJnup4bnHFATdtNiTi6Bg6vvggankgc7d2jJc_mEjR5l_i7zVUIABnxFO9JX8HsK2S9f_eDPo3awollnhLNeXPrZwzThPKMlMMOAlmWB60fOCoLszxGf-kH45WMbGafjiPb-sae_H4k2nf3p-pHtoYH4noL0Cnrjisb3dlqOBG_G9yUT3D3T_LW1rCscrKHUdd60_YJui51DAGkHw-TPwsyztvTM87s5w4BnL_ywMZN73SLfe1j-tSbm3Q3m5LfsXw"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +8 −8 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lVVLk6M2EL77V3QxuYWoJIEwTIrD3pNckqqcZdMYahnEquXBzq9P6YHH3tnd2jmpSvpeTQv1E_x9XpbpCnruoMMXPXfP4AaExY5HBELnJiRYB7QY9ns9TeN8SliYxhnhBdFROLUj-UOKmv7wd8-dN7hnUx6gkWlekWDC3oUAb8adNQuxnUWcoCr5pag4yIrgcGqf-EFIKWEx5NC2sgA6H9rV2I52Di8O3OgmhELyvOCQvasvAxr_w1ZKWHE8Da7dcw79OE3tE9aI_X4Xol31ZSRoeC733C-qAnLWfMb2qekPxbGGdezc0MoIv9zDVRXX7xBCyuukD9BUuZKQhZpTLlGkMImk5-NgbEtOWxeZF89UqsplwyH7ctazG931x3Scu92i3bA1IvtTFBxqBX-Uew5SqewWtkRd9H0KW0a12cwYzTtvXu7rXCoO2cMXvVknhYfkwTzdi2guVXKv78z7vtbq8D1z2sx94VHsa-8k8OAdGjQI3x2x51DwuG6esevJUzAFnaahLXMFZml5ZL-KG82v8ufpx9Eep_iP3CTqW9hOVFXEhQIXAbXMxV5B9ovaSlPvL2oivjX3LuogQ6GN_2Hi-qFC5Y0mqw8VGguQoYDGF1B-vIBed5j-X06McaZo11m9bte2ZBUxVjFBERpuo2J12JQJm26Z8ApCeImADZdHCCbjdpW2Q2NEyfZ-W92UB5G_inwRIFRkKLZ_d9Sw0h81rCbgTKqdf8-2rKIJYaVggsCZ9rea5xxQE7bjbM4ugUOqn4KGpJKHOG_QkufyARszyvxV5ouEAAz4inakr-C_KWSfvvnAr4N2sKBZJoRVzy697GGbcJrQEpi-R8uyoPUrZwVB9s-AD_MgvPJxjAzjaUD79rCntx-JNp_D-fpe7W6A-JmC9Ax604rBD3acTwQvxs8lE9I9yvy7jawrHK2hNHVetP2Mbis7hwDSDvrR98JMk7b0qPOXWaHH1RvffZjRPX81074xv3yw3pztnfD_"><img src="https://muskec06.github.io/tinyreel/media/edits/market-demand-falls-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +8 −8 |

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
+ # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand shrinks, the line moves left and the price drops.
+ line h2 90,190 260,190 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ line v2 260,190 260,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
+ text p2 82,195 "$4" size=15 weight=700 fill=#ffd166 anchor=end op=0
+ move demand 19.6s..21.1s to=-80,0 ease=inout
+ move dlab 19.6s..21.1s to=-80,0 ease=inout
+ move meet 20.2s..21.1s to=-40,20 ease=inout
+ say +0.3s "Now fewer people want it: demand moves left, and the price drops to four."

GPT-6.2 Sol
- # Supply and demand: the price settles where the falling demand line meets the rising supply line; when demand grows, the line moves right and the price rises.
- reel 640x360 26s bg=#0b1222 poster=23 sub=words
- text title 320,30 "Supply and demand" size=22 weight=700 fill=#e8eef7
- path demand "M130 85 L470 255" stroke=#4ea3ff width=4 fill=none
- line h1 90,170 300,170 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- line v1 300,170 300,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- circle meet 300,170 8 fill=#ffd166 op=0
- text p1 82,175 "$5" size=15 weight=700 fill=#ffd166 anchor=end op=0
- line h2 90,150 340,150 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- line v2 340,150 340,270 stroke=#e8eef7 width=1.5 dash=4,5 op=0
- text p2 82,155 "$6" size=15 weight=700 fill=#ffd166 anchor=end op=0
- draw supply 10s..11.5s
- fade slab 11.2s..11.6s
- fade meet 14.7s..15.1s
- fade h1,v1,p1 15.2s..15.7s
- fade h1,v1,p1 19.4s..19.8s 0.25
- move demand 19.6s..21.1s to=80,0 ease=inout
- move dlab 19.6s..21.1s to=80,0 ease=inout
- move meet 20.2s..21.1s to=40,-20 ease=inout
- fade h2,v2,p2 21.1s..21.6s
- say 0.5s "A price settles where what people want meets what sellers offer."
- say +0.3s "The demand line falls: the higher the price, the less people buy."
- say +0.3s "The supply line rises: a higher price brings more to sell."
- say +0.3s "Where they cross, the market settles, here at five dollars."
- say +0.3s "Now more people want it: demand moves right, and the price rises to six."
+ reel 640x360 auto bg=#0b1222 poster=23 sub=words
+ text title 320,30 "Supply and demand" size=22 weight=700 fill=#e8eef7 anchor=middle
+ part 14.5s curves
+ path demand "M170 105 L470 255" stroke=#4ea3ff width=4 fill=none
+ draw supply 9.9s..11.4s
+ fade slab 11.1s..11.5s
+ say 0.5s "Market prices depend on what buyers want and sellers offer."
+ say 4.7s "The demand line falls: the higher the price, the less people buy."
+ say 9.9s "The supply line rises: a higher price brings more to sell."
+ part 11.5s lower-demand
+ path demand2 "M170 105 L470 255" stroke=#4ea3ff width=4 fill=none
+ text dlab2 478,250 "demand" size=13 fill=#4ea3ff anchor=start
+ path supply2 "M130 255 L470 85" stroke=#ff8a5b width=4 fill=none
+ text slab2 478,90 "supply" size=13 fill=#ff8a5b anchor=start
+ line h1 90,170 300,170 stroke=#e8eef7 width=1.5 dash=4,5
+ line v1 300,170 300,270 stroke=#e8eef7 width=1.5 dash=4,5
+ text p1 82,175 "$5" size=15 weight=700 fill=#ffd166 anchor=end
+ line h2 90,190 260,190 stroke=#e8eef7 width=1.5 dash=4,5
+ line v2 260,190 260,270 stroke=#e8eef7 width=1.5 dash=4,5
+ text p2 82,195 "$4" size=15 weight=700 fill=#ffd166 anchor=end
+ circle meet 300,170 8 fill=#ffd166
+ fade meet 0.2s..0.6s
+ fade h1,v1,p1 0.7s..1.2s
+ fade h1,v1,p1 4.9s..5.3s 0.25
+ move demand2 5.1s..6.6s to=-80,0 ease=inout
+ move dlab2 5.1s..6.6s to=-80,0 ease=inout
+ move meet 5.1s..6.6s to=-40,20 ease=inout
+ fade h2,v2,p2 6.6s..7.1s
+ say 0.2s "Where the lines cross, the price settles at five dollars."
+ say 4.7s "Now demand falls. The line shifts left, and the price drops to four dollars."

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
| <a href="https://muskec06.github.io/tinyreel/playground/#z=jVZbbus2EP3XKgbKZxhiSNGUVEAfRX5S4F6kQFdAS5RFRBF9RTqOu4AuoEvsSgo-7DjJbZEvy8PDM3OGQx3dwO-T9dadFj9pZ9wvoGDWagSvnrQDs0Cv1q1dYDD21QwaxtU-g580KLOCWgY4Kq_Xt_BqrXckrRg_xZhe9Lo7gR1hNrvJw3PkdoedShQ786Id2IMH-3ra6YUWq9YzSIGvlUTg0sF2193glnHOYW-d12vHWnCHbXe06-AKr189eONnDRVHUiGUD_Z41pLyjdYOJTjzp-44h6MOpXQ1Ioxmnrsb3Wg91olJ_4CqQSIFlBLuHzncgoQH_gi3WcE_f_2d6w8rjzzzsk0mG8eBSQl232FheruAOyxQI2kwPkWwFOD8ap_0GV6suvfgrJkBCZc8NqBtMiXfcsaaYjaLBuf1M1SYUPEX8UImejVuEI5m8FMnoVf7brWHZSj2yk_pfKD8XmFoLIdvvOHAmwbeIhVH4C2_joSHtikvORRrmnrMOapU4WIXXeh5NnunU99DD1mD0Eoi5FnG2GohkowXbRbgrSSslSBkQ0LPzima7cDqPqfguXh1YlB-ZwyBoYBvVYXAJJYfGvmTus7bediOAhgPsiQCa-UXtvdm7WcNPYONRNJKYHn1ph23Vd-ksemZj-sMEcr7y1S0n4ctj7JZup5dyDlIRMIE_gc79xkgvs7Oz-wTS4PSiDd2oVU1jol9Yj4DGigf-ONX2CeW9qabkE5bQhn_nm-E_EwwjqMcNuly5OosA8GQsPpKe601KpZgMY1lPqMElF_Tby_dtRyEQMLa_83AfUZ9PQMvRjXo_PJBRynSjSuGVR3TuAraOko3tH0LcthQ7iiVlLvi2b7EwWpiiKEDb7s7tkFSI2jldGcWe_AZx6GhMuKoyEiJ4XZ9RE4MGCYoo02EIrlr8KfAgKCUcSojcIPkjolrZJTYM9JzEvBVqrWitQMsXK9mnYeAVVSEJeEAKWWJY6v6p0TxHlSFTsW4ZcRyYHWK17TOfbEsBIMKnhrDGiR37WcVaXcbgbRK0BrJncBPMvQP4Ekw51S4wqkThDOD8tdruzDegT0u0TZIMqcxmB7JjheMK5oBLSPFbcxb_nFYkkWMap4d2CU6YOR9szrjsye-33v_3mp7-5ws-NpzyZXprsYFX3tnve8Zf1tcYDqXQMLTCbY6UKfDIHCcTD_BqPXgInA_q-WDqMdoy2AczHr0YF90rmNns3GbxdvLZ8FRw3bVyk_6Q2_Ma2iiVv0EOwtmSSQuhFOGWFfgu3w7xCJpWfwL"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-before.jpg" width="200" alt="leaf-third-co2: before"></a><br>[`photosynthesis.reel`](../evals/edit-bases/photosynthesis.reel) | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZZNbus2EMf3OsVAWYYhhhRNSQW8KLJJgfeQAj0BLVEWEUX0E-k47gF6gB6xJyn4YceJ84p0FWX4528-OPTwBn4frbfuOPtRO-N-AQWTVgN49aQdmBk6tWzsDL2xr6bXMCz2GfyoQZkF1NzDQXm9vJkXa70jacX4Mdr0rJftEewAk9mOHp4j2-23KiG25kU7sHsP9vW41TMtFq0nkAJfK4nApYPNdn2DG8Y5h511Xi9r1oLbb9YHu_Su8PrVgzd-0lBxJBVC-WAPp1ySv8HavgRn_tRrzuGgQyjrGhEGM03rG91oPdSJpH9A1SCRAkoJ948cbkHCA3-E25zBP3_9neMPK488c9kqw4ahZ1KC3a2xMJ2dwe1nqJE0GL-iWApwfrFP-iQvFt15cNZMgIRLHgvQNhnJN5yxppjMrMF5_QwVJlX8i3iGiU4NK4SD6f24ltCp3Xqx-7kvdsqP6Xyg_F5hKCyHb7zhwJsG3iwVR-Atv7SEj7Ypzz4Ua5p6yD6qFOFsZ13oaTI7p1PdQw1Zg9BKIuQpjaHVQqQ0XrSZgbeSsFaCkA0JNTu5aDY9q7vsgufg1ZFB-Z0xBIYCvlUVApNYfijkJ3GdtvOwHQUwHtKSCKyVX9jemaWbNHQMVhJJK4Hl1Zt22FRdk9qmYz6uM0Qo789d0V43W25lM687doZzkIiECfwJnfssEF-n8zO9gpVIjfI5vfJZ8D_o1Yk-stSGjXijC62qYUj0kfksaKB84I9foY8s7U33LPWShDL-e7pv8howDIPsV-nq5egsA8GQsPoi91prVCzJohvLfFYJKL-Wvz2fneUgBBLW_qcH7rPq6x54Mahe5582dJQiXbmiX9QhXQZBW0fpirZvRg4ryh2lknJXPNuX2LZNNDF04O36jq2Q1AhaOb02s937rOPQUBl1VGSlxHB3r5QVNNEzQ9pkJUdyx66hIwOGicqyFsld87kwKChlnMooXAWkuFTGanSMdJx0FQlbqpRZRWsHWLhOTTq3DKuoCEvCAVLKEmajuqdEeS-qQl2j3TJiObA62Wta5ypaFowhEZ7KyBokd-11Iml3G4W0StIayZ3Aq0z0D-ApZ86pcIVTRwgnDOWvl6PLeAf2MMcRRtKgHMIAJnn6hiEaBxMtI-I2-i3_2M9pXA1qmhzYOU7jyH0bu8bn-fx-7_37sd_Z5_QcuJz_5OIBsBgXZuy7Z8B74m-zC6RTCCR8HWGjAzodBoHDaLoRBq17F4W7Sc0fknqMTwQwDiY9eLAvOsextfkRYWZvz0-Ug4bNopUf9YfamNdQRK26EbYWzJwgLpiThxhX4J3fMTFIWhb_Ag"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-claude-haiku-5.5.jpg" width="200" alt="Claude Haiku 5.5: after"></a><br>landed · +4 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZZbbuM2FIbftYoD5TEMcUjRlFTAD0VepsAMUqAroCXKIqKIHpGO4y6gC-gSu5KCF9txPFOkT1EOf37nItK_Fq0nkALfKonApYPNdn2HG8Y5h511Xi9r1oLbb9YHu_SuuIPfR-utO85-1M64X0DBpNUAXj1rB2aGTi0bO0Nv7JvpNQyLfQE_alBmATX3cFBeL5fwYq13JK0YP8aYnvWyPYIdYDLb0cNLZLv9ViXE1rxqB3bvwb4dt3qmhddvHrzxk4aKI6kQyi_2cKot7R-s7Utw5k-95hwOOqDXNSIMZprWd7rReqgTSX-HqkEiBZQSHp843IOEL_wJ7nNF__z1d64nrDzxzGWrDBuGnkkJdrfGwnR2BrefoUbSYHyKYinA-cU-65O8WHTnwVkzARIueXwvbZORfMMZa4rJzBqc1y9QYVLFv4hnmOjUsEI4mN6Pawmd2q0Xu5_7Yqf8mOYN5bcKw_vm8JU3HHjTwCVScQTe8veR8NA25TmHYk1TDzlHlSqc7awLPU1m53Sae5ghaxBaSYQ8tTG0WojUxqs2M_BWEtZKELIhYWanFM2mZ3WXU_BcvDoyKL8xhsBQwNeqQmASyw-D_EFdp-08bEcBjIe2JAJr5Se2d2bpJg0dg5VE0kpgefWuHTZV16Rj0zEf1xkilI_nU9HeHrZ8w8y87tgZzkEiEibwJ3Tus0B8ns7P9ApWsiGc_Yxe-Sz4H_TqRB9ZOoaNuNCFVtUwJPrIfBY0UH7hT5-hjyztTfcsnSUJZfz3dN_kLWAYBtmv0tXL1VkGgiFh9bvea61RsSSLaSzzWSWg_Fz_9vzuLAchkLD2PzNwn1Wfz8CLQfU6_7ShoxTpyhX9og7pMgjaOkpXtL0EOawod5RKyl3xYl_jsW1iiKEDb9cPbIWkRtDK6bWZ7d5nHYeGyqijIislhrt7o6ygTbrmonsQN7qRAcOEZFmK5KHBHwqDglLGqYzCFZIHdoWMo-gY6TjpKhK2VKmtitYOsHCdmnQ-L6yiIiwJB0gpS5iN6p4T5VpUhaHGuGXEcmB1ite0ziO0LARDIzzNkDVIHtrbRtLuNgpplaR1mA3edKK_A089c06FK5w6Qni9UP763reMd2APc_QvklxvCG5KspUGR4yuRMuIuI95yz_2c_KqQU2TAztHa43ci4can832eu_jtYd39iV5-3szJ-_cfDEuGOyVp18Tf5tdIJ1KIOHpCBsd0OllEDiMphth0Lp3Ubib1Pyhqafo92AcTHrwYF91rmNr8xeBmb09f28cNGwWrfyoP8zGvIUhatWNsLVg5gRxIZwyxLoC7_xREoukZfEv"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-gpt-6.2-sol.jpg" width="200" alt="GPT-6.2 Sol: after"></a><br>landed · +4 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZZdbuM2EMffdYqB8hiGGFI0JRXwQ5GXLbCLFOgJaImyiCiiV6TjuAfoAXrEnqTghz8S7xbpU5Thn7_54NDDO_h9tN664-xH7Yz7BRRMWg3g1bN2YGbo1LKxM_TGvplew7DYF_CjBmUWUHMPB-X1cjEv1npH0orxY7TpWS_bI9gBJrMdPbxEtttvVUJszat2YPce7Ntxq2daLFpPIAW-VRKBSweb7foON4xzDjvrvF7WrAW336wPduld4fWbB2_8pKHiSCqE8os9nHJJ_gZr-xKc-VOvOYeDDqGsa0QYzDSt73Sj9VAnkv4OVYNECiglPD5xuAcJX_gT3OcM_vnr7xx_WHnimctWGTYMPZMS7G6NhensDG4_Q42kwfgVxVKA84t91id5sejOg7NmAiRc8liAtslIvuGMNcVkZg3O6xeoMKniX8QzTHRqWCEcTO_HtYRO7daL3c99sVN-TOcD5bcKQ2E5fOUNB940cLFUHIG3_NoSPtqmPPtQrGnqIfuoUoSznXWhp8nsnE51DzVkDUIriZCnNIZWC5HSeNVmBt5KwloJQjYk1Ozkotn0rO6yC56DV0cG5TfGEBgK-FpVCExi-aGQP4jrtJ2H7SiA8ZCWRGCt_MT2zizdpKFjsJJIWgksr961w6bqmtQ2HfNxnSFC-Xjuiva22XIrm3ndsTOcg0QkTOBP6Nxngfg8nZ_pFaw4EsZ_Rq98FvwPenWijyy1YSMudKFVNQyJPjKfBQ2UX_jTZ-gjS3vTPUu9JKGM_57um7wFDMMg-1W6ejk6y0AwJKy-yr3WGhVLsujGMp9VAsrP5W_PZ2c5CIGEtf_pgfus-rwHXgyq1_mnDR2lSFeu6Bd1SJdB0NZRuqLtxchhRbmjVFLuihf7Gtu2iSaGDrxdP7AVkhpBK6fXZrZ7n3UcGiqjjoqslBju7o2ygiZ6ZkjrC1OsbpQjA4YJymgTpUgeGvyhMCgoZZzKKFwheWDiWhmL0THScdJVJGypUmJVCAML16lJ545hFRVhSThASlnCbFT3nCjvRVUoa7RbRiwHVid7TetcRMuCMSTCUxVZg-ShvU0k7W6jkFZJWiN5EHiTif4OPOXMORWucOoI4YCh_PV6chnvwB7mOMFImpNDmL8kD98wQ-NcomVE3Ee_5R_7OU2rQU2TAzvHYRy5l6lrfB7P7_c-vp_6nX1Jr4Hr8U-u5v9iXBix714B74m_zS6QTiGQ8HWEjQ7odBgEDqPpRhi07l0U7iY1f0jqKb4QwDiY9ODBvuocx9bmN4SZvT2_UA4aNotWftQfamPeQhG16kbYWjBzgrhgTh5iXIF3fsbEIGlZ_As"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-gemini-3.8-flash.jpg" width="200" alt="Gemini 3.8 Flash: after"></a><br>landed · +4 −1 | <a href="https://muskec06.github.io/tinyreel/playground/#z=lZZdbuM2EMffdYqB8hiGGFI0JRXQQ5GXLbCLFOgJaImyiCiiV6TjpAfoAXrEnqTghx0n3i3SpyjDP3_zwaGHN_D7ZL11r4uftDPuF1AwazWCV4_agVmgV-vWLjAY-2IGDeNqn8BPGpRZQS0DHJXX65t5tdY7klaMn6JNL3rdvYIdYTa7ycNTZLvDTiXEzjxrB_bgwb687vRCi1XrGaTAl0oicOlgu-tucMs457C3zuu1Yy24w7Y72nVwhdcvHrzxs4aKI6kQyi_2eMol-RutHUpw5k_dcQ5HHULpakQYzTx3N7rReqwTSX-HqkEiBZQS7h843IKEL_wBbnMG__z1d44_rDzwzGWbDBvHgUkJdt9hYXq7gDssUCNpMH5FsRTg_Gof9UlerLr34KyZAQmXPBagbTKSbzljTTGbRYPz-gkqTKr4F_EME70aNwhHM_ipk9CrfbfawzIUe-WndD5QfqswFJbDV95w4E0Db5aKI_CWX1rCR9uUZx-KNU09Zh9VinCxiy70PJu906nuoYasQWglEfKUxthqIVIaz9oswFtJWCtByIaEmp1cNNuB1X12wXPw6pVB-Y0xBIYCvlYVApNYfijkD-I6bedhOwpgPKQlEVgrP7G9N2s_a-gZbCSSVgLLqzftuK36JrVNz3xcZ4hQ3p-7or1uttzKZul6doZzkIiECfwJnfssEJ-n8zO9gg1HwvjP6JXPgv9Br070iaU2bMQbXWhVjWOiT8xnQQPlF_7wGfrE0t50z1IvSSjjv6f7Jq8B4zjKYZOuXo7OMhAMCasvcq-1RsWSLLqxzGeVgPJz-dvz2VkOQiBh7X964D6rPu-BF6MadP5pQ0cp0o0rhlUd02UQtHWUbmj7ZuSwodxRKil3xZN9jm3bRBNDB952d2yDpEbQyunOLPbgs45DQ2XUUZGVEsPdvVJW0FCRlDwrOZLNNXNiwDBBGW2iFMld82NhUFDKOJVRuEFyx8SlMhajZ6TnpK9I2FKlxCpaO8DC9WrWuWNYlSIUDpBSljBb1T8myntRFcoa7ZYRy4HVyV7TOhfRsmAMifBURdYguWuvE0m72yikVZLWSO4EXmWivwNPOXNOhSuceoVwwFD-ejm5jHdgj0ucYCTNyTHMX5KHb5ihcS7RMiJuo9_yj8OSptWo5tmBXeIwjty3qWt8Hs_v996_n_q9fUqvgcvxTy7m_2pcGLHvXgHvib8tLpBOIZDw9QpbHdDpMAgcJ9NPMGo9uCjcz2r5kNRDfCGAcTDr0YN91jmOnc1vCLN4e36hHDVsV638pD_UxryEImrVT7CzYJYEccGcPMS4Au_8jIlB0rL4Fw"><img src="https://muskec06.github.io/tinyreel/media/edits/leaf-third-co2-qwen3.8-flash.jpg" width="200" alt="Qwen 3.8 Flash: after"></a><br>landed · +4 −1 |

<details><summary>Lines out and in</summary>

```diff
Claude Haiku 5.5
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 540,200 13 fill=#9fb3c8
+ text c3t 540,204 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 8.9s..10.8s to=-120,-10 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0

GPT-6.2 Sol
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 568,210 13 fill=#9fb3c8
+ text c3t 568,214 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 9s..10.8s to=-160,-4 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0

Gemini 3.8 Flash
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 520,120 13 fill=#9fb3c8
+ text c3t 520,124 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 8.9s..10.7s to=-150,45 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0

Qwen 3.8 Flash
- fade c1,c2,h1 13.2s..13.7s 0
+ circle c3 520,120 13 fill=#9fb3c8
+ text c3t 520,124 "CO2" size=9 weight=700 fill=#0b1222 in=c3
+ move c3 8.4s..10.2s to=-120,50 ease=inout
+ fade c1,c2,c3,h1 13.2s..13.7s 0
```

</details>
