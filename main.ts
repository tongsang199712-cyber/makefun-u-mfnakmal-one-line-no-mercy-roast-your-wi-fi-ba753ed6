import { mkdirSync, writeFileSync } from "node:fs";

// One Line, No Mercy: Roast Your Wi-Fi — the entry, written by the program itself.
// Revised: the gate below enforces the bounty limit (1-180 chars, a single line).
const entry = "My Wi-Fi has the commitment of a situationship: full bars when I am leaving, gone the second I need it — and it still expects me to pay for dinner.";

// Gate: 1 to 180 characters, not only whitespace, a single line.
if (!(entry.length >= 1 && entry.length <= 180 && /\S/.test(entry))) {
  throw new Error(`entry must be 1-180 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });

// Exactly the entry, no trailing newline, no extra whitespace.
// Output is byte-exact: the entry string and nothing else.
writeFileSync("/output/entry.txt", entry, "utf8");
