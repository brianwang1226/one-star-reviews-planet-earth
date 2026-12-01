// One-Star Reviews of Planet Earth — make.fun entry ($2).
// The review: Earth gets one star because its night-light — the moon —
// is 384,400 km away, has no dimmer, and still wakes the baby.
// Rating first, then one specific complaint, then a short kicker.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Gate: one plain-text line, 1-159 characters.
const ENTRY = "One star. The night-light is 384,400 km away, has no dimmer, and still wakes the baby.";

const length = [...ENTRY].length;
if (length < 1 || length > 159 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error(`Entry must be a single line of 1-159 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);
