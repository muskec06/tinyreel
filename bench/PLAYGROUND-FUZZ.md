# The playground under bad input

Made by `node tools/playground-fuzz.mjs --write`. Each input is pasted into the editor (or opened as a share link) in Chromium, then Build, Alt+Enter and Share are pressed. *Longest freeze* is how long the page took to answer again after one of those actions. Passing means no uncaught error, no freeze over 2 s and a picture or a message for every input.

| Input | Uncaught | Console errors | Longest freeze | What the page says |
|---|---:|---:|---:|---|
| paste: 1 MB scene | 0 | 0 | 0.45 s | error: this scene is 1024.0 KB; the playground builds scenes up to 256.0 KB (tinyreel buil |
| paste: control characters and NUL | 0 | 0 | 0.04 s | error: line 1: unknown command "" |
| paste: one 20,000-character line | 0 | 0 | 0.06 s | warning: line 2: text "long" runs off the left edge by ~59980 px (text is centred on x: us |
| paste: 5,000 shapes | 0 | 0 | 0.20 s | (picture built) |
| paste: every line an error (400) | 0 | 0 | 0.04 s | error: line 2: unknown command "recct"; did you mean "rect"? fix |
| share link: #z= broken | 0 | 0 | 0.15 s | warning: this share link could not be read (it has characters a share link never has), so  |
| share link: #z= valid base64, not deflate | 0 | 0 | 0.11 s | warning: this share link could not be read (it is cut short or changed), so an example is  |
| share link: #z= empty | 0 | 0 | 0.14 s | warning: this share link could not be read (it is empty), so an example is shown |
| share link: #z= 2 MB | 0 | 0 | 0.28 s | error: this scene is 2048.0 KB; the playground builds scenes up to 256.0 KB (tinyreel buil |

9 inputs, 0 bad.

Before the fixes (phase-97/01): pasting the 1 MB scene and opening the 2 MB link threw "Maximum call stack size exceeded" (the share button spread 1 MB of bytes into one call, the problem list held 1.3 million cover warnings); a link that was valid base64 but not deflate threw an uncaught "Failed to fetch"; broken and empty links opened an example without a word; the 1 MB scene froze the page for 84 s. The compiler's text-cover check compared every text with every shape: the same scene took 102 s with `tinyreel build`, now 2.4 s (a 64 px grid finds candidate pairs; warnings stop at 50). The page now builds scenes up to 256 KB and says so for bigger ones.
