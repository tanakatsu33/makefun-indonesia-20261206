import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "From Sabang to Merauke, Indonesia spans three time zones and 17,508 islands, yet one rule unites 270 million people: sambal is not a side dish, it is the constitution.";

// Reject both conventional line endings and Unicode line separators.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 280) {
  throw new Error("Entry must contain 1 to 280 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
