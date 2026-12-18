// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Tests read an SVG without its page-unique prefix (D-093): `r1x2y3k0` is read as `k0`, `#r1x2y3 .a{` as `.a{`,
// the title and desc ids as `tinyreel.title` / `tinyreel.desc`. The prefixing itself is tested on raw output.
import { unprefixed } from '../src/index.js';

export const plain = unprefixed;
export const plainCompile = (compile) => async (...a) => { const r = await compile(...a); return { ...r, svg: unprefixed(r.svg) }; };
