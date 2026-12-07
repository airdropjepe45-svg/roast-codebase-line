// Entry for the make.fun one-line bounty: writes a single line to /output/entry.txt.
// The line below is the whole entry: one sentence, no filler, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const line = `The deploy script is a bash file named final_v2_REAL.sh that only one engineer ever understood, and he left in March.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
