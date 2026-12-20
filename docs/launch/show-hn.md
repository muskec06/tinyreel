# Show HN

**Title:** Show HN: tinyreel – narrated videos as one SVG file, written by an LLM in ~600 tokens

**First comment:**

I wanted AI-made explainer videos that live in git like code: one file, readable diffs, no MP3 + SRT + frames.

Six scenes to watch first, each one `.reel` file: why summer is warm https://muskec06.github.io/tinyreel/media/seasons.mp4 · a neural network's forward pass https://muskec06.github.io/tinyreel/media/neural-net.mp4 · how a name finds its address (DNS) https://muskec06.github.io/tinyreel/media/dns.mp4 · supply and demand https://muskec06.github.io/tinyreel/media/supply-demand.mp4 · the Doppler effect, its siren written as notes https://muskec06.github.io/tinyreel/media/doppler.mp4 · an agent's two-line edit https://muskec06.github.io/tinyreel/media/agent-edit.mp4

tinyreel is a small scene language. A model writes lines like `move board 0s..0.9s from=0,70` and `say 0.4s "Hello."`; the compiler emits one SVG with CSS keyframes on a single timeline, subtitles timed to the real voice, and the sound itself as text: `<cosine>` lines of MDCT coefficients quantised to digits −9…9. A 14 KB player inside the file plays it in any browser, and a renderer makes frame-exact MP4s.

Numbers (from `npm run bench`, o200k_base): 37 hand-written scenes take 32,209 tokens of .reel versus 222,498 tokens of the equivalent SVG + CSS for picture and motion alone, 6.9× fewer. The language guide is about 1,300 tokens.

Models: eight models each wrote 20 scenes from one-line briefs, given only that guide; 155 of 160 answers compile. The four I rerun on every prompt change give 73 of 80 answers with no warning at all. Sent back once with the compiler's messages, 11 of 11 failed or warned answers then compile and 9 have no warning; so write, check, fix once gives 78 of 80 clean answers. Agents edit a scene like code: in 146 of 160 requested changes the edit landed, with a median diff of 3 lines out and 3 in. A counter or a countdown is one line: `count n 0.4s..3.4s 3..1 pop`.

The subtitles also leave as a `.vtt` beside every MP4, and screen readers get the scene's title and voice script.

Sound: voices stay at 22,050 Hz, with a band error of 2.54 dB against their Piper original; clicks and drum hits get eight short windows so they do not smear into the silence before them; every effect can be heard against its source in the browser: https://muskec06.github.io/tinyreel/playground/listen.html

Limits: sound costs about 18 KB per second as text, so it is not a compression format; 22 kHz at most; flat shapes.

The codec idea comes from the Qwen-SVG report, which published no code; this is an independent Apache-2.0 implementation. Files you make are yours under any terms.

Repo and playground: https://github.com/muskec06/tinyreel
