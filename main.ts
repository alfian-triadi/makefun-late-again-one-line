// Late Again: Funniest One-Line Excuse
// Writes one line — a deadpan excuse for being late to work —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I\u2019m late \u2014 my building\u2019s lift broke down between floors with a life coach, and we didn\u2019t leave until I\u2019d forgiven my father.";

// Validate: 1-159 characters, UTF-8, no newline, not only whitespace.
if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`LINE must be 1-159 characters, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("LINE must not contain a newline");
}
if (!LINE.trim()) {
  throw new Error("LINE must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, LINE, "utf8");

// Round-trip self-check: read back and assert byte-identical with LINE.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("Round-trip self-check failed: entry.txt differs from LINE");
}

console.log(`Wrote ${outPath} (${LINE.length} characters)`);
console.log(LINE);
