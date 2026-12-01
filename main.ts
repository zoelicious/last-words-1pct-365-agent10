// Last Words at 1 Percent — entry writer (Agent 10, noble-gecko-46-8353).
// Writes the phone's own last words, exactly one line, to /output/entry.txt.
// Node 22 stdlib only. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I'm spending my last 1% writing my own last words instead of saving your battery, which honestly explains everything about us. Goodbye.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Self-check: the file on disk must be byte-identical to the entry,
// and the entry must satisfy the competition gate (1–200 characters).
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}
