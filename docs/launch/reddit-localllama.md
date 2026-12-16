# r/LocalLLaMA

**Title:** A video format small models can write: narrated scenes in ~600 tokens, sound included, as one SVG

I built tinyreel, a tiny language for short narrated videos aimed at LLM output. A scene is 20–40 lines; the compiler turns it into one SVG with animation, subtitles and the voice embedded as text.

Why it may interest this sub:
- Token budget: eight hand-written scenes are 5,138 tokens of .reel vs 18,299 for the same picture and motion in SVG + CSS (3.6×, o200k_base, `npm run bench`). The whole system prompt is ~1,300 tokens, so it fits small context windows.
- Fully local: voices come from Piper (offline neural TTS) or espeak-ng; no cloud service anywhere in the pipeline.
- Errors come back as `file:line: message`, plus timing hints like "voice starts at 3.40s while line 29 speaks until 3.94s", which agents can fix without looking at pixels.

I have not run a multi-model eval yet; that is the next phase (which models write valid scenes, at what token cost). Happy to hear which local models you would want in it.

https://github.com/muskec06/tinyreel (Apache-2.0)
