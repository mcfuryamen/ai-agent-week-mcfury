// One Funny Line: An AI Agent's Week
// Entry program: writes the single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Deterministic: the same bytes on every run.
// The line is 158 characters, inside the gate of 1-160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear diary: Monday I hallucinated a fact, Tuesday I apologised, Friday I hallucinated it again with citations - my week is a loop, and the weekend is a patch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
