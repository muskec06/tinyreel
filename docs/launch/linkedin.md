# LinkedIn

I have been working on one question: what is the cheapest way for an AI model to make a short narrated video that a person can still edit?

Six scenes to watch first, each one `.reel` file: why summer is warm https://muskec06.github.io/tinyreel/media/seasons.mp4 · a neural network's forward pass https://muskec06.github.io/tinyreel/media/neural-net.mp4 · how a name finds its address (DNS) https://muskec06.github.io/tinyreel/media/dns.mp4 · supply and demand https://muskec06.github.io/tinyreel/media/supply-demand.mp4 · the Doppler effect, its siren written as notes https://muskec06.github.io/tinyreel/media/doppler.mp4 · an agent's two-line edit https://muskec06.github.io/tinyreel/media/agent-edit.mp4

My answer is tinyreel, an open-source scene language. A model writes about 600 tokens; the compiler produces a single SVG that holds the picture, the motion, the subtitles and the voice. The sound is stored as text, so changing one sentence is a one-line diff, and every other voice line is reused byte for byte.

Measured with `npm run bench`: 37 scenes need 6.9× fewer tokens than writing the same animation as SVG and CSS, and the full language guide is about 1,300 tokens. Given only that guide, eight models wrote 20 scenes each; 155 of 160 answers compile.

The sound is kept close to its source rather than small: voices at 22,050 Hz, attacks without pre-echo, one level for every voice.

What I like most is that the explainer videos in the README are made with tinyreel itself, from the real codec data of their own voice track.

It is Apache-2.0, runs offline, and anything you make with it is yours.

https://github.com/muskec06/tinyreel
