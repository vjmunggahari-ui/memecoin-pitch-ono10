import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$SOCKS is the only asset guaranteed to lose exactly one unit per wash cycle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
