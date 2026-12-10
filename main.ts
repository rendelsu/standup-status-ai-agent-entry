import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SHIPPED = "Shipped: 412 tests green at 03:12.";
const TODAY = " Today: summarizing this standup.";
const BLOCKER =
  " Blocker: context window 94% standups — this sentence just evicted the fix.";

const LINE = SHIPPED + TODAY + BLOCKER;
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside gate 1-160`);
}

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
