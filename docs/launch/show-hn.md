# Show HN

**Title:** Show HN: tinyreel – narrated videos as one SVG file, written by an LLM in ~600 tokens

**First comment:**

I wanted AI-made explainer videos that live in git like code: one file, readable diffs, no MP3 + SRT + frames.

tinyreel is a small scene language. A model writes lines like `move board 0s..0.9s from=0,70` and `say 0.4s "Hello."`; the compiler emits one SVG with CSS keyframes on a single timeline, subtitles timed to the real voice, and the sound itself as text: `<cosine>` lines of MDCT coefficients quantised to digits −9…9. A 7 KB player inside the file plays it in any browser, and a renderer makes frame-exact MP4s.

Numbers (from `npm run bench`, o200k_base): eight hand-written scenes take 5,138 tokens of .reel versus 18,299 tokens of the equivalent SVG + CSS for picture and motion alone, 3.6× fewer. The language guide is about 1,300 tokens.

Limits: sound costs about 6 KB per second as text, so it is not a compression format; 16 kHz only; flat shapes.

The codec idea comes from the Qwen-SVG report, which published no code; this is an independent Apache-2.0 implementation. Files you make are yours under any terms.

Repo and playground: https://github.com/muskec06/tinyreel
