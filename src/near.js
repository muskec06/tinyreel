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
    // a name whose length differs by more than max is more than max edits away (and a 1 MB word is not compared)
    if (Math.abs(n.length - w.length) > max) continue;
    const d = distance(w, n.toLowerCase());
    if (d < bestD) { best = n; bestD = d; ties = 0; } else if (d === bestD) ties++;
  }
  if (best !== null && bestD <= max && !ties) return best;
  const pre = [...new Set(names)].filter((n) => n.toLowerCase().startsWith(w));
  return pre.length === 1 ? pre[0] : null;
}

/** `; did you mean "box"?` or ''. */
export const didYouMean = (word, names) => { const n = nearest(word, names); return n === null ? '' : `; did you mean "${n}"?`; };

/**
 * The scene with one "did you mean" applied: for a message `line N: … "w"; did you mean "x"?` (or `key=w …`, or
 * `unknown key w= …`), the first w on line N outside quotes becomes x (a key keeps its value). Null when the message
 * has no suggestion or the word is not on that line.
 */
export function quickFix(src, message) {
  const m = /(?:^|: )line (\d+): (.*?); did you mean "([^"]+)"\?/.exec(String(message));
  if (!m) return null;
  const lines = String(src).split('\n'), n = +m[1] - 1, said = m[2], to = m[3];
  if (!(n >= 0 && n < lines.length)) return null;
  const line = lines[n];
  let out = null;
  const key = /unknown key ([\w-]+)=/.exec(said);
  if (key) {
    out = line.replace(new RegExp(`(^|\\s)${key[1]}=`), (_, a) => `${a}${to}=`);
  } else {
    const q = /"([^"]+)"/.exec(said), kv = /([\w-]+)=([\w-]+)/.exec(said);
    const word = q ? q[1] : kv ? kv[2] : null;
    if (word === null) return null;
    let done = false;
    // first match of the word as a whole token outside quotes (ids in a stagger list `a,b,c` count as tokens)
    out = line.replace(/"[^"]*"|[A-Za-z_][\w-]*/g, (t) => (!done && t === word ? ((done = true), to) : t));
    if (!done) return null;
  }
  if (out === line) return null;
  lines[n] = out;
  return lines.join('\n');
}

/**
 * Apply every "did you mean" one at a time: `check(text)` gives the messages (error and warnings, sync or async),
 * the first that `quickFix` can apply is applied, then the scene is checked again; at most `max` fixes.
 * Returns { src, changes: [{ line, from, to }] } (from/to are the trimmed lines).
 */
export async function fixScene(src, check, max = 20) {
  let text = String(src);
  const changes = [];
  for (let k = 0; k < max; k++) {
    let next = null, line = 0;
    for (const msg of await check(text)) {
      next = quickFix(text, msg);
      if (next !== null) { line = +/line (\d+)/.exec(msg)[1]; break; }
    }
    if (next === null) break;
    changes.push({ line, from: text.split('\n')[line - 1].trim(), to: next.split('\n')[line - 1].trim() });
    text = next;
  }
  return { src: text, changes };
}
