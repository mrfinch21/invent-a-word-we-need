// Invent a Word We Need — entry program.
// Writes one invented English word and its one-line definition to
// /output/entry.txt. Deterministic: no network, no randomness, no time,
// no environment input — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Showerwit (n.): the perfect comeback that comes to you in the shower, hours after the argument has ended.";

// Self-check against the sealed gate: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space. Fail loudly instead of
// ever writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-140 gate`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
