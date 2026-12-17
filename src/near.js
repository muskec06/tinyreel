// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// "Did you mean": the nearest known name to a typo, for error messages and warnings.

/** Edit distance with a swap of two neighbours counting as one edit (optimal string alignment). */
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** The one known name close to `word` (1 edit for 3-letter words, 2 for longer; else the only name it starts), or null.
 *  Words under 3 letters get none: `y` is as near `r` as anything. */
export function nearest(word, names) {
  const w = String(word).toLowerCase(), max = w.length <= 3 ? 1 : 2;
  if (w.length < 3) return null;
  let best = null, bestD = Infinity, ties = 0;
  for (const n of new Set(names)) {
    if (n === word) return null;
    const d = distance(w, n.toLowerCase());
    if (d < bestD) { best = n; bestD = d; ties = 0; } else if (d === bestD) ties++;
  }
  if (best !== null && bestD <= max && !ties) return best;
  const pre = [...new Set(names)].filter((n) => n.toLowerCase().startsWith(w));
  return pre.length === 1 ? pre[0] : null;
}

/** `; did you mean "box"?` or ''. */
export const didYouMean = (word, names) => { const n = nearest(word, names); return n === null ? '' : `; did you mean "${n}"?`; };
