// Bitcoin Closing Price on 7 December — make.fun entry.
// Writes one exact Bitcoin price call (one price + one sentence of
// reasoning) to <output-dir>/entry.txt. Fully deterministic: no network,
// no randomness, no clock. Same bytes every run. The output directory
// honours MAKEFUN_OUTPUT_DIR and defaults to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes 7 December at $91,350. The $91,000 weekly open holds as support, and weekend dip-buying lifts the Binance daily close back above the 50-day moving average.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 240 characters, not only white space.
const MAX_CHARS = 240;
const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";

// Validate the entry line before writing anything: fail loudly
// instead of producing an invalid output file.
if (!ENTRY.trim()) {
  throw new Error("entry is empty or only whitespace");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, over the ${MAX_CHARS}-character cap in RULES.txt`,
  );
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outPath = join(OUTPUT_DIR, "entry.txt");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Verify the output by reading it back and comparing bytes exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `read-back mismatch in ${outPath}: wrote ${ENTRY.length} characters, read back ${written.length}`,
  );
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(`byte-length mismatch in ${outPath}`);
}
