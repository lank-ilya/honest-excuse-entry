// The honest excuse: too honest to be safe, still funny rather than a
// complaint. Meetings about the deadline ate the week the work needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry it's late — Tuesday was meetings about this deadline, Wednesday was recovering from them, and Thursday I finally did the work I could've done Monday.";

if (!line.trim()) {
  throw new Error("entry line must be non-empty");
}
if (line.length > 280) {
  throw new Error(`entry line must be at most 280 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
