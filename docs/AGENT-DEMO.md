# An agent makes a video, then changes it

<!-- written by: node tools/mcp-demo.mjs --from evals/demo/cache.json --write docs/AGENT-DEMO.md -->

A recorded run, not picked from several: anthropic/claude-haiku-5.5 drives the tinyreel MCP server (`bin/tinyreel-mcp.js`) through OpenRouter tool calling, temperature 0, on 2026-12-18. It gets one request, and when it is done, a change in the same conversation. Every tool call is below; a whole scene is shown as its line count with a link that opens it in the playground.

1. **Make:** Make a 6-second narrated video that explains what a CPU cache is. Use the tinyreel tools; name it "cache". Fix any warnings.
2. **Change:** Now make the title orange and end with a short line on screen that says "Thanks for watching".

| turn | step | tool | arguments | reply (first line) |
| ---: | --- | --- | --- | --- |
| 1 | make | `tinyreel_guide` | – | (the language guide) |
| 2 | make | `tinyreel_build` | name: "cache"; reel: 19 lines ([open](https://muskec06.github.io/tinyreel/playground/#z=jZNBj9sgEIXv-RWj5IoQYGM7B1St9ppKq0qrngkex2hxsIA02f76yuBtlWpb5WiYee-b5yEgOmhqdqsaBk2E40ntGPJWNDD7mDCoCvSlt17FGdGMm4S3BMkmh1AJRpoatt9HncBG0PD88gpGmxG_bCHan6hEB1e0pzGpljHQZzP6oCbb9w43g-5xVWKRUkZl3AQ0Ccx8gZoRXjHgFbvtGQTFBQzWObXjvTjWGmIK_g3Vrh5MNbRwtX0alSh0Zr4cgDNJeCdh-_zy-gEj_g1TjBd0EFI-5j3I474Wf3kvEoccTXFfvh_1D3qCun1w8q7bC93cuwc9HUBW6-Tfnr4-4OzsGcFx4ItxK8v4rfw84WotF1B1paxe2z7FqqDXcVQ1aQrfoGMq4YhawjZO2jnQ5z5frKxc3gOu05ewi0x0_lrmzDJHe8oiy_H_RQpc2TwzX0j-WyToiThOnABGRd7ELkJM-nTCoBgVpT6zk2LNI6V82Vdjg3EIvU-_82vvgXNvvs_auWvyPz7OZKRUUBlhCH5SjDBIXnWSMEAdUdmzv6RN1O_AaBVh-_TniS0vLgdIMhpMOPnwDmfUAdKIMAdvMEYf6PYX)) | wrote tinyreel-out/cache.svg |
| 3 | make | `tinyreel_build` | name: "cache"; edits: `"reel 640x360 6s bg=#0e1726 poster=3 audio=speech"` → `"reel 640x360 6s bg=#0e1726 poster=3 audio=speech title=\"What is a CPU cache?\""` | applied 1 edit |
| 3 | make | `tinyreel_still` | name: "cache"; t: 3 | frame at 3 s of tinyreel-out/cache.svg (saved as tinyreel-out/cache.3s.png) |
| 4 | make | `answer` |  | The video is built as `cache.svg`, a 6-second narrated animation about CPU caches. The build warning about the |
| 5 | change | `tinyreel_build` | name: "cache"; edits: `"text title 320,64 \"What is a CPU cache?\" size=28 weight=700 anchor=middle"` → `"text title 320,64 \"What is a CPU cache?\" size=28 weight=700 anchor=middle fill=#f5b942"`, `"fade fastL,slowL 1s..1.5s"` → `"fade fastL,slowL 1s..1.5s\ntext thanks 320,290 \"Thanks for watching\" size=20 weight=600 anchor=middle fill=#f5b942\nfade thanks 4.5s..5s"` | applied 2 edits |
| 5 | change | `tinyreel_still` | name: "cache"; t: 5.5 | frame at 5.5 s of tinyreel-out/cache.svg (saved as tinyreel-out/cache.5.5s.png) |
| 6 | change | `answer` |  | The title is now orange, and "Thanks for watching" fades in around 4.5 s and stays on screen to the end. The r |

| | turns | output tokens | cost |
| --- | ---: | ---: | ---: |
| make | 4 | 2,676 | $0.0031 |
| change | 2 | 858 | $0.0020 |

The scene before the change: [open in the playground](https://muskec06.github.io/tinyreel/playground/#z=jZNBj9sgEIXv-RUj54oQYGM7B1St9ppKq0qrngkex2hxsIA02f76ypBtlWpb5WiYee-b5yEgOmgbdq1bBm2Ew1FtGfJOtLD4mDCoGvR5sF7FBdFMkGxyqKrvk05gI2h4fnkFo82EX6pNwmsqFVALRtoGPi-EaH-iEj1c0B6npDrGQJ_M5IOa7TA43Ix6wJsSi5QyKuMmoElgljM0jPCaAa_ZdccgKC5gtM6pLR_EodEQU_BvqLbNaOqxg4sd0qREoTPLeQ-cScJ7CdXzy-sHjPg3TDFe0UFI-Zj3KA-7RvzlvUrsczTFff1-1D_oGZruwcn7fid0e-8e9LwHWd8m__b09QFnZ08IjgNfjTtZxu_k5wnXt3IBdV_Kmlvbp1g1DDpOqiFt4Rt1TCUc0Uio4qydA30a8sWNlct7wNv0JewiE52_lDmzzMEes8h6_H-RAlc2zyxnkv8WCXomjhMngFGRN7GPEJM-HjEoRkWpz-ykWPNIKV_31dhgHMLg0-_8unvg3Jvvs3bumv2PjzMZKRVURhiDnxUjDJJXvSQMUEdU9uTPaRP1OzBaR6ie_jyx9cXlAElGgxlnH97hhDpAmhCW4A3G6AOtfgE) (19 lines). After: [open in the playground](https://muskec06.github.io/tinyreel/playground/#z=jVNLj9sgEL7nV4ycK0KAje0c0Gq111RaVV31TDC20WJjAWmy_fWVwWnVKl3lyDDzPebhtbZQV-Ra1gTqAKdB7ImmDathcSFqL0qQ5844ERat1QjRRKtF8X2UEUwACS-vb6CkGvVTsYv6GnMGlIyguoL7iRDMTy1YCxdthjGKhhCQsxqdF5PpOquhN9aKfc9Ph4rtetnpDZYEjAnmYee1iqCWM1QE0ZIALcn1QMALyrZi2rFTJSFE79612Fe9KvsGLqaLo2BZqlrOR6CEI9pyKF5e327K2H-VbcSrD2CcP8adffzDvUIcU58y-_p-lN_LCarmQedte2Cy_pvdy-kIvNycf33-8gCzNbMGS4GuxA3P9ht-v8Plls6gbHNatZXdlVVCJ8MoKlRnfb0MMTeHVRyKMElrQc5d-ti0Uv7Z0iSYYN0l-0wwJzMkkDX8OUgWlzdPLWeUpoW8nJClyDIgmKVNbAOEKIdBe0HwtqlJO8rUNGBM133NpzHK-T1kWwcCxbf87p2Hi4xqNPNwmwO5zaF-5DYyToV5wCuZMl5ZDZ2Lv4fV3ClL_8lIkji5H7fYisMwD9B7NwmCCEQnWo4IaBm0MLM7x12QH0BwGaB4_nPc662naaHUB5j05PwHzFp6iKOGxTulQ3AeF78A).
The change went out as `edits` ({old, new} pairs) in one build call, not as the whole scene again.

Run it yourself: `NODE_USE_ENV_PROXY=1 node tools/mcp-demo.mjs out anthropic/claude-haiku-5.5 "<brief>" --edit "<change>" --save evals/demo/run.json`, then `--from evals/demo/run.json --write docs/AGENT-DEMO.md`.
