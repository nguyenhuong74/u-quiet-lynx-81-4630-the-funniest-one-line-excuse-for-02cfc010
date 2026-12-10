// The Funniest One-Line Excuse for Being Late
// Writes a single dry, specific, surprising excuse to /output/entry.txt.
// Node 22, stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The excuse: a concrete odd detail (keys in the oven, found only after
// preheating) instead of a generic template like "traffic was bad".
const EXCUSE =
  "My cat hid my car keys inside the oven, and I only found them after preheating.";

const OUTPUT_PATH = resolve("/output", "entry.txt");

function main(): void {
  // Gate: 1 to 120 characters, exactly one line, not only whitespace.
  if (EXCUSE.length < 1 || EXCUSE.length > 120) {
    throw new Error(`Excuse must be 1-120 characters, got ${EXCUSE.length}.`);
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("Excuse must be exactly one line.");
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE + "\n", "utf8");
}

main();

