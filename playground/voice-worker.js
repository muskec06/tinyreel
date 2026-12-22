// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// "Natural voice": the gallery's own Piper voice (en_US-ljspeech-medium, public-domain recordings) in the browser, so
// an edited line has the same speaker as the rest. Text -> phonemes (misaki-js, British) -> sound (onnxruntime-web).
// No espeak-ng, so no GPL code (D-146). The model is kept in the browser's cache after the first download.
//   in: { id, load: true } | { id, text, rate, sr }     out: { id, done | pcm | error } and { got, total } while loading
import { resample, tidyVoice } from '../src/synth.js';

const VENDOR = new URL('./vendor/', import.meta.url).href;
const MODEL = 'https://huggingface.co/rhasspy/piper-voices/resolve/97f2183611472245675bc257b5849a85ad0e853e/en/en_US/ljspeech/medium/en_US-ljspeech-medium.onnx';
const SIZE = 63531379, RATE = 22050; // the model's bytes and its sample rate

/** The model from the cache, else downloaded with progress and kept; a store that fails (private window, full disk) only means a new download next time. */
async function modelBytes() {
  const store = await caches.open('tinyreel-voice').catch(() => null), hit = await store?.match(MODEL).catch(() => null);
  if (hit) { const b = await hit.arrayBuffer(); if (b.byteLength === SIZE) return new Uint8Array(b); }
  const r = await fetch(MODEL);
  if (!r.ok) throw new Error(`the voice model answered ${r.status}`);
  const out = new Uint8Array(SIZE), from = r.body.getReader();
  let got = 0, told = 0;
  for (;;) {
    const { done, value } = await from.read();
    if (done) break;
    if (got + value.length > SIZE) throw new Error('the voice model is not the expected file');
    out.set(value, got); got += value.length;
    if (got - told > 1e6) { told = got; postMessage({ got, total: SIZE }); }
  }
  if (got !== SIZE) throw new Error('the download of the voice model was cut short');
  await store?.put(MODEL, new Response(out.slice().buffer)).catch(() => {});
  return out;
}

let ready = null;
const load = () => (ready ??= (async () => {
  const json = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${u.split('/').pop()} answered ${r.status}`); return r.json(); };
  // the small parts first: a missing one is found before the long download
  const [ort, { fromUrl }, config] = await Promise.all([import(`${VENDOR}ort/ort.wasm.min.mjs`), import(`${VENDOR}misaki/src/index.js`), json(`${MODEL}.json`)]);
  const phonemes = await fromUrl(`${VENDOR}misaki/data/`)('gb');
  ort.env.wasm.numThreads = 1; // more need headers GitHub Pages does not send
  ort.env.wasm.wasmPaths = `${VENDOR}ort/`;
  const session = await ort.InferenceSession.create(await modelBytes(), { executionProviders: ['wasm'] });
  return { ort, phonemes, session, config };
})().catch((e) => { ready = null; throw e; }));

// misaki writes one letter for a diphthong and a few sounds of its own; the voice knows the IPA letters
const IPA = { A: 'eɪ', I: 'aɪ', O: 'əʊ', Q: 'əʊ', W: 'aʊ', Y: 'ɔɪ', 'ᵊ': 'ə', 'ʤ': 'dʒ', 'ʧ': 'tʃ', 'ᵻ': 'ɪ', T: 't', '“': '"', '”': '"', '—': ',', '…': '.' };
const sentences = (t) => (Intl.Segmenter ? [...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(t)].map((s) => s.segment) : [t]).map((s) => s.trim()).filter(Boolean);

/** One line as Piper speaks it: sentence by sentence, each brought to full level, joined without a gap. */
async function speak({ text, rate, sr }) {
  const { ort, phonemes, session, config } = await load(), map = config.phoneme_id_map, inf = config.inference, parts = [];
  for (const s of sentences(text)) {
    const letters = [...phonemes(s)].flatMap((c) => [...(IPA[c] ?? c)]).filter((c) => map[c]);
    if (!letters.length) continue;
    // start, then every letter, each followed by the pad, then end
    const ids = [...map['^'], ...map._, ...letters.flatMap((c) => [...map[c], ...map._]), ...map.$];
    const out = await session.run({
      input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]),
      input_lengths: new ort.Tensor('int64', BigInt64Array.of(BigInt(ids.length)), [1]),
      scales: new ort.Tensor('float32', Float32Array.of(inf.noise_scale, 150 / rate, inf.noise_w), [3]),
    });
    const y = Float32Array.from(out[session.outputNames[0]].data), peak = y.reduce((m, v) => Math.max(m, Math.abs(v)), 1e-8);
    parts.push(y.map((v) => v / peak));
  }
  if (!parts.length) throw new Error('there is nothing to say in this line');
  const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  parts.reduce((at, p) => { all.set(p, at); return at + p.length; }, 0);
  return tidyVoice(resample(all, RATE, sr));
}

let queue = Promise.resolve(); // one line at a time
onmessage = ({ data }) => {
  queue = queue.then(async () => {
    try {
      if (data.load) { await load(); postMessage({ id: data.id, done: true }); return; }
      const pcm = await speak(data);
      postMessage({ id: data.id, pcm }, [pcm.buffer]);
    } catch (e) { postMessage({ id: data.id, error: String(e?.message ?? e) }); }
  });
};
