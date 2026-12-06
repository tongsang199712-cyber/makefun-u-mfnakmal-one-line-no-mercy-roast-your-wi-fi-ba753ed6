import { mkdirSync, writeFileSync } from "node:fs";

// One Line, No Mercy: Roast Your Wi-Fi — the entry, written by the program itself.
// The roast: the router swears it has full bars, then vanishes the moment it matters.
const entry =
  "My Wi-Fi has the commitment of a situationship: full bars when I am leaving, gone the second I need it — and it still expects me to pay for dinner.";

function validateEntry(text: string, max: number): void {
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.length < 1 || text.length > max) {
    throw new Error(`entry must be 1-${max} characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
}

// Gate: 1 to 180 characters, a single line, not only whitespace.
validateEntry(entry, 180);

mkdirSync("/output", { recursive: true });

// Byte-exact output: the entry string and nothing else, no trailing newline.
writeFileSync("/output/entry.txt", entry, "utf8");
