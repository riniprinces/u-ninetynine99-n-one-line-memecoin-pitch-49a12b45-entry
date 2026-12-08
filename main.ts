import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry: the coin name and its one-line pitch are fixed
// constants, so every run of this program writes byte-identical output.
const NAME = "LOSTSOCK";
const PITCH =
  "the only memecoin audited by your washing machine, guaranteeing one sock per pair will be permanently burned.";

const ENTRY = `${NAME}: ${PITCH}`;

// The competition gate requires 1 to 160 characters in total.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry.txt must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry.txt must be a single line with no surrounding whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
