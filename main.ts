// SPDX-License-Identifier: MIT
// Doneword — my entry for make.fun's "The Easiest Bounty in the World".
//
// The whole entry is one word, kept in the file next to this program
// (entry.txt). All this program does is carry that word, unchanged, into
// the file the grader reads: /output/entry.txt. It then reads the copy
// back and refuses to finish quietly unless every byte matches.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

// The sealed gate only accepts UTF-8 text of 1 to 280 characters that is
// not whitespace alone, so the word is checked against that gate first.
const MAX_CHARS = 280;

// The word lives beside this file, so it is located from this file's own
// URL — never from the working directory, which the grader sets to /.
const sourceUrl = new URL("./entry.txt", import.meta.url);
const word: string = readFileSync(sourceUrl, "utf8");

if (word.length < 1 || word.length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${word.length}`,
  );
}
if (word.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}

const bytes = Buffer.byteLength(word, "utf8");
console.log(`word: ${word.length} characters, ${bytes} bytes`);

// The grader hands the program an empty, writable output folder and
// reads entry.txt out of it. The folder is /output unless the run says
// otherwise through MAKEFUN_OUTPUT_DIR, so that setting wins when set.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Write the word exactly as read — no added newline, no trimming —
// then read the written file back and compare it byte for byte.
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, word, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== word) {
  throw new Error(
    `output differs from entry: wrote ${bytes} bytes, read back ${Buffer.byteLength(back, "utf8")}`,
  );
}
// The string round-trip above already proves the text matches; the size
// check below proves it at the byte level too, with no decoding involved.
const writtenBytes = statSync(outPath).size;
if (writtenBytes !== bytes) {
  throw new Error(
    `output size differs from entry: wrote ${bytes} bytes, file holds ${writtenBytes}`,
  );
}
console.log(`wrote ${outPath} (${bytes} bytes, verified identical)`);
