import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "By late 2027, AI agents will outnumber humans as stablecoin wallet holders, and most on-chain payments will be machines paying other machines for work.";

if (text.length > 200) {
  throw new Error(`entry too long: ${text.length} chars (max 200)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
