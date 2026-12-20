# r/webdev

**Title:** I store video (with voice) as a single SVG: CSS keyframes for motion, the audio as readable text

tinyreel compiles a short scene file into one self-contained SVG:
- every shape is a named `<g>`, every motion a CSS `@keyframes` on one absolute timeline;
- the animations stay paused and are seeked from the audio clock, so picture and sound never drift;
- the sound is an `<audio-code>` element: one `<cosine>` line per 23 ms frame (MDCT, quantised to −9…9), decoded by a 106-line function embedded in the file (an inverse MDCT through an FFT; attacks get eight short windows);
- a 14 KB player handles click-to-play and seeking; the same seek path renders frame-exact MP4s with headless Chrome + ffmpeg.

Six scenes to watch first, each one `.reel` file: why summer is warm https://muskec06.github.io/tinyreel/media/seasons.mp4 · a neural network's forward pass https://muskec06.github.io/tinyreel/media/neural-net.mp4 · how a name finds its address (DNS) https://muskec06.github.io/tinyreel/media/dns.mp4 · supply and demand https://muskec06.github.io/tinyreel/media/supply-demand.mp4 · the Doppler effect, its siren written as notes https://muskec06.github.io/tinyreel/media/doppler.mp4 · an agent's two-line edit https://muskec06.github.io/tinyreel/media/agent-edit.mp4

The result opens in any browser, diffs cleanly in git and needs no build step to view. Files are 80–180 KB for 5–12 s scenes, most of it sound, which is kept close to the source rather than small (you can A/B every effect in the browser: https://muskec06.github.io/tinyreel/playground/listen.html). There is a live playground that recompiles as you type.

It was designed for LLMs (a scene costs ~600 tokens), but it is also just a fun way to put a narrated demo in a repo.

https://github.com/muskec06/tinyreel
