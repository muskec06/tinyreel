# Putting a video in a page

A tinyreel video is one SVG file: picture, motion, subtitles, sound and its player. How much of that a reader gets depends on how the page includes the file. Pick the first way your page allows.

## What each way keeps

Checked in Chromium by `node tools/embed-check.mjs` on [countdown](gallery/countdown.svg) (the table below is that tool's output; `--write` refreshes it, and `bash scripts/check.sh` fails if it is out of date).

<!-- embed-check: start -->
| Way | Picture | Motion | Player (click, keys) | Sound | Subtitles | Screen-reader name |
|---|---|---|---|---|---|---|
| inline `<svg>` in HTML | yes | on click | yes | yes | yes | its title |
| `<object data="x.svg">` | yes | on click | yes | yes | yes | inside the frame |
| `<iframe src="x.svg">` | yes | on click | yes | yes | yes | inside the frame |
| `<img src="x.svg">` | yes | still | no | no | no | the alt text |
| `<img src="x.preview.svg">` | yes | loops | no | no | no | the alt text |
<!-- embed-check: end -->

*Motion* "on click" means the player starts it; "loops" means the file's CSS runs it with no script; "still" means one frame: the player build shows its poster frame. Subtitles in an image are drawn if the frame has one, but they are part of a picture, not text.

## The snippets

**Inline, in an HTML page you control** (everything works; several videos on one page play on their own):

```html
<div style="max-width:640px"><!-- paste the whole contents of scene.svg here --></div>
```

Make it fit the column with `svg { width: 100%; height: auto }`.

**`<object>` or `<iframe>`**, when the page takes HTML but you would rather link the file than paste it (everything works; the video is its own document, so a screen reader enters it as a frame):

```html
<object data="scene.svg" type="image/svg+xml" width="640" height="360"></object>
<iframe src="scene.svg" width="640" height="360" style="border:0" title="What the video shows"></iframe>
```

**`<img>`**, when only images are allowed. Browsers run no script in an image, so there is no player and no sound. Use the preview build, which loops its motion:

```bash
node bin/tinyreel.js build scene.reel --preview -o scene.preview.svg
```

```html
<img src="scene.preview.svg" width="640" alt="What the video shows">
```

The player build (`scene.svg`) also works in `<img>` but shows only its poster frame.

**Markdown on GitHub** (README, issues): `![What the video shows](scene.preview.svg)` is shown as an image, so the same as `<img>`: GitHub serves repository images through its image proxy and does not run their scripts (see GitHub's documentation on [images in Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#images)). Not tested here. For sound, link an MP4 next to it:

```bash
node tools/render.mjs scene.svg -o scene.mp4
```

```markdown
[![What the video shows](scene.preview.svg)](scene.mp4)
```

## On a slow connection

The compiler writes the title, the style and the shapes first, then the player, then the sound data with its tracks in start order, and a sound that repeats (a drum bar, a jingle) once. At 1.6 Mbit/s with 150 ms latency the poster frame shows within 0.3 s for gallery files (under 30 KB in) and 0.7 s for a 10-minute scene. A click plays as soon as the tracks for the next second are in: about 0.7 s for a gallery file and 1.3 s for a 10-minute scene, which then plays on while the rest loads; a 10-minute scene whose music repeats is 0.33 MB (a drum line is written in parts of a few bars, and equal parts once), one whose sound does not repeat 8.9 MB ([bench/SLOW.md](../bench/SLOW.md), `node tools/slow-check.mjs`).

## Serving

A tinyreel file is a static file: serve it as `image/svg+xml` with compression on (gzip or brotli; the digits shrink about 4×) and a cache header. To see what a host sends: `curl -sI -H 'Accept-Encoding: gzip' https://…/x.svg` and look for `content-type: image/svg+xml` and `content-encoding: gzip`. On 2026-12-18 both GitHub Pages and raw.githubusercontent.com sent this project's gallery SVGs that way (`max-age=600` and `300`); for other hosts, check yours. Compressed, a browser still hands the player the tracks as they arrive: at 1.6 Mbit/s a 10-minute scene with no repeated sound (8.9 MB, 2.6 MB on the wire) plays after 1.1 s (1.5 s inline) and is all in after 14 s ([bench/SLOW-GZIP.md](../bench/SLOW-GZIP.md)).

## Why inline needed work

Pasted inline, every SVG shares the page's CSS and ids. Since 0.104 each file prefixes the names it defines (keyframes, the ids its clips and title use, its timing rules) with a hash of the video, so two videos on one page no longer drive each other ([bench/MANY.md](../bench/MANY.md)).
