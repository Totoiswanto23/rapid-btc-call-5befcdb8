// Rapid BTC Call Sprint — entry for make.fun
// Writes one committed Bitcoin price call to /output/entry.txt
// (gate: UTF-8 text, 1-160 characters, not only whitespace).
// That is all it has to do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs the program with /output as its output directory, but
// letting the directory come from the environment keeps local runs honest:
// the same code path writes the same file wherever it is pointed.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The call: Bitcoin reclaims $48,000 by Dec 8. Context at writing time
// (5 Dec 2026 ~08:06 WIB, CoinGecko): BTC ~$43,885, -17.2% in 24h —
// already far below $46,000 after a one-day flush. A flush that deep
// clears weak longs, and capitulation lows rarely hold on the first test,
// so the call is a snap-back to $48,000 within three days, with the
// direction, the level, the timeframe and the reason all in one line.
const LINE =
  "Bitcoin reclaims $48,000 by Dec 8 — a 17% one-day flush below $46,000 clears weak longs, and capitulation lows rarely hold on the first test.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-160 non-blank characters, got ${LINE.length}`);
}
// The judge compares one committed call against another: the line must
// name a direction, a level and a timeframe, not hedge with two outcomes.
if (!/\$\d[\d,]*\s+by\s+\w+ \d+/.test(LINE)) {
  throw new Error("Line must name a price level and a timeframe");
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line");
}
if (!LINE.endsWith(".")) {
  throw new Error("Line must be exactly one sentence");
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line. The gate allows 1-160 characters either way,
// but exact is safer.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
