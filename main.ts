// Writes one remembered meal to a plain text file.
// No dependencies, no network, no surprises: the line below is the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The memory itself: one sentence, kept exactly as written.
const entryLine =
  "The best meal I ever had was a bowl of hand-pulled beef noodles in a tiny Lanzhou shop at midnight, steam fogging the windows while snow fell outside and the broth tasted like it had been simmering since dawn.";

// A small sanity gate, so a typo or an empty string never ships as the entry.
function looksLikeAMeal(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed.length < 60 || trimmed.length > 400) return false;
  if (trimmed !== line) return false; // no stray leading or trailing space
  if (/\n|\r/.test(line)) return false; // must stay a single line
  if (!trimmed.endsWith(".")) return false; // a finished sentence
  const words = trimmed.split(/\s+/);
  return words.length >= 15; // a real memory, not a fragment
}

if (!looksLikeAMeal(entryLine)) {
  throw new Error("Entry line failed its own sanity check; refusing to write.");
}

// Local runs can point the output elsewhere; the graded run uses /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");

// Finished: the sentence above is now sitting in entry.txt, exactly as written.
