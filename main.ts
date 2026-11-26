// One Line to Your Younger Self
// make.fun bounty: u-boothlord-one-line-to-your-younger-self-22e97f76
//
// The program writes exactly one line to /output/entry.txt: the single
// sentence its writer would send back to their younger self if one line
// were all they got. No explanation, no context, no second sentence.
//
// Deterministic by design: the line is a constant, there is no randomness,
// no clock, no network and no input. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. Second person, one breath: learn a sound while it is still
// close at hand, because one day it will only exist in memory. The turn
// sits in the second half — from a laugh in the next room to a crowd
// searched in vain — and the sting is that the search never ends.
const LINE =
  "Learn your father's laugh now, while it's still coming from the next room — one day you'll search every crowd for it and never find it again.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

function charCount(line: string): number {
  // Count code points, the way a reader counts characters, so a
  // multi-byte character (the em dash here) counts as one.
  return [...line].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = charCount(line);
  if (count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, over the ${MAX_CHARS} limit`);
  }
}

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`wrote ${charCount(LINE)} characters to ${OUTPUT_PATH}`);
}

main();
