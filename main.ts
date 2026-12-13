// One line to a boss that would never actually be sent, written to
// entry.txt. The moment: too valuable to promote, yet asked to train
// the new boss hired overhead — onboarding your own ceiling.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "You said I was too valuable to promote, then asked me to train my new boss so he could 'learn from the best' — congratulations, I'm onboarding my own ceiling.";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

// Self-check against the gate: UTF-8 text, 1-200 characters, not blank.
if (line.length < 1 || line.length > 200 || !line.trim()) {
  throw new Error(`line must be 1-200 non-blank characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}
const byteLength = Buffer.byteLength(line, "utf8");
if (byteLength < 1) {
  throw new Error("line must not be empty in UTF-8 bytes");
}

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
console.log(line);
console.log(`(${line.length} characters, ${byteLength} bytes)`);
console.log(`wrote ${entryPath}`);
