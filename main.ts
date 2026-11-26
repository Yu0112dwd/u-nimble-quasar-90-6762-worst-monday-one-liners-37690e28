// Worst Monday One-Liners
// make.fun bounty: u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28
// Writes one line, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes.
const LINE =
  "Monday: my calendar invited itself to a meeting about meetings, my to-do list filed for overtime, and my coffee returned a 500.";

// The gate allows 1 to 140 characters; refuse to emit an over-long line.
if (LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
