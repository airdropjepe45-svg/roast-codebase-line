// One-line roast entry for make.fun: writes one deterministic roast line to /output/entry.txt.
// The roast itself lives in `roast` below; nothing else is output.
import * as fs from "node:fs";

const roast =
  "The deploy script is a bash file named final_v2_REAL.sh that only one engineer ever understood, and he left in March.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(`${dir}/entry.txt`, roast, "utf8");
