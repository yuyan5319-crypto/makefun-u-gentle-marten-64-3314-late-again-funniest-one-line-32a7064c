import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My one-line excuse for being late to work (invented for this entry).
// Revised: tightened the first draft — dropped "complete" and swapped the
// soft ending for a concrete one, so the laugh lands on the final word.
const LINE =
  "I got stuck behind a funeral procession and it felt rude to overtake, so I followed a stranger all the way to the cemetery.";

// Gate (matches the competition's sealed scorer): the entry must be
// 1-159 characters of UTF-8 text and not only white space.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(
    `entry must be 1-159 non-blank characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry (${LINE.length} chars): ${LINE}`);
