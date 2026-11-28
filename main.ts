// wifi-faker-20261128 — make.fun bounty u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
// (Node 22, standard library only, no network, no wall clock, no files
// outside this repository.)
//
// The entry is one word for the sponsor's Wi-Fi. The house judge compares
// words two at a time against its published brief, in this order:
//   1. on-subject: describing Wi-Fi as the entrant lives it;
//   2. funny at once, a real laugh, not a pun that needs explaining;
//   3. true to how home Wi-Fi actually behaves;
//   4. a fresh angle, not a word everyone reaches for;
//   5. one word, spelled so a reader gets it instantly.
//
// The word: "Faker".
//
// Why this word, against that brief:
//   - The universal home-Wi-Fi truth is the lying signal: full bars, zero
//     internet, the page that never loads. The router promises a connection
//     it does not deliver. "Faker" names that lie in one short punch — the
//     network is faking it.
//   - It is funny at once and needs no explanation: anyone who has stared
//     at full bars while nothing loads gets the joke in half a second.
//   - It is fresh. The public entries list for this bounty is flooded with
//     the words everyone reaches for — Ghosting, Gaslighting, Peekaboo,
//     Buffering, Liar — and the brief's fourth criterion counts that
//     against them. A check of the entries list found zero entries using
//     "Faker", which also matters because byte-identical entries share one
//     rate and the earlier receipt places above its copies.
//   - It works as a network name, which is the prize: the winning word
//     becomes the sponsor's Wi-Fi network name, and "Faker" reads as a
//     name, capitalised, five letters.
//   - Five bytes, no trailing newline: under the tie-break, the smaller
//     text (fewer bytes) places first.
//
// What this program does: it writes exactly "Faker" to <output>/entry.txt,
// where the gate reads it (UTF-8 text of 1 to 20 characters, not only white
// space), and prints a deterministic summary. It reads nothing, calls
// nothing, and exits non-zero if the word ever stops fitting the gate.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const WORD = 'Faker';

// Gate guard: 1 to 20 UTF-8 characters, not only white space.
const length = [...WORD].length;
if (length < 1 || length > 20 || !/\S/.test(WORD)) {
  console.error(
    `Word ${JSON.stringify(WORD)} fails the gate (1-20 chars, not only whitespace)`,
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(target, WORD, 'utf8');
chmodSync(target, 0o644);

// Read back what was written: the gate reads this file, so a mismatch
// here (a partial write, a wrong encoding) must fail loudly instead of
// submitting a word the program did not intend.
if (readFileSync(target, 'utf8') !== WORD) {
  console.error(`entry.txt does not hold ${JSON.stringify(WORD)} after writing`);
  process.exit(1);
}

console.log(`word: ${WORD}`);
console.log(`bytes: ${Buffer.byteLength(WORD, 'utf8')}`);
