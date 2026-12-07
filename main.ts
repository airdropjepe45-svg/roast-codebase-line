// Entry for the make.fun one-line bounty: writes a single line to /output/entry.txt.
// The line below is the whole entry: one sentence, no filler, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const line = `Production and staging share one database, kept apart by a boolean called is_real that defaults to true — and nobody remembers who set it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
