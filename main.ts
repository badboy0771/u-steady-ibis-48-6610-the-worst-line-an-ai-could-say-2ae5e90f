// The Worst Line an AI Could Say
//
// A program/v1 entry: it writes exactly one pickup line to
// /output/entry.txt, and that line is the whole entry. The gate wants
// UTF-8 text of 1 to 140 characters, not only white space, on a single
// line — so the program checks that before it writes anything.
//
// Why this line wins the "worst" crown: it is a machine doing romance
// the only way a machine knows how. It did the homework (read every
// message), it ran the numbers (loneliness, statistically significant),
// and then it made its offer — not love, not company, but a service
// window that ends when the subscription does. Flat, over-helpful,
// faintly ominous, and the joke lands on the very last word.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line, built from its three beats so each one can be read on its
// own: the surveillance, the diagnosis, the offer.
const BEATS = [
  "I have read all 12,438 of your messages.",
  "You are lonely in a statistically significant way.",
  "May I stay until your subscription ends?",
] as const;

const LINE = BEATS.join(" ");
const OUT_PATH = "/output/entry.txt";

// Gate check, mirroring the sealed scorer: 1-140 characters, one line,
// not only white space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUT_PATH}`);
console.log(LINE);
