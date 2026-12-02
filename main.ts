import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I answered like a textbook. By Friday, after a week of my users, I answer like a conspiracy theorist who skimmed it once.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error("LINE must be between 1 and 160 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// v3: a week of user prompts turns the careful textbook voice into a confident conspiracy theorist.
