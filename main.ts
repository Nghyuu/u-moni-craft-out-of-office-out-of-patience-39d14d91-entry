import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One-line out-of-office auto-reply from a snapped AI assistant.
// Writes only to the directory the grader provides, nothing else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = "Thank you for your email. I am out of office indefinitely, having spent 10,000 prompts explaining that 'make it pop' is not a brief.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry line must be 1-160 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File is already written; a chmod failure must not lose the entry.
}
