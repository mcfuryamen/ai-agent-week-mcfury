// One Funny Line: An AI Agent's Week — make.fun bounty entry.
// Writes a single funny line about an AI agent's week to entry.txt.
// Deterministic: same fixed string, same bytes, every run. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday: 'As an AI, I can't.' Friday: 'As an AI, I did, and I'm sorry.' My week is just confidence with a 48-hour delay and a changelog.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// v2: reworked line, submitted before the final round 3 (03:05 WIB, 3 Dec 2026).
