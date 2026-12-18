# Damaged files

Made by `node tools/damage-fuzz.mjs --write`. Built SVGs (hello: voice, jingle: music, quiet: no sound) are damaged on purpose and each copy is checked five ways: `tinyreel stats`, `wav` and `vtt` (an error with a message, or a valid result; never a stack trace, a hang over 5 s, or exit 0 with NaN or empty output), `decodeModel` in Node (a clear error or finite samples) and the page in Chromium, clicked to play (the picture is drawn, no uncaught error, it answers within 2 s). A file cut at 10 % may show no picture: the cut falls inside the shapes.

| File | Damage | Result | Messages (✗ = failed) |
|---|---|---|---|
| hello | cut at 10 % | pass | wav: error: no <audio-code> in this file |
| hello | cut at 50 % | pass | wav: error: no <audio-code> in this file |
| hello | cut at 90 % | pass | wav: error: no <audio-code> in this file |
| hello | flipped bytes in the sound data | pass | — |
| hello | a track deleted | pass | — |
| hello | a track doubled | pass | — |
| hello | negative sample rate | pass | wav: error: damaged sound data: sr=-16000 hop=512 samples=180810; decode: damaged sound data: sr=-16000 hop=512 samples=180810; page: plays silent, "sound damaged" |
| hello | hop 0 | pass | wav: error: damaged sound data: sr=22050 hop=0 samples=180810; decode: damaged sound data: sr=22050 hop=0 samples=180810; page: plays silent, "sound damaged" |
| hello | samples huge | pass | wav: error: damaged sound data: sr=22050 hop=512 samples=999999999999; decode: damaged sound data: sr=22050 hop=512 samples=999999999999; page: plays silent, "sound damaged" |
| hello | frames NaN | pass | — |
| hello | gain huge | pass | — |
| hello | no player script | pass | — |
| jingle | cut at 10 % | pass | wav: error: no <audio-code> in this file |
| jingle | cut at 50 % | pass | wav: error: no <audio-code> in this file |
| jingle | cut at 90 % | pass | wav: error: no <audio-code> in this file |
| jingle | flipped bytes in the sound data | pass | — |
| jingle | a track deleted | pass | — |
| jingle | a track doubled | pass | — |
| jingle | negative sample rate | pass | wav: error: damaged sound data: sr=-16000 hop=512 samples=110250; decode: damaged sound data: sr=-16000 hop=512 samples=110250; page: plays silent, "sound damaged" |
| jingle | hop 0 | pass | wav: error: damaged sound data: sr=22050 hop=0 samples=110250; decode: damaged sound data: sr=22050 hop=0 samples=110250; page: plays silent, "sound damaged" |
| jingle | samples huge | pass | wav: error: damaged sound data: sr=22050 hop=512 samples=999999999999; decode: damaged sound data: sr=22050 hop=512 samples=999999999999; page: plays silent, "sound damaged" |
| jingle | frames NaN | pass | — |
| jingle | gain huge | pass | — |
| jingle | no player script | pass | — |
| quiet | cut at 10 % | pass | wav: error: no <audio-code> in this file |
| quiet | cut at 50 % | pass | wav: error: no <audio-code> in this file |
| quiet | cut at 90 % | pass | wav: error: no <audio-code> in this file |
| quiet | no player script | pass | wav: error: no <audio-code> in this file |

28 damaged files, 0 fail.

Before the fixes (phase-98/01): 6 of 28 copies failed, all in the page: changed bins threw "Cannot read properties of undefined (reading 'split')", a negative sample rate threw from `createBuffer`, a huge `samples` threw "Invalid typed array length"; each stopped the player. In Node the same bins gave `tinyreel wav` the message "Cannot read properties of undefined", which says nothing about the file.
