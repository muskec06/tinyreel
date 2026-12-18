# phase-104/01 — Putting a video in a page

People ask "how do I put this in my blog / README / docs?" The answer depends on the place: inline SVG keeps everything, `<img>` keeps only the picture and CSS motion, GitHub Markdown serves SVG as an image (no script, no sound). Phase 103 made inline videos independent; nothing tells people which way to choose.

## Do
- docs/EMBED.md (English, short): one snippet per way: inline `<svg>` pasted into HTML; `<object data>`; `<iframe src>`; `<img src>`; Markdown `![](x.svg)` on GitHub; a poster image linking to the MP4 (tools/render.mjs). A table: picture, motion, player (click/keys), sound, subtitles, screen-reader name: yes/no for each way, with the reason in a word.
- tools/embed-check.mjs: build each HTML snippet into a page (served locally), open in Chromium and check every yes/no of the table (motion: two stills differ after a click or over time; player: the bar is drawn; sound: AudioBufferSourceNode.start after a click; name: the accessible name). The Markdown/GitHub row is not fetched: state GitHub's rule (SVG in Markdown is shown through an image proxy, scripts do not run) with a link to GitHub's documentation, marked "not tested here".
- bench/EMBED.md (`--write`) or the table itself generated into docs/EMBED.md between markers, so the page cannot drift from the check. README: one line linking docs/EMBED.md near the gallery.

## Out of scope
Plugins for specific blog engines; hosting.
