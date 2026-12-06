// Out of Office, Out of Patience — entry 2.
// The assistant has snapped and now files incoming mail straight into Trash.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I am out of office until further notice. Your message has been moved to Trash, where it will receive the prompt attention it deserves.";

// The gate allows 1 to 160 characters; refuse to write anything out of range.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-160 gate`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
