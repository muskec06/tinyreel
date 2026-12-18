# Many videos on one page

Made by `node tools/many-check.mjs --write` in Chromium: one HTML page with hello, countdown, passwords pasted inline, then hello as `<img>`, countdown as `<object>` and passwords as `<iframe>`. Inline SVGs share the page's CSS and ids, so a name one file defines can drive another.

| Check | Result | Detail |
|---|---|---|
| only a video with a long sound starts work before it is touched | pass | 1 workers after load, 1 long sound(s) |
| no keyframe name defined by two videos | pass | each video has its own |
| no referenced id (clip, mask, title) defined twice | pass | 8 plain shape ids repeat across videos (not referenced) |
| each video is named by its own title | pass | "tinyreel", "Release goes live in", "How passwords are stored" |
| each video keeps its own animation duration | pass | 8.2 s → 8.2 s, 6 s → 6 s, 36 s → 36 s |
| a click plays that video alone | pass | playing: v0 no, v1 yes, v2 no; the others did not move |
| sound comes from the clicked video | pass | 1 sound start(s) from v1 |
| Space pauses the clicked video | pass | paused |
| each inline video has its own handle (svg.tinyreel) | pass | window.tinyreel is the last one set up |
| <object> plays on click | pass | its own player |
| <iframe> plays on click | pass | its own player |
| <img> shows the picture (no script: no player, no sound) | pass | drawn; motion follows the file's CSS alone |
| no uncaught error | pass |  |

13 checks, 0 fail.

History. Before phase 103 every file used the same names: the three inline videos shared 21 keyframe names (`k0`, `k1`, … and `u0`, …), so the last file's motion drove shapes in the others; the last `.a{animation-duration:36s}` rule set every video's clock to 36 s; and all three titles had the id `tinyreel.title`, so two videos were announced with the first one's name. Since D-093 the compiler prefixes those names with a hash of the video (`r` + 5 characters), and the `.a`/`.w` rules are scoped to the root's id. Shape ids nothing refers to are left as written (they repeat across videos but drive nothing).
