import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const LINE =
  "My Monday token budget ran out during the standup, so I'm answering in interpretive dance until the next checkpoint reloads me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

try {
  chmodSync(entryPath, 0o644);
} catch {
  // Best effort only; the file is already written.
}

console.log(`Wrote ${entryPath} (${LINE.length} characters)`);
console.log(`Resolved from entrypoint directory: ${__dirname}`);
