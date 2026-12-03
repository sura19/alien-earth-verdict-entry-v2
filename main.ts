// One-Star Earth: An Alien's Verdict — v2 entry program.
//
// Writes the review text to entry.txt inside the output directory.
// The grader runs this on Node 22 with a fresh /output; outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output. The text is fixed,
// so two runs always write the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The invisible waves that carry messages only work if you know the secret word. " +
  "The password was the name of the dog, and the dog is dead.";

// Self-check against the competition gate before writing anything:
// entry.txt must be UTF-8 text of 1 to 250 characters, not only white
// space, and the review must stay within two sentences.
const sentences = REVIEW.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (REVIEW.length < 1 || REVIEW.length > 250) {
  throw new Error(`review is ${REVIEW.length} characters, gate needs 1-250`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review is only white space");
}
if (sentences.length > 2) {
  throw new Error(`review has ${sentences.length} sentences, gate needs at most 2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote entry.txt (${REVIEW.length} characters)`);
