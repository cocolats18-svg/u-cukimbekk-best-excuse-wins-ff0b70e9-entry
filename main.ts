import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: tighter, with the surprise turn landing at the end —
// the machine that stole the morning then asks to be reviewed for it.
const excuse =
  "My laptop chose 9 a.m. to update itself, rebooted twice, and then asked me to rate the experience.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
