#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Playground links that carry the whole scene: deflate-raw + base64url in the hash, the same encoding as the
// playground's Share button.
//   node tools/share.mjs scene.reel      print the link
//   node tools/share.mjs --gallery       link length for every examples/*.reel
import { readFileSync, readdirSync } from 'node:fs';
import { deflateRawSync, inflateRawSync } from 'node:zlib';

export const PLAYGROUND = 'https://muskec06.github.io/tinyreel/playground/';
export const shareCode = (src) => deflateRawSync(Buffer.from(src, 'utf8'), { level: 9 }).toString('base64url');
export const shareLink = (src) => `${PLAYGROUND}#z=${shareCode(src)}`;
export const readCode = (z) => inflateRawSync(Buffer.from(z, 'base64url')).toString('utf8');

if (process.argv[1] && process.argv[1].endsWith('share.mjs')) {
  const a = process.argv.slice(2);
  if (a[0] === '--gallery') {
    const rows = readdirSync('examples').filter((f) => f.endsWith('.reel')).sort().map((f) => {
      const src = readFileSync(`examples/${f}`, 'utf8');
      return `| ${f} | ${src.length} | ${shareLink(src).length} |`;
    });
    console.log(['| scene | .reel chars | link chars |', '| --- | ---: | ---: |', ...rows].join('\n'));
  } else if (a[0]) console.log(shareLink(readFileSync(a[0], 'utf8')));
  else { console.error('usage: node tools/share.mjs scene.reel | --gallery'); process.exit(1); }
}
