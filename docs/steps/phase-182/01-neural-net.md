# phase-182/01 — Neural network

The readers are people who build with AI; a forward pass in under 30 s is a natural showcase.

## Do
- examples/neural-net.reel (about 25 s, 640x360): input layer (3 nodes with small labels), hidden layer (4), output layer (2: cat, dog); every connection a line; a forward pass lights the input nodes, the lines draw or brighten layer by layer, hidden nodes light with different strengths (`fade` to levels), the winning output glows; voice explains inputs, weights, sum and pick; soft sounds per layer.
- Usual gallery routine: est.mjs check, Piper build, look at stills, `npm run build`, stills-check --update, bench, README gallery cell and bench row, launch counts.

## Out of scope
Training, backpropagation, language changes.
