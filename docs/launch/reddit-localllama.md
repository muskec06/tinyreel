# r/LocalLLaMA

**Title:** A video format small models can write: narrated scenes in ~600 tokens, sound included, as one SVG

I built tinyreel, a tiny language for short narrated videos aimed at LLM output. A scene is 20–40 lines; the compiler turns it into one SVG with animation, subtitles and the voice embedded as text.

Six scenes to watch first, each one `.reel` file: why summer is warm https://muskec06.github.io/tinyreel/media/seasons.mp4 · a neural network's forward pass https://muskec06.github.io/tinyreel/media/neural-net.mp4 · how a name finds its address (DNS) https://muskec06.github.io/tinyreel/media/dns.mp4 · supply and demand https://muskec06.github.io/tinyreel/media/supply-demand.mp4 · the Doppler effect, its siren written as notes https://muskec06.github.io/tinyreel/media/doppler.mp4 · an agent's two-line edit https://muskec06.github.io/tinyreel/media/agent-edit.mp4

Why it may interest this sub:
- Token budget: 37 hand-written scenes are 32,209 tokens of .reel vs 222,498 for the same picture and motion in SVG + CSS (6.9×, o200k_base, `npm run bench`). The whole system prompt is ~1,300 tokens, so it fits small context windows.
- Fully local: voices come from Piper (offline neural TTS) or espeak-ng; no cloud service anywhere in the pipeline.
- Errors come back as `file:line: message`, plus timing hints like "voice starts at 3.40s while line 29 speaks until 3.94s", which agents can fix without looking at pixels.

Eval: eight models wrote 20 scenes each from one-line briefs, given only the system prompt: 155 of 160 answers compile. Four of them (Claude Haiku 5.5, GPT-6.2 Sol, Gemini 3.8 Flash, Qwen 3.8 Flash) rerun on each prompt change: 73 of 80 answers with no warning, Qwen 18 of 20. Every answer is in the repo as a still you can open (docs/MODELS.md). Happy to hear which local models you would want in it.

https://github.com/muskec06/tinyreel (Apache-2.0)
