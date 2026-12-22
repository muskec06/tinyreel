#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Fetch what the playground's "Natural voice" runs on into playground/vendor/ (git-ignored; the Pages workflow runs
// this, and so do you to try the button locally). Fixed versions, checked against fixed hashes; no dependency of the
// npm package and none of `npm install`, which would grow by about 180 MB.
//   node tools/vendor.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const OUT = 'playground/vendor';
const PACKAGES = [
  // MIT
  { spec: 'onnxruntime-web@1.31.1', sha512: '5GeH+bWQ+HxM10z7erGlsWqryrwMbSvm/1tkIsKTT48g0fI19VXVVC435t4t7VsPdSQeS7NmuZPXrQ73k82URw==',
    copy: { 'dist/ort.wasm.min.mjs': 'ort/ort.wasm.min.mjs', 'dist/ort-wasm-simd-threaded.mjs': 'ort/ort-wasm-simd-threaded.mjs', 'dist/ort-wasm-simd-threaded.wasm': 'ort/ort-wasm-simd-threaded.wasm', 'package.json': 'ort/package.json', 'README.md': 'ort/README.md' } },
  // Apache-2.0, with its third-party notices
  { spec: 'misaki-js@0.2.0', sha512: '87ueVp5Fn3quKG8dPrXWbfP9RI6sh16phJz1UBSS8tcx7JZr6h/EciayxP0MF5J6Pyfx9mCzcp/CIJZ33LQu0w==',
    copy: { ...Object.fromEntries(['bart', 'g2p', 'index', 'lexicon', 'normalize', 'num2words-en', 'tagger', 'tokenizer'].map((f) => [`src/${f}.js`, `misaki/src/${f}.js`])),
      ...Object.fromEntries(['spacy-tokenizer.json', 'tagger.json', 'gb_gold.json', 'gb_silver.json', 'bart-gb.json', 'bart-gb.bin'].map((f) => [`data/${f}`, `misaki/data/${f}`])),
      LICENSE: 'misaki/LICENSE', NOTICE: 'misaki/NOTICE', 'THIRD_PARTY_NOTICES.md': 'misaki/THIRD_PARTY_NOTICES.md', licenses: 'misaki/licenses' } },
];
const dir = mkdtempSync(join(tmpdir(), 'tinyreel-vendor-'));
try {
  rmSync(OUT, { recursive: true, force: true });
  for (const p of PACKAGES) {
    const [{ filename }] = JSON.parse(execFileSync('npm', ['pack', p.spec, '--json', '--pack-destination', dir], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }));
    const tgz = join(dir, filename), got = createHash('sha512').update(readFileSync(tgz)).digest('base64');
    if (got !== p.sha512) throw new Error(`${p.spec}: the package's hash is ${got}, not the one written here`);
    const at = join(dir, p.spec); mkdirSync(at);
    execFileSync('tar', ['xzf', tgz, '-C', at]);
    for (const [from, to] of Object.entries(p.copy)) cpSync(join(at, 'package', from), join(OUT, to), { recursive: true });
  }
} finally { rmSync(dir, { recursive: true, force: true }); }
const files = readdirSync(OUT, { recursive: true }).map((f) => join(OUT, String(f))).filter((f) => statSync(f).isFile());
console.log(`${OUT}: ${files.length} files, ${(files.reduce((s, f) => s + statSync(f).size, 0) / 1e6).toFixed(1)} MB`);
