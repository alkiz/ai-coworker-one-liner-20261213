// AI Coworker One-Liner Sprint entry.
// Writes one short line about working with an AI coworker to entry.txt
// inside the output directory the grader provides.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI coworker finished at 3 a.m., apologized for the delay, then asked if someone who'd slept should summarize it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length} characters to entry.txt`);
